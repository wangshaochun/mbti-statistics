#!/usr/bin/env python3
"""
Archive mbtix.jp content.

- Reads sitemaps (post/page/category) and the RSS feed
- Saves raw HTML for every URL
- Extracts structured metadata and article body
- Writes Markdown versions of articles
- Downloads referenced images into assets/

Usage:
    .venv/Scripts/python.exe scripts/archive-mbtix.py
    .venv/Scripts/python.exe scripts/archive-mbtix.py --skip-images
    .venv/Scripts/python.exe scripts/archive-mbtix.py --refresh   # re-fetch existing pages
"""

import argparse
import hashlib
import json
import os
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup, NavigableString, Tag

BASE = "https://mbtix.jp"
ROOT = Path(__file__).resolve().parent.parent
DEFAULT_OUT = ROOT / "archive" / "mbtix.jp"
UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
)
HEADERS = {"User-Agent": UA, "Accept-Language": "ja,en;q=0.8"}
SESSION = requests.Session()
SESSION.headers.update(HEADERS)

SITEMAPS = ["post-sitemap.xml", "page-sitemap.xml", "category-sitemap.xml"]
SLEEP_BETWEEN = 0.25
MAX_RETRIES = 4


def now_iso():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def fetch(url, binary=False, timeout=40):
    last_err = None
    for attempt in range(MAX_RETRIES):
        try:
            r = SESSION.get(url, timeout=timeout)
            if r.status_code == 200:
                return r.content if binary else r.text
            last_err = f"HTTP {r.status_code}"
            if r.status_code in (404, 410):
                break
        except requests.RequestException as e:
            last_err = repr(e)
        time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"Failed to fetch {url}: {last_err}")


def slug_for(url):
    p = urlparse(url)
    path = p.path.strip("/")
    if p.query:
        path += "_" + re.sub(r"[^a-zA-Z0-9]+", "-", p.query)
    if not path:
        return "index"
    return re.sub(r"[^a-zA-Z0-9_.\-/]+", "_", path).replace("/", "__")


def parse_sitemaps(out_dir):
    sm_dir = out_dir / "sitemaps"
    sm_dir.mkdir(parents=True, exist_ok=True)
    urls = {}
    images = {}
    index_xml = fetch(f"{BASE}/sitemap_index.xml")
    (sm_dir / "sitemap_index.xml").write_text(index_xml, encoding="utf-8")
    locs = re.findall(r"<loc>(.*?)</loc>", index_xml)
    sub_files = [l for l in locs if l.endswith(".xml")]
    for name in SITEMAPS:
        if f"{BASE}/{name}" not in sub_files:
            sub_files.append(f"{BASE}/{name}")
    for sm_url in sub_files:
        try:
            xml = fetch(sm_url)
        except RuntimeError as e:
            print(f"[warn] {e}", file=sys.stderr)
            continue
        (sm_dir / Path(urlparse(sm_url).path).name).write_text(xml, encoding="utf-8")
        for block in re.findall(r"<url>(.*?)</url>", xml, re.S):
            m = re.search(r"<loc>(.*?)</loc>", block)
            if not m:
                continue
            loc = m.group(1).strip()
            lastmod = re.search(r"<lastmod>(.*?)</lastmod>", block)
            urls.setdefault(loc, {"url": loc, "lastmod": lastmod.group(1) if lastmod else None})
            for img in re.findall(r"<image:loc>(.*?)</image:loc>", block):
                images.setdefault(img.strip(), set()).add(loc)
    # RSS as extra source for any new posts
    try:
        rss = fetch(f"{BASE}/feed/")
        (sm_dir / "feed.xml").write_text(rss, encoding="utf-8")
        for loc in re.findall(r"<link>(https://mbtix\.jp/[^<]*)</link>", rss):
            if loc.endswith("/feed/"):
                continue
            urls.setdefault(loc, {"url": loc, "lastmod": None, "source": "rss"})
    except RuntimeError as e:
        print(f"[warn] {e}", file=sys.stderr)
    return urls, images


def clean_text(s):
    if not s:
        return ""
    return re.sub(r"\s+", " ", s).strip()


def md_escape(s):
    return s.replace("|", "\\|")


def inline_md(node):
    if isinstance(node, NavigableString):
        return str(node)
    if not isinstance(node, Tag):
        return ""
    name = node.name
    if name in ("script", "style", "noscript"):
        return ""
    inner = "".join(inline_md(c) for c in node.children)
    if name in ("strong", "b"):
        return f"**{inner.strip()}**" if inner.strip() else ""
    if name in ("em", "i"):
        return f"*{inner.strip()}*" if inner.strip() else ""
    if name == "a":
        href = node.get("href", "")
        text = inner.strip()
        return f"[{text}]({href})" if href and text else text
    if name == "code":
        return f"`{inner}`"
    if name == "br":
        return ""  # site CSS hides <br> inside entry-content
    if name == "img":
        alt = node.get("alt", "")
        src = node.get("src", "") or node.get("data-src", "")
        return f"![{alt}]({src})" if src else ""
    return inner


def table_to_md(table):
    rows = []
    for tr in table.find_all("tr"):
        cells = [clean_text(c.get_text(" ", strip=True)) for c in tr.find_all(["th", "td"])]
        if cells:
            rows.append(cells)
    if not rows:
        return ""
    width = max(len(r) for r in rows)
    rows = [r + [""] * (width - len(r)) for r in rows]
    out = ["| " + " | ".join(md_escape(c) for c in rows[0]) + " |"]
    out.append("| " + " | ".join("---" for _ in range(width)) + " |")
    for r in rows[1:]:
        out.append("| " + " | ".join(md_escape(c) for c in r) + " |")
    return "\n".join(out)


def blocks_md(node, depth=0):
    if isinstance(node, NavigableString):
        t = str(node).strip()
        return t
    if not isinstance(node, Tag):
        return ""
    name = node.name
    if name in ("script", "style", "noscript", "form", "svg"):
        return ""
    classes = node.get("class") or []
    if any(c in ("sharedaddy", "st-ajb", "sns", "st-pv-monitor") for c in classes):
        return ""
    if name in ("h1", "h2", "h3", "h4", "h5", "h6"):
        text = clean_text(inline_md(node))
        if not text:
            return ""
        lvl = int(name[1])
        return f"\n{'#' * lvl} {text}\n"
    if name == "p":
        text = "".join(inline_md(c) for c in node.children).strip()
        return f"\n{text}\n" if text else ""
    if name == "br":
        return ""
    if name == "hr":
        return "\n---\n"
    if name == "img":
        alt = node.get("alt", "")
        src = node.get("src", "") or node.get("data-src", "")
        return f"\n![{alt}]({src})\n" if src else ""
    if name == "a":
        # standalone linked image or text
        return inline_md(node)
    if name == "table":
        return "\n" + table_to_md(node) + "\n"
    if name in ("ul", "ol"):
        lines = []
        ordered = name == "ol"
        for i, li in enumerate(node.find_all("li", recursive=False), 1):
            # remove nested lists from inline part
            nested = [c for c in li.find_all(["ul", "ol"], recursive=False)]
            nested_holders = []
            for n in nested:
                n.extract()
            text = " ".join(blocks_md(c).strip() for c in li.children).strip()
            text = re.sub(r"\s*\n\s*", " ", text)
            prefix = f"{i}. " if ordered else "- "
            lines.append(prefix + text)
            # re-append nested
            for n in nested:
                sub = blocks_md(n).rstrip()
                lines.extend("  " + l for l in sub.splitlines() if l.strip())
            for n in nested_holders:
                pass
        return "\n" + "\n".join(lines) + "\n"
    if name == "blockquote":
        inner = blocks_md(node).strip()
        return "\n" + "\n".join("> " + l for l in inner.splitlines()) + "\n"
    if name == "pre":
        return "\n```\n" + node.get_text() + "\n```\n"
    # generic container: recurse
    parts = []
    for c in node.children:
        parts.append(blocks_md(c, depth + 1))
    return "".join(parts)


def html_to_markdown(el):
    md = blocks_md(el)
    md = re.sub(r"[ \t]+\n", "\n", md)
    md = re.sub(r"\n{3,}", "\n\n", md)
    return md.strip() + "\n"


def extract_page(url, html, fetched_at):
    soup = BeautifulSoup(html, "lxml")
    canonical = soup.select_one('link[rel="canonical"]')
    record = {
        "url": url,
        "canonical": canonical.get("href") if canonical else url,
        "slug": slug_for(url),
        "fetched_at": fetched_at,
        "title": clean_text(soup.title.get_text()) if soup.title else "",
        "description": "",
        "og_image": None,
        "published": None,
        "modified": None,
        "author": None,
        "categories": [],
        "tags": [],
        "word_count": None,
        "content_html": None,
        "markdown_file": None,
        "content_images": [],
        "type": "page",
        "listed_posts": [],
        "sha256": hashlib.sha256(html.encode("utf-8")).hexdigest(),
    }
    meta = {}
    for m in soup.select("meta[property], meta[name]"):
        k = m.get("property") or m.get("name")
        if k and k not in meta:
            meta[k] = m.get("content")
    record["description"] = meta.get("og:description") or meta.get("description") or ""
    record["og_image"] = meta.get("og:image")
    record["published"] = meta.get("article:published_time")
    record["modified"] = meta.get("article:modified_time")

    # JSON-LD fallback/enrichment
    for s in soup.select('script[type="application/ld+json"]'):
        try:
            data = json.loads(s.string or s.get_text() or "{}")
        except Exception:
            continue
        graph = data.get("@graph", [data])
        for item in graph:
            if not isinstance(item, dict):
                continue
            t = item.get("@type")
            if t in ("Article", "BlogPosting", "NewsArticle") or (isinstance(t, list) and "Article" in t):
                record["type"] = "article"
                record["published"] = record["published"] or item.get("datePublished")
                record["modified"] = record["modified"] or item.get("dateModified")
                author = item.get("author")
                if isinstance(author, dict):
                    record["author"] = author.get("name")
                if item.get("articleSection"):
                    sec = item["articleSection"]
                    record["categories"] = sec if isinstance(sec, list) else [sec]
                record["word_count"] = item.get("wordCount")
            elif t == "WebPage" and not record["published"]:
                record["published"] = item.get("datePublished")
                record["modified"] = item.get("dateModified")

    # title from h1
    h1 = soup.select_one("h1.entry-title") or soup.select_one(".entry-title") or soup.select_one("main h1")
    if h1:
        record["title"] = clean_text(h1.get_text())

    # categories / tags: prefer JSON-LD articleSection, else the post header category links
    if not record["categories"]:
        cats = []
        header = soup.select_one(".st-catgroup, .post-cat, .entry-cat")
        scope = header if header else (soup.select_one("article") or soup)
        content_el = soup.select_one(".entry-content")
        for a in scope.select('a[rel="category tag"], a[rel~="category"]'):
            if content_el and content_el in a.parents:
                continue
            t = clean_text(a.get_text())
            if t and t not in cats:
                cats.append(t)
        record["categories"] = cats
    tags = []
    for a in soup.select('a[rel="tag"]'):
        t = clean_text(a.get_text())
        if t and t not in tags:
            tags.append(t)
    record["tags"] = tags

    # article body
    entry = soup.select_one(".entry-content")
    if entry is not None and (soup.select_one(".entry-title") or soup.select_one("article")):
        for bad in entry.select("script, style, noscript, .sharedaddy, .st-ajb"):
            bad.decompose()
        record["content_html"] = entry.decode_contents()
        record["content_images"] = sorted(
            {
                urljoin(url, img.get("src") or img.get("data-src"))
                for img in entry.select("img")
                if (img.get("src") or img.get("data-src"))
            }
        )
        md = html_to_markdown(entry)
        record["markdown"] = md
        if not record["published"]:
            # try date text in post meta
            d = soup.select_one(".post-date, .entry-date, time")
            if d:
                record["published"] = d.get("datetime") or clean_text(d.get_text())
        if entry.get_text(strip=True):
            record["type"] = "article"
    else:
        # listing page (category / home): collect listed posts
        seen = set()
        for a in soup.select("main a[href]"):
            href = urljoin(url, a.get("href"))
            if href in seen:
                continue
            title = clean_text(a.get_text())
            if not title:
                continue
            if re.match(r"^https://mbtix\.jp/[^/]+/$", href) and href.rstrip("/") != BASE:
                if not re.search(r"/(category|tag|page|contact|about|privacy-policy|whatis|meikan)/", href):
                    seen.add(href)
                    record["listed_posts"].append({"url": href, "title": title})
    return record


def load_existing_index(out_dir):
    f = out_dir / "index.json"
    if f.exists():
        try:
            return {r["url"]: r for r in json.loads(f.read_text(encoding="utf-8"))}
        except Exception:
            return {}
    return {}


def save_record(out_dir, record, html):
    html_dir = out_dir / "html"
    html_dir.mkdir(parents=True, exist_ok=True)
    html_path = html_dir / f"{record['slug']}.html"
    html_path.write_text(html, encoding="utf-8")
    if record.get("markdown"):
        md_dir = out_dir / "markdown"
        md_dir.mkdir(parents=True, exist_ok=True)
        md_name = f"{record['slug']}.md"
        fm_lines = ["---"]
        fm_lines.append(f"title: {json.dumps(record['title'], ensure_ascii=False)}")
        fm_lines.append(f"url: {record['url']}")
        if record.get("canonical"):
            fm_lines.append(f"canonical: {record['canonical']}")
        if record.get("description"):
            fm_lines.append(f"description: {json.dumps(record['description'], ensure_ascii=False)}")
        if record.get("published"):
            fm_lines.append(f"published: {json.dumps(record['published'], ensure_ascii=False)}")
        if record.get("modified"):
            fm_lines.append(f"modified: {json.dumps(record['modified'], ensure_ascii=False)}")
        if record.get("author"):
            fm_lines.append(f"author: {json.dumps(record['author'], ensure_ascii=False)}")
        fm_lines.append("categories:")
        for c in record.get("categories") or []:
            fm_lines.append(f"  - {json.dumps(c, ensure_ascii=False)}")
        if record.get("tags"):
            fm_lines.append("tags:")
            for t in record["tags"]:
                fm_lines.append(f"  - {json.dumps(t, ensure_ascii=False)}")
        fm_lines.append("---")
        fm_lines.append("")
        (md_dir / md_name).write_text("\n".join(fm_lines) + record["markdown"], encoding="utf-8")
        record["markdown_file"] = f"markdown/{md_name}"
    record.pop("markdown", None)
    return record


def download_image(url, out_dir):
    p = urlparse(url)
    rel = p.path.lstrip("/")
    if not rel or ".." in rel:
        return None
    dest = out_dir / "assets" / rel
    if dest.exists() and dest.stat().st_size > 0:
        return str(dest.relative_to(out_dir)).replace("\\", "/")
    dest.parent.mkdir(parents=True, exist_ok=True)
    try:
        data = fetch(url, binary=True)
    except RuntimeError as e:
        print(f"[warn] image {e}", file=sys.stderr)
        return None
    dest.write_bytes(data)
    return str(dest.relative_to(out_dir)).replace("\\", "/")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    ap.add_argument("--skip-images", action="store_true")
    ap.add_argument("--refresh", action="store_true")
    ap.add_argument("--rebuild", action="store_true", help="Re-parse saved HTML without refetching")
    ap.add_argument("--workers", type=int, default=3)
    ap.add_argument("--limit", type=int, default=0)
    args = ap.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    record_dir = out_dir / "records"
    record_dir.mkdir(parents=True, exist_ok=True)

    print("Fetching sitemaps...")
    urls, images = parse_sitemaps(out_dir)
    # also use image URLs from pages
    print(f"Found {len(urls)} URLs and {len(images)} sitemap images")

    existing = load_existing_index(out_dir)
    if args.rebuild:
        rebuilt = {}
        for u in sorted(urls):
            slug = slug_for(u)
            html_path = out_dir / "html" / f"{slug}.html"
            if not html_path.exists():
                continue
            prev = existing.get(u, {})
            rec = extract_page(u, html_path.read_text(encoding="utf-8"), prev.get("fetched_at") or now_iso())
            rec["sitemap_lastmod"] = prev.get("sitemap_lastmod") or urls[u].get("lastmod")
            rec["http_status"] = prev.get("http_status", 200)
            rec = save_record(out_dir, rec, html_path.read_text(encoding="utf-8"))
            rec.pop("content_html", None)
            (record_dir / f"{rec['slug']}.json").write_text(
                json.dumps(rec, ensure_ascii=False, indent=2), encoding="utf-8"
            )
            rebuilt[u] = rec
        records = rebuilt
        (out_dir / "index.json").write_text(
            json.dumps({"site": BASE, "archived_at": now_iso(), "count": len(records),
                        "records": list(records.values())}, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
        print(f"Rebuilt {len(records)} records from saved HTML")
        return

    todo = []
    for u, info in sorted(urls.items()):
        if not args.refresh and u in existing and (out_dir / "html" / f"{slug_for(u)}.html").exists():
            continue
        todo.append(info)
    if args.limit:
        todo = todo[: args.limit]
    print(f"{len(existing)} already archived, {len(todo)} to fetch")

    def work(info):
        time.sleep(SLEEP_BETWEEN)
        url = info["url"]
        fetched_at = now_iso()
        html = fetch(url)
        rec = extract_page(url, html, fetched_at)
        rec["sitemap_lastmod"] = info.get("lastmod")
        rec["http_status"] = 200
        rec = save_record(out_dir, rec, html)
        (record_dir / f"{rec['slug']}.json").write_text(
            json.dumps(rec, ensure_ascii=False, indent=2), encoding="utf-8"
        )
        return rec

    records = dict(existing)
    done = 0
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        futs = {ex.submit(work, info): info["url"] for info in todo}
        for fut in as_completed(futs):
            u = futs[fut]
            try:
                rec = fut.result()
                records[u] = rec
                done += 1
                print(f"[{done}/{len(todo)}] {rec['type']:7s} {u} ({len(rec.get('content_html') or '')} chars)")
            except Exception as e:
                print(f"[error] {u}: {e}", file=sys.stderr)
            # save index incrementally
            index = {"site": BASE, "archived_at": now_iso(), "count": len(records),
                     "records": {k: {kk: vv for kk, vv in v.items() if kk != "content_html"} for k, v in records.items()}}
            (out_dir / "index.json").write_text(json.dumps(index, ensure_ascii=False, indent=2), encoding="utf-8")

    # Download images
    if not args.skip_images:
        all_images = set(images.keys())
        for rec in records.values():
            if rec.get("og_image"):
                all_images.add(rec["og_image"])
            all_images.update(rec.get("content_images") or [])
        all_images = sorted(
            u for u in all_images if u.startswith(BASE + "/") and not u.startswith("data:")
        )
        print(f"Downloading {len(all_images)} images...")
        img_map = {}
        with ThreadPoolExecutor(max_workers=4) as ex:
            futs = {ex.submit(download_image, u, out_dir): u for u in all_images}
            for i, fut in enumerate(as_completed(futs), 1):
                u = futs[fut]
                try:
                    rel = fut.result()
                    if rel:
                        img_map[u] = rel
                except Exception as e:
                    print(f"[warn] {u}: {e}", file=sys.stderr)
                if i % 50 == 0:
                    print(f"  images {i}/{len(all_images)}")
        (out_dir / "images.json").write_text(
            json.dumps(img_map, ensure_ascii=False, indent=2), encoding="utf-8"
        )

    # Final index + markdown combined export
    records_list = []
    for u in sorted(records):
        r = {k: v for k, v in records[u].items() if k != "content_html"}
        records_list.append(r)
    index = {
        "site": BASE,
        "archived_at": now_iso(),
        "count": len(records_list),
        "counts": {
            "article": sum(1 for r in records_list if r.get("type") == "article"),
            "page": sum(1 for r in records_list if r.get("type") == "page"),
        },
        "records": records_list,
    }
    (out_dir / "index.json").write_text(json.dumps(index, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Done: {len(records_list)} records at {out_dir}")


if __name__ == "__main__":
    main()

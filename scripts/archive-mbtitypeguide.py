#!/usr/bin/env python3
"""Archive public sitemap and page metadata, never third-party page bodies."""

import argparse
from collections import Counter
import csv
from datetime import datetime, timezone
import gzip
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import time
from urllib.error import URLError
from urllib.parse import urljoin, urlsplit
from urllib.request import HTTPError, HTTPRedirectHandler, Request, build_opener
from urllib.robotparser import RobotFileParser
import xml.etree.ElementTree as ET

BASE = 'https://mbtitypeguide.com'
EN_COMPATIBILITY = BASE + '/en/compatibility'
OUT = Path(__file__).resolve().parent.parent / 'archive' / 'mbtitypeguide.com' / 'snapshots'
AGENT = 'SiteEditorialResearch'
USER_AGENT = 'Mozilla/5.0 (compatible; SiteEditorialResearch/1.0)'
LOCALE = re.compile(r'[a-z]{2,3}(?:-[A-Za-z]{2,8})?\Z')
TYPE = re.compile(r'[ie][ns][tf][jp]\Z')
SITEMAP = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
XHTML = '{http://www.w3.org/1999/xhtml}'
SAMPLES = {
    'ja': ('/compatibility', '/love-compatibility', '/compatibility/enfp-isfp', '/compatibility/enfp-entp',
           '/love/enfp-entp-compatibility', '/love/intj-enfp-compatibility', '/love/infj-enfp-compatibility',
           '/love/infj-infp-compatibility', '/love/enfp-infp-compatibility', '/compatibility/entp-intj',
           '/love/entp-intj-compatibility', '/compatibility/infp-istp', '/compatibility/intp-isfp',
           '/types/infp', '/psychology/intj-vs-infj-differences'),
    'en': ('/compatibility', '/love-compatibility', '/love/enfp-infp-compatibility', '/compatibility/enfp-infp',
           '/love/infp-enfj-compatibility', '/love/entj-enfj-compatibility', '/compatibility/entp-infj',
           '/compatibility/intj-intp', '/psychology/intj-vs-intp-key-differences-thinking',
           '/love/why-sensing-intuitive-communication-clashes', '/love/infj-enfp-compatibility',
           '/love/intp-entj-compatibility', '/types/infp'),
}


def utc():
    return datetime.now(timezone.utc).isoformat(timespec='seconds')


def allowed_url(url):
    parts = urlsplit(url)
    return (parts.scheme == 'https' and parts.netloc == 'mbtitypeguide.com' and not parts.query
            and not parts.fragment and '\\' not in parts.path)


def is_en_compatibility(url):
    return allowed_url(url) and bool(re.fullmatch(r'/en/compatibility(?:/[a-z0-9-]+)*/?', urlsplit(url).path))


def classify(url):
    path = urlsplit(url).path.strip('/').split('/')
    locale = path.pop(0) if LOCALE.fullmatch(path[0]) else None
    section = path[0] if path and path[0] else 'home'
    codes = [word for word in path[-1].split('-') if TYPE.fullmatch(word)] if len(path) > 1 else []
    pair = '-'.join(sorted(codes)) if len(codes) == 2 else None
    return {'path_locale': locale, 'section': section, 'pair_key': pair, 'same_type': bool(pair and codes[0] == codes[1])}


def edge(url, language, target, source):
    return {'from_url': url, 'hreflang': language, 'to_url': target, 'source': source}


def parse_sitemap(body, url):
    root = ET.fromstring(body)
    if root.tag == SITEMAP + 'sitemapindex':
        children = [entry.text.strip() for entry in root.findall(f'{SITEMAP}sitemap/{SITEMAP}loc') if entry.text]
        return children, [], []
    if root.tag != SITEMAP + 'urlset':
        raise ValueError(f'Unexpected sitemap root: {root.tag}')
    rows, edges = [], []
    for entry in root.findall(SITEMAP + 'url'):
        loc = entry.findtext(SITEMAP + 'loc', '').strip()
        if not loc:
            raise ValueError(f'Missing loc in {url}')
        rows.append({'source_url': loc, 'source_sitemap': url, **classify(loc),
                     'sitemap_lastmod': entry.findtext(SITEMAP + 'lastmod'), 'fetch_status': 'not_requested'})
        edges.extend(edge(loc, link.get('hreflang'), link.get('href'), 'sitemap')
                     for link in entry.findall(XHTML + 'link') if link.get('rel') == 'alternate'
                     and link.get('hreflang') and link.get('href'))
    return [], rows, edges


class PageMetadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.language = None
        self.canonicals = []
        self.alternates = []
        self.robots = {}
        self.title = ''
        self.h1 = ''
        self.headings = Counter()
        self.capture = None
        self.h2_labels = []
        self.h2_text = ''
        self.links = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'html':
            self.language = attrs.get('lang')
        elif tag == 'link' and attrs.get('href'):
            rel = (attrs.get('rel') or '').lower().split()
            if 'canonical' in rel:
                self.canonicals.append(attrs['href'])
            if 'alternate' in rel and attrs.get('hreflang'):
                self.alternates.append((attrs['hreflang'], attrs['href']))
        elif tag == 'a' and attrs.get('href'):
            self.links.add(attrs['href'])
        elif tag == 'meta' and (attrs.get('name') or '').lower() in ('robots', 'googlebot'):
            self.robots[attrs['name'].lower()] = attrs.get('content')
        elif tag == 'title' or re.fullmatch('h[1-6]', tag):
            if tag != 'title':
                self.headings[tag] += 1
            if tag in ('title', 'h1') and not getattr(self, tag):
                self.capture = tag
            elif tag == 'h2' and len(self.h2_labels) < 30:
                self.h2_text = ''
                self.capture = tag

    def handle_endtag(self, tag):
        if tag == self.capture:
            if tag == 'h2':
                label = ' '.join(self.h2_text.split())
                if label:
                    self.h2_labels.append(label)
            self.capture = None

    def handle_data(self, data):
        if self.capture:
            field = 'h2_text' if self.capture == 'h2' else self.capture
            setattr(self, field, (getattr(self, field) + data)[:500])

    def compatibility_links(self, base):
        urls = {urljoin(base, href).split('#', 1)[0].rstrip('/') for href in self.links}
        return sorted(url for url in urls if url != base.rstrip('/') and is_en_compatibility(url))


class StopRun(RuntimeError):
    pass


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


class Client:
    def __init__(self, page_limit, en_compatibility=False):
        self.opener = build_opener(NoRedirect())
        self.last_request = float('-inf')
        self.deadline = time.monotonic() + (390 if en_compatibility else 150)
        self.page_limit = page_limit
        self.en_compatibility = en_compatibility
        self.page_requests = 0
        self.robots = None

    def get(self, url, *, kind, max_bytes, accept='*/*'):
        for _ in range(5):
            if (not allowed_url(url) or (kind == 'page' and self.en_compatibility and not is_en_compatibility(url))
                    or (kind != 'robots' and not self.robots.can_fetch(AGENT, url))):
                raise ValueError(f'Out of scope or blocked by robots: {url}')
            delay = 1
            if self.robots:
                rate = self.robots.request_rate(AGENT)
                delay = max(delay, self.robots.crawl_delay(AGENT) or 0, rate.seconds / rate.requests if rate else 0)
            wait = max(0, delay - (time.monotonic() - self.last_request))
            if time.monotonic() + wait >= self.deadline:
                raise StopRun('Run time limit reached')
            if kind == 'page' and self.page_requests >= self.page_limit:
                raise StopRun('Page request limit reached')
            time.sleep(wait)
            self.last_request = time.monotonic()
            if kind == 'page':
                self.page_requests += 1
            request = Request(url, headers={'User-Agent': USER_AGENT, 'Accept': accept})
            try:
                response = self.opener.open(request, timeout=min(10, self.deadline - self.last_request))
            except HTTPError as error:
                response = error
            with response:
                status, headers = response.status, response.headers
                if status in (403, 429):
                    raise StopRun(f'HTTP {status}: {url}; Retry-After: {headers.get("Retry-After") or "not provided"}')
                if status in (301, 302, 303, 307, 308) and headers.get('Location'):
                    url = urljoin(url, headers['Location'])
                    continue
                body = response.read(max_bytes + 1) if status == 200 else b''
                if len(body) > max_bytes:
                    raise ValueError(f'Response exceeds {max_bytes} bytes: {url}')
                return url, status, headers, body
        raise ValueError(f'Too many redirects: {url}')


def write_jsonl(path, records):
    with path.open('w', encoding='utf-8', newline='\n') as handle:
        for record in records:
            handle.write(json.dumps(record, ensure_ascii=False, separators=(',', ':')) + '\n')


def write_compatibility_index(path, targets, pages):
    fields = ('pair_key', 'page_kind', 'source_url', 'discovery', 'status', 'canonical', 'html_lang',
              'title', 'h1', 'h2_count', 'section_headings', 'related_pair_link_count')
    by_url = {page['source_url']: page for page in pages}
    with path.open('w', encoding='utf-8-sig', newline='') as handle:
        writer = csv.DictWriter(handle, fieldnames=fields)
        writer.writeheader()
        for target in targets:
            url = target['source_url']
            page = by_url.get(url, {})
            labels = page.get('section_headings', [])
            writer.writerow({
                'pair_key': target['pair_key'],
                'page_kind': 'overview' if url == EN_COMPATIBILITY else 'same_type' if target['same_type']
                else 'pair' if target['pair_key'] else 'other',
                'source_url': url, 'discovery': '; '.join(target['discovery']), 'status': page.get('status'),
                'canonical': '; '.join(page.get('canonicals', [])), 'html_lang': page.get('html_lang'),
                'title': page.get('title'), 'h1': page.get('h1'), 'h2_count': len(labels),
                'section_headings': ' | '.join(labels), 'related_pair_link_count': sum(
                    link != EN_COMPATIBILITY for link in page.get('compatibility_links', [])),
            })


def run(args, output):
    client = Client(args.limit, args.en_compatibility)
    targets = {}
    rows, alternates, issues, pages, sitemaps = {}, [], [], [], []
    started = utc()
    discovery_complete = False
    result = 'complete'
    (output / 'sitemaps').mkdir(parents=True)
    try:
        robots_url, status, _, body = client.get(BASE + '/robots.txt', kind='robots', max_bytes=100_000)
        if status != 200:
            raise StopRun(f'Cannot verify robots.txt: HTTP {status}')
        (output / 'robots.txt').write_bytes(body)
        client.robots = RobotFileParser(robots_url)
        client.robots.parse(body.decode('utf-8-sig').splitlines())
        queue = list(dict.fromkeys(client.robots.site_maps() or [BASE + '/sitemap.xml']))
        seen = set()
        while queue:
            url = queue.pop(0)
            if url in seen:
                continue
            if not allowed_url(url) or not client.robots.can_fetch(AGENT, url):
                issues.append({'kind': 'sitemap_out_of_scope_or_blocked', 'url': url})
                continue
            if len(seen) >= 16:
                raise StopRun('Sitemap request limit reached')
            seen.add(url)
            final, status, _, body = client.get(url, kind='sitemap', max_bytes=12_000_000)
            if status != 200:
                raise StopRun(f'Sitemap HTTP {status}: {final}')
            children, discovered, edges = parse_sitemap(body, final)
            filename = f'sitemap-{len(seen):02d}.xml.gz'
            (output / 'sitemaps' / filename).write_bytes(gzip.compress(body, mtime=0))
            sitemaps.append({'url': final, 'file': f'sitemaps/{filename}', 'bytes': len(body), 'sha256': sha256(body).hexdigest()})
            queue.extend(children)
            alternates.extend(edges)
            for row in discovered:
                source = row['source_url']
                if source in rows:
                    issues.append({'kind': 'duplicate_loc', 'url': source, 'sitemap': final})
                else:
                    rows[source] = {**row, 'discovered_at': started}
        if not rows:
            raise StopRun('No sitemap URLs discovered')
        discovery_complete = True
        if args.en_compatibility:
            targets[EN_COMPATIBILITY] = {'source_url': EN_COMPATIBILITY, 'discovery': ['seed']}
            for url in sorted(rows):
                if is_en_compatibility(url):
                    targets.setdefault(url.rstrip('/'), {'source_url': url.rstrip('/'), 'discovery': []})['discovery'].append('sitemap')
            page_urls = list(targets)
        else:
            page_urls = [f'{BASE}/{locale}{path}' for locale in args.sample for path in SAMPLES[locale]][:args.limit]
        for url in page_urls:
            try:
                final, status, headers, body = client.get(url, kind='page', max_bytes=2_500_000, accept='text/html')
                page = {'source_url': url, 'final_url': final, **classify(url), 'status': status, 'fetched_at': utc(),
                        'content_type': headers.get('Content-Type'), 'x_robots_tag': headers.get('X-Robots-Tag'),
                        'etag': headers.get('ETag'), 'last_modified': headers.get('Last-Modified')}
                pages.append(page)
                if status == 200 and headers.get_content_type() == 'text/html':
                    parsed = PageMetadata()
                    parsed.feed(body.decode(headers.get_content_charset() or 'utf-8', errors='replace'))
                    parsed.close()
                    page.update(html_lang=parsed.language, canonicals=[urljoin(final, c) for c in parsed.canonicals],
                                title=' '.join(parsed.title.split()), h1=' '.join(parsed.h1.split()),
                                headings=dict(parsed.headings), robots=parsed.robots)
                    if args.en_compatibility:
                        page.update(section_headings=parsed.h2_labels, compatibility_links=parsed.compatibility_links(final))
                        for link in page['compatibility_links']:
                            if link not in targets:
                                targets[link] = {'source_url': link, 'discovery': ['html'], 'referrer': final}
                                page_urls.append(link)
                            elif 'html' not in targets[link]['discovery']:
                                targets[link]['discovery'].append('html')
                    alternates.extend(edge(final, lang, urljoin(final, href), 'html') for lang, href in parsed.alternates)
                    if parsed.language != classify(final)['path_locale'] or page['canonicals'] != [final] or not parsed.h1:
                        issues.append({'kind': 'metadata_review', 'url': url, 'final_url': final,
                                       'html_lang': parsed.language, 'canonicals': page['canonicals'], 'has_h1': bool(parsed.h1)})
                    if url in rows:
                        rows[url]['fetch_status'] = 'metadata_collected'
                else:
                    result = 'partial'
                    issues.append({'kind': 'page_http_or_type', 'url': url, 'status': status, 'content_type': page['content_type']})
                    if url in rows:
                        rows[url]['fetch_status'] = 'failed'
                print(f'{status} {url}', flush=True)
            except (URLError, ValueError, OSError) as exc:
                result = 'partial'
                issues.append({'kind': 'page_failed_or_skipped', 'url': url, 'detail': str(exc)})
                if url in rows:
                    rows[url]['fetch_status'] = 'failed_or_skipped'
            except StopRun:
                if url in rows:
                    rows[url]['fetch_status'] = 'interrupted'
                raise
    except (StopRun, URLError, OSError, ValueError, ET.ParseError) as exc:
        result = 'stopped'
        issues.append({'kind': 'run_stopped', 'detail': str(exc)})
        print(exc, flush=True)
    finally:
        if discovery_complete:
            write_jsonl(output / 'discovered.jsonl', rows.values())
            write_jsonl(output / 'alternates.jsonl', alternates)
        write_jsonl(output / 'issues.jsonl', issues)
        if args.en_compatibility and discovery_complete:
            collected = {page['source_url']: page for page in pages if 'headings' in page}
            target_records = [{**target, **classify(url), 'fetch_status': (
                'metadata_collected' if url in collected else rows.get(url, {}).get('fetch_status', 'not_collected'))}
                for url, target in targets.items()]
            write_jsonl(output / 'en-compatibility-targets.jsonl', target_records)
            write_compatibility_index(output / 'en-compatibility-index.csv', target_records, pages)
        if pages:
            (output / 'pages').mkdir()
            for locale in sorted({page['path_locale'] or 'unknown' for page in pages}):
                write_jsonl(output / 'pages' / f'{locale}.jsonl', (p for p in pages if (p['path_locale'] or 'unknown') == locale))
        summary = {'schema_version': 1, 'started_at': started, 'finished_at': utc(), 'status': result,
                   'discovery_complete': discovery_complete, 'user_agent': USER_AGENT, 'scope': BASE,
                   'terms_review_url': BASE + '/en/terms', 'sample_locales': args.sample,
                   'page_request_budget': args.limit, 'page_requests': client.page_requests,
                   'by_locale': dict(sorted(Counter(row['path_locale'] or 'unknown' for row in rows.values()).items())),
                   'unique_urls': len(rows), 'page_statuses': dict(Counter(page['status'] for page in pages)),
                   'page_metadata_collected': sum('headings' in page for page in pages),
                   'target_scope': EN_COMPATIBILITY if args.en_compatibility else None,
                   'target_count': len(targets) if args.en_compatibility else None,
                   'alternates_by_source': dict(Counter(record['source'] for record in alternates)),
                   'issues_by_kind': dict(Counter(issue['kind'] for issue in issues)), 'sitemaps': sitemaps}
        (output / 'run.json').write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'{output}: {result}; {len(rows)} URLs, {len(pages)} page responses, {len(issues)} issues', flush=True)
    return result != 'complete'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--sample', nargs='+', choices=tuple(SAMPLES), default=[], help='Explicitly opt in to page metadata sampling')
    mode.add_argument('--en-compatibility', action='store_true', help='Archive all discovered public English compatibility pages')
    parser.add_argument('--limit', type=int, help='Maximum page requests, including redirects')
    args = parser.parse_args()
    max_limit = 175 if args.en_compatibility else 40
    if args.limit is None:
        args.limit = max_limit
    if not 1 <= args.limit <= max_limit:
        parser.error(f'--limit must be between 1 and {max_limit} in the selected mode')
    if len(set(args.sample)) != len(args.sample):
        parser.error('Sample locales must not repeat')
    run_id = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
    raise SystemExit(run(args, OUT / run_id))


if __name__ == '__main__':
    main()

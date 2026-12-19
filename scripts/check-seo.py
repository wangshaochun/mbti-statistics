"""Audit a Next.js production build over HTTP; stdlib only.

Run `npm run build`, then `python scripts/check-seo.py --output SEO-URL-INVENTORY.csv`.
The script manages a temporary Next server. Use --base only for a running build.
"""
import argparse
import concurrent.futures
import csv
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import socket
import subprocess
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import build_opener, HTTPRedirectHandler, urlopen, Request
import xml.etree.ElementTree as ET

SITE = 'https://mbti-aisho.com'
LANGUAGES = {'ja': 'ja', 'en': 'en', 'ko': 'ko', 'es': 'es', 'zh': 'zh-CN', 'ru': 'ru'}
SM = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
XHTML = '{http://www.w3.org/1999/xhtml}'


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonical = []
        self.alternates = {}
        self.links = set()
        self.meta = {}
        self.schemas = []
        self.h1 = 0
        self.lang = None
        self.ld = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'html':
            self.lang = attrs.get('lang')
        elif tag == 'h1':
            self.h1 += 1
        elif tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical.append(attrs['href'])
        elif tag == 'link' and attrs.get('rel') == 'alternate' and 'hreflang' in attrs:
            key = attrs['hreflang']
            assert key not in self.alternates, f'duplicate hreflang: {key}'
            self.alternates[key] = attrs['href']
        elif tag == 'a' and 'href' in attrs:
            self.links.add(attrs['href'])
        elif tag == 'meta' and (key := attrs.get('name') or attrs.get('property')):
            self.meta[key] = attrs.get('content', '')
        elif tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.ld = ''

    def handle_data(self, data):
        if self.ld is not None:
            self.ld += data

    def handle_endtag(self, tag):
        if tag == 'script' and self.ld is not None:
            self.schemas.append(json.loads(self.ld))
            self.ld = None


def fetch(base, path, headers=None):
    try:
        response = urlopen(Request(base + path, headers=headers or {}), timeout=20)
    except HTTPError as error:
        response = error
    with response:
        return response.status, response.geturl(), response.read().decode('utf-8')


def get_xml(base, path):
    status, _, body = fetch(base, path)
    assert status == 200, (path, status)
    return ET.fromstring(body)


def path_locale(path):
    chunks = path.strip('/').split('/')
    if chunks[0] in LANGUAGES and chunks[0] != 'ja':
        return chunks[0], '/' + '/'.join(chunks[1:])
    return 'ja', path


def family(path):
    first = path.split('/')[1]
    return {'': 'home', 'type': 'type-detail', 'types': 'type-index', 'compatibility': 'compatibility-hub' if path == '/compatibility' else 'pair', 'diagnostics': 'diagnostics', 'statistics': 'statistics', 'characters': 'characters', 'careers': 'career-index', 'career': 'career-guide', 'blog': 'blog-index' if path == '/blog' else 'blog-post', 'compare': 'type-comparison', 'faq': 'faq'}.get(first, 'policy')


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def audit(base, output):
    status, final, _ = fetch(base, '/')
    assert (status, final) == (200, base + '/'), (status, final)
    try:
        with build_opener(NoRedirect()).open(
            Request(base + '/', headers={'Accept-Language': 'en-US,en;q=0.9'}), timeout=20
        ) as response:
            raise AssertionError(('expected language redirect', response.status))
    except HTTPError as response:
        with response:
            assert (response.code, response.headers.get('Location')) == (307, '/en')
    for path, language in (('/en', 'ja'), ('/type/infp', 'en')):
        status, final, _ = fetch(base, path, {'Accept-Language': language})
        assert (status, final) == (200, base + path), (status, final)
    status, _, robots = fetch(base, '/robots.txt')
    assert status == 200 and 'Disallow: /_next/' not in robots and f'Sitemap: {SITE}/sitemap.xml' in robots

    sections = get_xml(base, '/sitemap.xml')
    assert sections.tag == SM + 'sitemapindex' and len(sections) == 5
    submitted = {}
    for section in sections:
        doc = get_xml(base, urlsplit(section.findtext(SM + 'loc')).path)
        assert doc.tag == SM + 'urlset'
        for entry in doc:
            url = entry.findtext(SM + 'loc')
            assert url.startswith(SITE + '/') and url not in submitted, url
            alternates = {link.attrib['hreflang']: link.attrib['href'] for link in entry.findall(XHTML + 'link')}
            lastmod = entry.findtext(SM + 'lastmod') or ''
            assert not lastmod or re.fullmatch(r'\d{4}-\d{2}-\d{2}(?:T.*)?', lastmod), (url, lastmod)
            submitted[url] = (alternates, lastmod)
    legacy = get_xml(base, '/api/sitemap.xml')
    assert {entry.findtext(SM + 'loc') for entry in legacy} == set(submitted)
    for url, (alternates, _) in submitted.items():
        assert all(target in submitted and submitted[target][0] == alternates for target in alternates.values()), url

    manifest = json.loads(Path('.next/prerender-manifest.json').read_text(encoding='utf-8'))
    paths = {urlsplit(url).path for url in submitted}
    for route in manifest['routes']:
        if route in ('/404', '/500', '/ja/404', '/ja/500') or re.fullmatch(r'/(?:ja|en|ko|es|zh|ru)/(?:404|500)', route):
            continue
        paths.add((route[3:] or '/') if route == '/ja' or route.startswith('/ja/') else route)

    def inspect(path):
        locale, unlocalized = path_locale(path)
        url = SITE + path
        status, final, html = fetch(base, path)
        assert status == 200 and final == base + path, (path, status, final)
        page = Page(html)
        assert page.lang in (locale, LANGUAGES[locale]) and page.h1 == 1, (path, page.lang, page.h1)
        assert len(page.canonical) == 1, (path, page.canonical)
        canonical = page.canonical[0]
        assert page.meta.get('description') and page.meta.get('og:url') == canonical and page.meta.get('twitter:card'), path
        category = family(unlocalized)
        if url in submitted:
            alternates, lastmod = submitted[url]
            assert canonical == url and 'noindex' not in page.meta.get('robots', ''), path
            assert page.alternates == alternates and alternates[LANGUAGES[locale]] == url, (path, page.alternates)
            assert all(urlsplit(target).path in page.links for target in set(alternates.values())), (path, 'missing language link')
            disposition = 'submitted'
        elif canonical != url:
            assert canonical in submitted and not page.alternates, (path, canonical)
            disposition, lastmod = 'duplicate-canonical', ''
        else:
            assert 'noindex' in page.meta.get('robots', '') and not page.alternates, path
            disposition, lastmod = 'noindex', ''
        schema_types = [schema['@type'] for schema in page.schemas]
        if category == 'blog-post':
            assert schema_types.count('BlogPosting') == 1 and 'Article' not in schema_types, path
            assert 'BreadcrumbList' in schema_types, path
        if category == 'home':
            assert 'Organization' in schema_types and any(schema.get('isPartOf', {}).get('@type') == 'WebSite' for schema in page.schemas), path
        if category == 'compatibility-hub':
            prefix = '' if locale == 'ja' else f'/{locale}'
            assert sum(link.startswith(f'{prefix}/compatibility/') for link in page.links) >= 8, path
        if category == 'blog-index':
            prefix = '' if locale == 'ja' else f'/{locale}'
            assert sum(link.startswith(f'{prefix}/blog/') for link in page.links) >= 237, path
        return [category, locale, url, status, disposition, canonical, len(page.alternates), lastmod]

    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
        rows = list(pool.map(inspect, sorted(paths)))
    for locale in LANGUAGES:
        prefix = '' if locale == 'ja' else f'/{locale}'
        for missing in ('/type/not-a-type', '/compatibility/infp-infp', '/blog/seo-missing-post'):
            status, _, body = fetch(base, prefix + missing)
            assert status == 404 and 'noindex' in Page(body).meta.get('robots', ''), (prefix + missing, status)
    if output:
        with open(output, 'w', newline='', encoding='utf-8') as target:
            writer = csv.writer(target)
            writer.writerow(['category', 'locale', 'url', 'local_http', 'index_policy', 'canonical', 'alternate_count', 'sitemap_lastmod'])
            writer.writerows(sorted(rows))
    print(f'{len(rows)} page URLs checked; {len(submitted)} submitted; 18 negative HTTP checks passed')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base')
    parser.add_argument('--output')
    args = parser.parse_args()
    if args.base:
        audit(args.base.rstrip('/'), args.output)
        return
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        port = sock.getsockname()[1]
    base = f'http://127.0.0.1:{port}'
    server = subprocess.Popen(['node', 'node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', str(port)])
    try:
        for _ in range(60):
            try:
                if fetch(base, '/robots.txt')[0] == 200:
                    break
            except URLError:
                time.sleep(0.2)
        else:
            raise RuntimeError('Production server did not start; run npm run build first')
        audit(base, args.output)
    finally:
        server.terminate()
        server.wait(timeout=10)


if __name__ == '__main__':
    main()

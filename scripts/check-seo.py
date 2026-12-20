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
PRIORITY_TYPES = {'esfj', 'esfp', 'estj', 'isfp', 'istp'}
SM = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
XHTML = '{http://www.w3.org/1999/xhtml}'


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonical = []
        self.alternates = {}
        self.links = set()
        self.ids = set()
        self.meta = {}
        self.schemas = []
        self.h1 = 0
        self.lang = None
        self.ld = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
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


def audit(base, output, require_vercel_redirects=False):
    status, final, _ = fetch(base, '/')
    assert (status, final) == (200, base + '/'), (status, final)
    for path, language, cookie, country in (
        ('/', 'en-US,en;q=0.9', 'NEXT_LOCALE=en', 'US'),
        ('/en', 'ja', 'NEXT_LOCALE=ja', 'JP'),
        ('/type/infp', 'en', 'NEXT_LOCALE=en', 'US'),
    ):
        with build_opener(NoRedirect()).open(Request(base + path, headers={
            'Accept-Language': language, 'Cookie': cookie, 'X-Vercel-IP-Country': country,
        }), timeout=20) as response:
            assert (response.status, response.geturl()) == (200, base + path), path
    status, _, robots = fetch(base, '/robots.txt')
    assert status == 200 and 'Disallow: /_next/' not in robots and f'Sitemap: {SITE}/sitemap.xml' in robots

    sections = get_xml(base, '/sitemap.xml')
    assert sections.tag == SM + 'sitemapindex'
    children = [section.findtext(SM + 'loc') for section in sections]
    assert children == [f'{SITE}/sitemap-{locale}.xml' for locale in LANGUAGES], children
    submitted = {}
    for locale, child in zip(LANGUAGES, children):
        doc = get_xml(base, urlsplit(child).path)
        assert doc.tag == SM + 'urlset'
        locale_paths = set()
        for entry in doc:
            url = entry.findtext(SM + 'loc')
            assert url.startswith(SITE + '/') and url not in submitted, url
            actual_locale, unlocalized = path_locale(urlsplit(url).path)
            assert actual_locale == locale, (locale, url)
            locale_paths.add(unlocalized)
            alternates = {link.attrib['hreflang']: link.attrib['href'] for link in entry.findall(XHTML + 'link')}
            lastmod = entry.findtext(SM + 'lastmod') or ''
            assert not lastmod or re.fullmatch(r'\d{4}-\d{2}-\d{2}(?:T.*)?', lastmod), (url, lastmod)
            submitted[url] = (alternates, lastmod)
        core = {'/', '/types', '/compatibility'}
        assert core <= locale_paths
        assert sum(path.startswith('/type/') for path in locale_paths) == 16
        if locale != 'ja':
            allowed_blog = {'/blog/12', '/blog/817'} if locale == 'en' else set()
            assert {p for p in locale_paths if not p.startswith('/type/')} == core | allowed_blog, locale
    legacy = get_xml(base, '/api/sitemap.xml')
    assert {entry.findtext(SM + 'loc') for entry in legacy} == set(submitted)
    legacy_sections = ('pages', 'types', 'compatibility', 'topics', 'blog')
    legacy_paths = {entry.findtext(SM + 'loc') for section in legacy_sections
                    for entry in get_xml(base, f'/sitemap-{section}.xml')}
    assert legacy_paths == set(submitted)
    for url, (alternates, _) in submitted.items():
        assert all(target in submitted and submitted[target][0] == alternates for target in alternates.values()), url

    manifest = json.loads(Path('.next/prerender-manifest.json').read_text(encoding='utf-8'))
    paths = {urlsplit(url).path for url in submitted}
    page_manifest = json.loads(Path('.next/server/pages-manifest.json').read_text(encoding='utf-8'))
    static_routes = {route for route, file in page_manifest.items() if file.endswith('.html')}
    for route in set(manifest['routes']) | static_routes:
        if route in ('/404', '/500', '/ja/404', '/ja/500') or re.fullmatch(r'/(?:ja|en|ko|es|zh|ru)/(?:404|500)', route):
            continue
        paths.add((route[3:] or '/') if route == '/ja' or route.startswith('/ja/') else route)

    config = json.loads(Path('vercel.json').read_text(encoding='utf-8'))
    with Path('SEO-REDIRECTS.csv').open(encoding='utf-8', newline='') as source:
        redirects = list(csv.DictReader(source))
    assert config['redirects'] == [{
        'source': urlsplit(row['source_url']).path,
        'destination': urlsplit(row['target_url']).path,
        'statusCode': int(row['http_status']),
    } for row in redirects]
    sources = {row['source_url'] for row in redirects}
    assert len(sources) == len(redirects) and not sources.intersection(submitted)
    paths.update(urlsplit(source).path for source in sources)
    redirect_source_paths = {urlsplit(source).path for source in sources}
    for row in redirects:
        source, target = row['source_url'], row['target_url']
        assert row['http_status'] == '301' and target in submitted and target not in sources
        assert path_locale(urlsplit(source).path)[0] == path_locale(urlsplit(target).path)[0] == row['locale']

    def inspect(path):
        locale, unlocalized = path_locale(path)
        url = SITE + path
        status, final, html = fetch(base, path)
        if url in sources and final != base + path:
            target = next(row['target_url'] for row in redirects if row['source_url'] == url)
            assert (status, final) == (200, base + urlsplit(target).path)
            try:
                build_opener(NoRedirect()).open(Request(base + path), timeout=20).close()
            except HTTPError as response:
                with response:
                    assert response.code == 301 and response.headers.get('Location') in (target, urlsplit(target).path), path
            else:
                raise AssertionError((path, 'expected server-side 301'))
            return [family(unlocalized), locale, url, 301, 'redirect', target, 0, '']
        assert not (require_vercel_redirects and url in sources), (path, 'Vercel 301 did not execute')
        if url in sources:
            # Local `next start` does not apply vercel.json. Redirect sources are
            # intentionally excluded from static generation; Preview/Production
            # must still be checked with --require-vercel-redirects.
            assert status in (404, 410), (path, status, 'redirect source still rendered locally')
            return [family(unlocalized), locale, url, status, 'redirect-source-local', '', 0, '']
        assert status == 200 and final == base + path, (path, status, final)
        page = Page(html)
        assert page.lang in (locale, LANGUAGES[locale]) and page.h1 == 1, (path, page.lang, page.h1)
        assert len(page.canonical) == 1, (path, page.canonical)
        canonical = page.canonical[0]
        assert page.meta.get('description') and page.meta.get('og:url') == canonical and page.meta.get('twitter:card'), path
        assert not redirect_source_paths.intersection(page.links), (path, 'redirect source link')
        category = family(unlocalized)
        if locale == 'ja' and path == '/types':
            assert 'type-guides-heading' in page.ids
            assert {f'/type/{code}' for code in PRIORITY_TYPES} <= page.links
        if category == 'type-detail' and unlocalized.split('/')[-1] in PRIORITY_TYPES:
            sections = {'similar-types', 'love', 'work', 'character-examples'}
            if locale == 'ja':
                assert sections <= page.ids and all(
                    f'#{id_}' in page.links or f'{path}#{id_}' in page.links for id_ in sections
                ), path
            else:
                assert not sections.intersection(page.ids), path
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
            assert not re.search(r'\*{2,}|#{2,6}(?=\s)', page.meta['description']), path
            assert schema_types.count('BlogPosting') == 1 and 'Article' not in schema_types, path
            assert 'BreadcrumbList' in schema_types, path
        if category == 'home':
            assert 'Organization' in schema_types and any(schema.get('isPartOf', {}).get('@type') == 'WebSite' for schema in page.schemas), path
        if category == 'compatibility-hub':
            prefix = '' if locale == 'ja' else f'/{locale}'
            pair_links = sum(link.startswith(f'{prefix}/compatibility/') for link in page.links)
            if locale == 'ja':
                assert pair_links >= 8, path
            else:
                assert pair_links == 0, (path, 'non-Japanese pair pages are noindex and should use non-anchor navigation')
        if category == 'blog-index':
            assert not redirect_source_paths.intersection(page.links), (path, 'redirect source link')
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
    parser.add_argument('--require-vercel-redirects', action='store_true', help='Require live Vercel 301s (use with --base)')
    args = parser.parse_args()
    if args.base:
        audit(args.base.rstrip('/'), args.output, args.require_vercel_redirects)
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

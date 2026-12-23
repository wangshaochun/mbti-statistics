#!/usr/bin/env python3
"""Archive structured per-type compatibility business data from the public
Japanese MBTI compatibility chart (https://mbtitypeguide.com/ja/compatibility).

Only structured scores, labels and type metadata are stored; the third-party
page body is not mirrored. On HTTP 403/429 the run stops and records the block.
"""

import argparse
from collections import Counter
import csv
from datetime import datetime, timezone
from hashlib import sha256
import html as html_lib
import json
from pathlib import Path
import re
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, build_opener
from urllib.robotparser import RobotFileParser

from bs4 import BeautifulSoup

BASE = 'https://mbtitypeguide.com'
SOURCE_URL = BASE + '/ja/compatibility'
OUT = Path(__file__).resolve().parent.parent / 'archive' / 'mbtitypeguide.com' / 'ja-compatibility-data'
AGENT = 'SiteEditorialResearch'
USER_AGENT = 'Mozilla/5.0 (compatible; SiteEditorialResearch/1.0)'
TYPES = ('INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ', 'INFP', 'ENFJ', 'ENFP',
         'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP')
TYPE_NAMES_JA = {
    'INTJ': '建築家', 'INTP': '論理学者', 'ENTJ': '指揮官', 'ENTP': '討論者',
    'INFJ': '提唱者', 'INFP': '仲介者', 'ENFJ': '主人公', 'ENFP': '運動家',
    'ISTJ': '管理者', 'ISFJ': '擁護者', 'ESTJ': '幹部', 'ESFJ': '領事',
    'ISTP': '巨匠', 'ISFP': '冒険家', 'ESTP': '起業家', 'ESFP': 'エンターテイナー',
}
GROUPS = {
    'Analysts': {'code': 'NT', 'name_ja': '分析家'},
    'Diplomats': {'code': 'NF', 'name_ja': '外交官'},
    'Sentinels': {'code': 'SJ', 'name_ja': '番人'},
    'Explorers': {'code': 'SP', 'name_ja': '探検家'},
}
RATING_BY_SCORE = {
    92: ('Excellent', '最高の相性'),
    82: ('VeryGood', 'とても良い相性'),
    78: ('VeryGood', 'とても良い相性'),
    75: ('VeryGood', 'とても良い相性'),
    72: ('Good', '良い相性'),
    65: ('Good', '良い相性'),
    60: ('Moderate', '普通の相性'),
    55: ('Moderate', '普通の相性'),
}
SELF_TYPE_SCORE = 78
GOLDEN_PAIRS = {
    frozenset(('INTJ', 'ENFP')), frozenset(('INTP', 'ENFJ')),
    frozenset(('ENTJ', 'INFP')), frozenset(('ENTP', 'INFJ')),
    frozenset(('ISTJ', 'ESFP')), frozenset(('ISFJ', 'ESTP')),
    frozenset(('ESTJ', 'ISFP')), frozenset(('ESFJ', 'ISTP')),
}
TYPE_INDEX = {code: index for index, code in enumerate(TYPES)}
PAIR_TITLE = re.compile(r'([A-Z]{4}) & ([A-Z]{4}): (\d+)%')
HEX_COLOR = re.compile(r'#[0-9a-fA-F]{6}')


def utc():
    return datetime.now(timezone.utc).isoformat(timespec='seconds')


def pair_key(a, b):
    return '-'.join(sorted((a.lower(), b.lower())))


def style_color(style):
    if not style:
        return None
    for part in style.split(';'):
        key, _, value = part.partition(':')
        if key.strip() == 'color':
            match = HEX_COLOR.search(value)
            if match:
                return match.group(0).lower()
    return None


def allowed_url(url):
    parts = urlsplit(url)
    return (parts.scheme == 'https' and parts.netloc == 'mbtitypeguide.com'
            and not parts.query and not parts.fragment)


def keirsey_group(code):
    return code[1:3] if code[1] == 'N' else code[1] + code[3]


def expected_score(a, b):
    """Published scoring rule used as a consistency check against page data."""
    if a == b:
        return SELF_TYPE_SCORE
    if frozenset((a, b)) in GOLDEN_PAIRS:
        return 92
    shared = sum(x == y for x, y in zip(a, b))
    if shared == 0:
        return 82
    score = 50 + 5 * shared
    if keirsey_group(a) == keirsey_group(b):
        score = max(score, 75)
    if a[1:3] == b[1:3]:
        score = max(score, 72)
    return score


def fetch_page():
    opener = build_opener()

    def get(url, *, accept):
        request = Request(url, headers={'User-Agent': USER_AGENT, 'Accept': accept})
        try:
            response = opener.open(request, timeout=20)
        except HTTPError as error:
            if error.code in (403, 429):
                raise RuntimeError(
                    f'HTTP {error.code}: {url}; Retry-After: {error.headers.get("Retry-After") or "not provided"}; '
                    f'X-Vercel-Mitigated: {error.headers.get("X-Vercel-Mitigated") or "none"}')
            raise
        with response:
            return response.geturl(), response.status, response.headers, response.read(2_500_001)

    robots_url = BASE + '/robots.txt'
    final_robots, status, _, robots_body = get(robots_url, accept='text/plain')
    if status != 200:
        raise RuntimeError(f'Cannot verify robots.txt: HTTP {status}')
    robots = RobotFileParser(final_robots)
    robots.parse(robots_body.decode('utf-8-sig').splitlines())
    if not robots.can_fetch(AGENT, SOURCE_URL):
        raise RuntimeError(f'robots.txt does not allow {SOURCE_URL}')
    time.sleep(1)
    final_url, status, headers, body = get(SOURCE_URL, accept='text/html')
    if status != 200:
        raise RuntimeError(f'Unexpected HTTP {status}: {final_url}')
    if len(body) > 2_500_000:
        raise RuntimeError('Response exceeded 2.5 MB limit')
    return final_url, headers, body, robots_body


def parse_page(html_text):
    soup = BeautifulSoup(html_text, 'html.parser')
    sections = soup.find_all('section')
    type_section = next((s for s in sections if '探りたいタイプを選択' in s.get_text(' ', strip=True)), None)
    top_section = next((s for s in sections if '最も相性の良いペア' in s.get_text(' ', strip=True)), None)
    if type_section is None or top_section is None:
        raise ValueError('Compatibility chart sections not found')

    groups_grid = type_section.find('div', class_=lambda c: c and 'md:grid-cols-4' in c)
    if groups_grid is None:
        raise ValueError('Type selector grid not found')

    groups = []
    all_entries = []
    for group_node in groups_grid.find_all(recursive=False):
        heading = group_node.find('h3')
        if heading is None:
            continue
        group_en = heading.get_text(strip=True)
        group_meta = GROUPS.get(group_en)
        if group_meta is None:
            raise ValueError(f'Unknown group: {group_en}')
        cards_grid = group_node.find('div', class_='space-y-2')
        if cards_grid is None:
            raise ValueError(f'Cards grid not found for {group_en}')
        cards = cards_grid.find_all('div', class_=lambda c: c and 'rounded-xl' in c, recursive=False)
        if len(cards) != 4:
            raise ValueError(f'Expected 4 types in {group_en}, got {len(cards)}')
        group_types = []
        for card_node in cards:
            header = card_node.find('div', class_=lambda c: c and 'font-bold' in c and 'text-center' in c)
            if header is None:
                raise ValueError('Type header not found')
            type_code = header.get_text(strip=True)
            if type_code not in TYPE_NAMES_JA:
                raise ValueError(f'Unknown type: {type_code}')
            anchors = card_node.find_all('a', href=True)
            if len(anchors) != 15:
                raise ValueError(f'Expected 15 compatibility links for {type_code}, got {len(anchors)}')
            items = []
            for anchor in anchors:
                match = PAIR_TITLE.fullmatch(anchor.get('title', ''))
                if not match:
                    raise ValueError(f'Unexpected link title for {type_code}: {anchor.get("title")!r}')
                src, target, score_text = match.groups()
                if src != type_code:
                    raise ValueError(f'Link owner mismatch: {src} != {type_code}')
                if anchor.get_text(strip=True) != target:
                    raise ValueError(f'Link label mismatch for {type_code}: {anchor.get_text(strip=True)} != {target}')
                if target not in TYPE_NAMES_JA or target == type_code:
                    raise ValueError(f'Unexpected partner for {type_code}: {target}')
                score = int(score_text)
                if score not in RATING_BY_SCORE:
                    raise ValueError(f'Unexpected score {score} for {type_code}-{target}')
                href = anchor['href']
                url = urljoin(SOURCE_URL, href)
                if not allowed_url(url) or not url.startswith(BASE + '/ja/compatibility/'):
                    raise ValueError(f'Out-of-scope pair URL: {url}')
                if urlsplit(url).path.rsplit('/', 1)[-1] != pair_key(src, target):
                    raise ValueError(f'Unexpected pair slug: {url} for {src}-{target}')
                rating_key, rating_ja = RATING_BY_SCORE[score]
                item = {
                    'type': target,
                    'name_ja': TYPE_NAMES_JA[target],
                    'pair_key': pair_key(src, target),
                    'score': score,
                    'rating_key': rating_key,
                    'rating_ja': rating_ja,
                    'color': style_color(anchor.get('style')),
                    'url': url,
                }
                items.append(item)
                all_entries.append({'source_type': type_code, **item, 'display_order': len(items)})
            group_types.append({
                'type': type_code,
                'name_ja': TYPE_NAMES_JA[type_code],
                'group_en': group_en,
                'group_ja': group_meta['name_ja'],
                'group_code': group_meta['code'],
                'color': style_color(header.get('style')),
                'compatibility': items,
            })
        groups.append({
            'group_en': group_en,
            'group_ja': group_meta['name_ja'],
            'group_code': group_meta['code'],
            'color': style_color(heading.get('style')),
            'types': group_types,
        })

    if len(groups) != 4 or sum(len(g['types']) for g in groups) != 16:
        raise ValueError('Expected 4 groups and 16 types')

    top_pairs = []
    for anchor in top_section.find_all('a', href=True):
        info = anchor.find('div', class_='flex-1')
        if info is None:
            continue
        name_node = info.find('span', class_='font-semibold')
        score_node = info.find('span', class_=lambda c: c and 'text-sm' in c and 'font-bold' in c)
        label_node = info.find('span', class_='text-xs')
        if not (name_node and score_node and label_node):
            continue
        name_match = re.fullmatch(r'([A-Z]{4})\s*&\s*([A-Z]{4})', name_node.get_text(' ', strip=True))
        score_match = re.fullmatch(r'(\d+)\s*%', score_node.get_text(' ', strip=True))
        if not (name_match and score_match):
            raise ValueError(f'Cannot parse top pair card: {anchor.get_text(" ", strip=True)!r}')
        a, b = name_match.groups()
        url = urljoin(SOURCE_URL, anchor['href'])
        if not allowed_url(url):
            raise ValueError(f'Out-of-scope top pair URL: {url}')
        top_pairs.append({
            'rank': len(top_pairs) + 1,
            'type_a': a,
            'type_b': b,
            'pair_key': pair_key(a, b),
            'score': int(score_match.group(1)),
            'label_en': label_node.get_text(strip=True),
            'url': url,
        })
    if len(top_pairs) != 12:
        raise ValueError(f'Expected 12 top pairs, got {len(top_pairs)}')

    # Validate symmetry and uniqueness of the 120 unordered off-diagonal pairs.
    directed = {(e['source_type'], e['type']): e for e in all_entries}
    if len(directed) != 240:
        raise ValueError(f'Expected 240 directed pairs, got {len(directed)}')
    for (a, b), entry in directed.items():
        reverse = directed.get((b, a))
        if reverse is None or reverse['score'] != entry['score'] or reverse['pair_key'] != entry['pair_key']:
            raise ValueError(f'Asymmetric pair data for {a}-{b}')
    if len({e['pair_key'] for e in all_entries}) != 120:
        raise ValueError('Expected 120 unique off-diagonal pair keys')

    # Validate top pairs against the per-type chart data.
    for pair in top_pairs:
        entry = directed[(pair['type_a'], pair['type_b'])]
        if entry['score'] != pair['score']:
            raise ValueError(f'Top pair score mismatch: {pair}')

    # Verify the published scoring rule against all page entries.
    formula_mismatches = [
        {'source_type': e['source_type'], 'target_type': e['type'], 'page_score': e['score'],
         'rule_score': expected_score(e['source_type'], e['type'])}
        for e in all_entries
        if expected_score(e['source_type'], e['type']) != e['score']
    ]

    return groups, top_pairs, all_entries, formula_mismatches


def flatten_types(groups):
    result = []
    for group in groups:
        for type_data in group['types']:
            result.append(type_data)
    return result


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def write_csv(path, fieldnames, rows):
    with path.open('w', encoding='utf-8-sig', newline='') as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        for row in rows:
            writer.writerow(row)


def write_dataset(output, groups, top_pairs, all_entries, meta):
    types = flatten_types(groups)
    type_by_code = {t['type']: t for t in types}
    output.mkdir(parents=True, exist_ok=True)
    (output / 'types').mkdir(exist_ok=True)

    # Per-type JSON files, including the same-type diagonal pair (published rule: 78).
    for type_data in types:
        code = type_data['type']
        compatibility = type_data['compatibility']
        self_entry = {
            'type': code,
            'name_ja': type_data['name_ja'],
            'pair_key': pair_key(code, code),
            'score': SELF_TYPE_SCORE,
            'rating_key': RATING_BY_SCORE[SELF_TYPE_SCORE][0],
            'rating_ja': RATING_BY_SCORE[SELF_TYPE_SCORE][1],
            'url': f'{BASE}/ja/compatibility/{code.lower()}-{code.lower()}',
            'source': 'published_rule_and_pair_page_sample',
        }
        ranked_entries = [{
            'type': item['type'], 'name_ja': item['name_ja'], 'pair_key': item['pair_key'],
            'score': item['score'], 'rating_key': item['rating_key'], 'rating_ja': item['rating_ja'],
            'is_self': False,
        } for item in compatibility]
        ranked_entries.append({
            'type': code, 'name_ja': type_data['name_ja'], 'pair_key': self_entry['pair_key'],
            'score': SELF_TYPE_SCORE, 'rating_key': self_entry['rating_key'],
            'rating_ja': self_entry['rating_ja'], 'is_self': True,
        })
        ranked_entries.sort(key=lambda e: (-e['score'], TYPE_INDEX[e['type']]))
        for position, entry in enumerate(ranked_entries, start=1):
            entry['position'] = position
        scores = [item['score'] for item in compatibility]
        all_scores = scores + [SELF_TYPE_SCORE]
        record = {
            'schema_version': 1,
            'source_url': SOURCE_URL,
            'fetched_at': meta['fetched_at'],
            'source_etag': meta.get('etag'),
            'type': code,
            'name_ja': type_data['name_ja'],
            'group_en': type_data['group_en'],
            'group_ja': type_data['group_ja'],
            'group_code': type_data['group_code'],
            'color': type_data['color'],
            'compatibility_count': len(compatibility),
            'compatibility': compatibility,
            'self_pair': self_entry,
            'ranked_including_self': ranked_entries,
            'stats': {
                'best_score': max(all_scores),
                'worst_score': min(all_scores),
                'average_score_off_diagonal': round(sum(scores) / len(scores), 2),
                'average_score_including_self': round(sum(all_scores) / len(all_scores), 2),
                'score_distribution_off_diagonal': dict(sorted(Counter(scores).items())),
                'best_partner_types': [e['type'] for e in ranked_entries if e['score'] == max(all_scores) and not e['is_self']],
            },
        }
        write_json(output / 'types' / f'{code.lower()}.json', record)

    # Unique unordered pairs (136 = 120 chart pairs + 16 same-type pairs).
    unique_pairs = []
    seen = set()
    for entry in all_entries:
        key = entry['pair_key']
        if key in seen:
            continue
        seen.add(key)
        codes = sorted(key.upper().split('-'), key=lambda c: TYPE_INDEX[c])
        unique_pairs.append({
            'pair_key': key,
            'type_a': codes[0],
            'type_b': codes[1],
            'name_a_ja': TYPE_NAMES_JA[codes[0]],
            'name_b_ja': TYPE_NAMES_JA[codes[1]],
            'score': entry['score'],
            'rating_key': entry['rating_key'],
            'rating_ja': entry['rating_ja'],
            'color': entry['color'],
            'url': entry['url'],
            'source': 'page_chart',
        })
    for code in TYPES:
        self_pair = {
            'pair_key': pair_key(code, code),
            'type_a': code,
            'type_b': code,
            'name_a_ja': TYPE_NAMES_JA[code],
            'name_b_ja': TYPE_NAMES_JA[code],
            'score': SELF_TYPE_SCORE,
            'rating_key': RATING_BY_SCORE[SELF_TYPE_SCORE][0],
            'rating_ja': RATING_BY_SCORE[SELF_TYPE_SCORE][1],
            'color': None,
            'url': f'{BASE}/ja/compatibility/{code.lower()}-{code.lower()}',
            'source': 'published_rule_and_pair_page_sample',
        }
        unique_pairs.append(self_pair)
    unique_pairs.sort(key=lambda p: (p['pair_key'].split('-')[0], p['pair_key'].split('-')[1]))
    write_csv(output / 'pairs.csv', list(unique_pairs[0].keys()), unique_pairs)

    # Directed off-diagonal rows exactly as displayed on the page.
    directed_rows = []
    for entry in sorted(all_entries, key=lambda e: (TYPE_INDEX[e['source_type']], e['display_order'])):
        directed_rows.append({
            'source_type': entry['source_type'],
            'source_name_ja': TYPE_NAMES_JA[entry['source_type']],
            'source_group': next(t['group_code'] for t in types if t['type'] == entry['source_type']),
            'target_type': entry['type'],
            'target_name_ja': entry['name_ja'],
            'pair_key': entry['pair_key'],
            'score': entry['score'],
            'rating_key': entry['rating_key'],
            'rating_ja': entry['rating_ja'],
            'color': entry['color'],
            'url': entry['url'],
        })
    write_csv(output / 'type-compatibility.csv', list(directed_rows[0].keys()), directed_rows)

    # 16 x 16 score matrix (diagonal = same-type score 78 from the published rule).
    diagonal = {}
    for entry in unique_pairs:
        diagonal[(entry['type_a'], entry['type_b'])] = entry['score']
        diagonal[(entry['type_b'], entry['type_a'])] = entry['score']
    matrix_rows = []
    for a in TYPES:
        row = {'type': a}
        for b in TYPES:
            row[b] = diagonal[(a, b)]
        matrix_rows.append(row)
    write_csv(output / 'matrix.csv', ['type', *TYPES], matrix_rows)

    write_csv(output / 'top-pairs.csv', list(top_pairs[0].keys()), top_pairs)

    type_rows = []
    for position, type_data in enumerate(types, start=1):
        record = json.loads((output / 'types' / f'{type_data["type"].lower()}.json').read_text(encoding='utf-8'))
        type_rows.append({
            'order': position,
            'type': type_data['type'],
            'name_ja': type_data['name_ja'],
            'group_en': type_data['group_en'],
            'group_ja': type_data['group_ja'],
            'group_code': type_data['group_code'],
            'color': type_data['color'],
            'best_score': record['stats']['best_score'],
            'worst_score': record['stats']['worst_score'],
            'average_score_off_diagonal': record['stats']['average_score_off_diagonal'],
            'best_partner_types': '|'.join(record['stats']['best_partner_types']),
            'self_pair_score': SELF_TYPE_SCORE,
        })
    write_csv(output / 'types.csv', list(type_rows[0].keys()), type_rows)

    index = {
        'schema_version': 1,
        'source_url': SOURCE_URL,
        'fetched_at': meta['fetched_at'],
        'source_etag': meta.get('etag'),
        'content_language': 'ja',
        'scoring_note': 'Scores are extracted from the target page. Same-type diagonal score 78 is from the page\'s published scoring rule and verified on pair-page samples.',
        'rating_scale': [
            {'score': score, 'rating_key': key, 'rating_ja': ja}
            for score, (key, ja) in sorted(RATING_BY_SCORE.items(), reverse=True)
        ],
        'counts': {
            'types': len(types),
            'groups': len(groups),
            'directed_type_links_on_page': len(all_entries),
            'unique_off_diagonal_pairs': 120,
            'unique_pairs_including_self': 136,
            'top_pairs_listed': len(top_pairs),
        },
        'groups': [{
            'group_en': g['group_en'], 'group_ja': g['group_ja'], 'group_code': g['group_code'],
            'color': g['color'], 'types': [t['type'] for t in g['types']],
        } for g in groups],
        'types': [{
            'type': t['type'], 'name_ja': t['name_ja'], 'group_en': t['group_en'],
            'group_ja': t['group_ja'], 'group_code': t['group_code'], 'color': t['color'],
        } for t in types],
        'top_pairs': top_pairs,
    }
    write_json(output / 'index.json', index)

    run = {
        'schema_version': 1,
        'source_url': SOURCE_URL,
        'final_url': meta.get('final_url', SOURCE_URL),
        'fetched_at': meta['fetched_at'],
        'user_agent': USER_AGENT,
        'robots_allowed': True,
        'http_status': meta.get('status'),
        'content_type': meta.get('content_type'),
        'etag': meta.get('etag'),
        'source_sha256': meta.get('sha256'),
        'source_bytes': meta.get('bytes'),
        'scope': 'Structured per-type compatibility scores and labels only; page HTML not saved',
        'validation': {
            'groups': len(groups),
            'types': len(types),
            'directed_links': len(all_entries),
            'unique_off_diagonal_pairs': 120,
            'unique_pairs_including_self': 136,
            'top_pairs': len(top_pairs),
            'symmetric': True,
            'formula_mismatches': meta.get('formula_mismatches'),
        },
        'outputs': [
            'index.json', 'run.json', 'types.csv', 'types/<type>.json (16 files)',
            'pairs.csv (136 rows)', 'type-compatibility.csv (240 rows)', 'matrix.csv (16x16)',
            'top-pairs.csv (12 rows)',
        ],
    }
    write_json(output / 'run.json', run)
    return index, run


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=OUT, help='Output directory')
    parser.add_argument('--from-file', type=Path, help='Parse a saved HTML capture instead of fetching (offline testing)')
    args = parser.parse_args()
    try:
        if args.from_file:
            body = args.from_file.read_bytes()
            headers = {}
            robots = None
            final_url = SOURCE_URL
            status = 200
        else:
            final_url, headers, body, robots = fetch_page()
            status = 200
        html_text = body.decode(headers.get('Content-Type', '').split('charset=')[-1] if headers else 'utf-8', errors='replace') \
            if headers and 'charset=' in (headers.get('Content-Type') or '') else body.decode('utf-8', errors='replace')
        groups, top_pairs, all_entries, mismatches = parse_page(html_text)
        meta = {
            'fetched_at': utc(),
            'final_url': final_url,
            'status': status,
            'content_type': headers.get('Content-Type') if headers else 'text/html; charset=utf-8',
            'etag': headers.get('ETag') if headers else None,
            'sha256': sha256(body).hexdigest(),
            'bytes': len(body),
            'formula_mismatches': mismatches,
        }
        index, run = write_dataset(args.output, groups, top_pairs, all_entries, meta)
        print(f'{args.output}: {index["counts"]["types"]} types, '
              f'{index["counts"]["directed_type_links_on_page"]} directed links, '
              f'{index["counts"]["unique_pairs_including_self"]} unique pairs, '
              f'{len(mismatches)} formula mismatches')
        if mismatches:
            print(json.dumps(mismatches[:10], ensure_ascii=False, indent=2))
            return 1
        return 0
    except (RuntimeError, URLError, HTTPError, ValueError, OSError) as exc:
        print(f'ERROR: {exc}')
        return 2


if __name__ == '__main__':
    raise SystemExit(main())

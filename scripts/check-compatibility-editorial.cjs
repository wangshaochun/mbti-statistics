// Run from the repository root with Node 24; no Next build or generated pages.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const ts = require('typescript');

process.env.__NEXT_I18N_SUPPORT = 'true';
for (const extension of ['.ts', '.tsx']) {
  Module._extensions[extension] = (module, filename) => {
    const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    });
    module._compile(outputText, filename);
  };
}

const { createElement: h, Fragment } = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { RouterContext } = require('next/dist/shared/lib/router-context.shared-runtime');
const { HeadManagerContext } = require('next/dist/shared/lib/head-manager-context.shared-runtime');
const { I18nProvider } = require('../src/i18n/provider.tsx');
const { locales, localeMeta, localizedPath, stripLocalePrefix } = require('../src/i18n/config.ts');
const { getAllBlogIds } = require('../src/lib/blog.ts');
const { isBlogEnabled, isIndexableBlogPost, isIndexablePath, isMergedBlogPost } = require('../src/lib/indexing.ts');
const { getTypeData } = require('../src/data/localized.ts');
const { allTypes } = require('../src/data/types.ts');
const Header = require('../src/components/Header.tsx').default;
const Footer = require('../src/components/Footer.tsx').default;
const catalog = require('../src/pages/blog/index.tsx');
const Home = require('../src/pages/index.tsx');
const Types = require('../src/pages/types.tsx');
const TypePage = require('../src/pages/type/[type].tsx');
const article = require('../src/pages/blog/[id].tsx');
const hub = require('../src/pages/compatibility.tsx');
const pairPage = require('../src/pages/compatibility/[pair].tsx');
const { pairDefaultCopy } = require('../src/i18n/pairDefaults.ts');
const sitemap = require('../src/pages/api/sitemap.xml.ts').default;
const { redirects } = require('../vercel.json');
const site = 'https://mbti-aisho.com';

function render(page, props, locale, pathname, asPath = pathname) {
  let head;
  const router = { locale, locales, defaultLocale: 'ja', pathname, asPath, query: {}, isReady: true, isFallback: false, basePath: '', push() {} };
  const body = renderToStaticMarkup(h(RouterContext.Provider, { value: router },
    h(HeadManagerContext.Provider, { value: { mountedInstances: new Set(), updateHead: (elements) => { head = elements; } } },
      h(I18nProvider, null, h(Fragment, null, h(Header, { availableLocales: props.availableLocales }), h(page, props), h(Footer))))));
  return { head: renderToStaticMarkup(h(Fragment, null, head)), body };
}

function collectSitemap(query) {
  let xml;
  sitemap({ method: 'GET', query }, {
    setHeader() {}, status(code) { assert.equal(code, 200); return this; }, send(body) { xml = body; },
  });
  return [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)].map(([, url, inner]) => [url,
    Object.fromEntries([...inner.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(([, lang, href]) => [lang, href])),
  ]);
}

function links(html) {
  return new Set([...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(([, href]) => href));
}

function assertCrawlSafe(body, locale, url) {
  for (const link of links(body)) {
    const linkPath = link.split(/[?#]/, 1)[0];
    if (!linkPath.startsWith('/') || linkPath.startsWith('//')) continue;
    const unlocalized = stripLocalePrefix(linkPath);
    const targetLocale = locales.find((candidate) => localizedPath(unlocalized, candidate) === linkPath) ?? locale;
    assert.ok(isIndexablePath(unlocalized, targetLocale), `${url} links to noindex ${link}`);
  }
}

async function main() {
  const submitted = new Map();
  const expectedCounts = { ja: 349, en: 301, ko: 287, es: 287, zh: 42, ru: 287 };
  const englishPrompts = {
    'infp-enfp': 'Is this an idea or a request?',
    'infj-enfp': 'What kind of space would help?',
    'entp-infj': 'Would a counterpoint help here?',
    'infp-enfj': 'Would a reminder be welcome?',
    'enfp-entp': 'Is this a variation or a replacement?',
    'enfj-entj': 'Who decides this part?',
    'infp-entj': 'What did you actually notice?',
    'enfp-intj': 'What would be hard to change later?',
    'intp-entj': 'What would change our decision?',
    'estp-isfj': 'Can I offer this on my own?',
    'infp-intj': 'Whose day gets easier?',
    'istp-esfj': 'Which effort did you notice?',
    'infp-intp': 'What would that look like next time?',
    'enfp-isfp': 'What would you point out to me?',
    'enfp-isfj': 'What would we miss if this stopped?',
  };
  const jaLocalizedPairs = [
    'enfp-isfp', 'enfp-entp', 'infp-infj', 'intp-isfp',
    'infp-istp', 'entp-infj', 'enfp-isfj', 'enfp-esfp', 'esfp-istp',
    'infp-isfp', 'infp-entj', 'istj-esfp', 'istp-esfj',
  ];
  const enLocalizedPairs = [
    'entp-infj', 'enfp-entp', 'infp-entj', 'enfj-entj', 'istp-esfj', 'infp-intp', 'enfp-isfp', 'enfp-isfj',
  ];
  const localizedPairsByLocale = { ja: jaLocalizedPairs, en: enLocalizedPairs };
  const localizedPairs = new Set([...jaLocalizedPairs, ...enLocalizedPairs]);
  const genericPairs = [
    'istj-infp', 'intj-intp', 'infj-enfj', 'enfj-intp', 'intj-istp', 'enfp-istp', 'entp-isfp', 'entp-infp',
    'infj-intj', 'intj-entj', 'estj-isfp',
  ];
  const sharedPairs = ['infp-enfp', 'infp-intj', 'infj-enfp', 'intj-entp', 'istj-esfj', 'intp-entj', 'enfp-intj', 'isfp-esfj', 'estp-isfj', 'infp-enfj'];
  const pairs = [...sharedPairs, ...localizedPairs];
  const aliases = pairs.map((slug) => slug.split('-').reverse().join('-'));
  const indexedPairs = { ja: [...sharedPairs, ...jaLocalizedPairs], en: Object.keys(englishPrompts) };
  const hasAuthoredPair = (slug, locale) => sharedPairs.includes(slug) || (localizedPairsByLocale[locale]?.includes(slug) ?? false);
  const pilotPrompts = {
    'enfp-intj': '続け方を見直す条件',
    'infj-enfp': '伝える前に聞く？',
    'intj-entp': '今は案を出す時間？',
    'intp-entj': 'どこまで分かれば決める？',
    'enfp-isfp': '残したい結果は？',
    'infp-enfj': 'まず二人で決める？',
    'istj-esfj': '決めておくこと',
    'isfp-esfj': '声をかける前に',
    'estp-isfj': 'どれくらい急？',
    'enfp-entp': '何を残したい？',
    'infp-infj': '言い直されたら',
    'intp-isfp': 'どの場面でそう感じた？',
    'infp-istp': '預けたいのはどこまで？',
    'entp-infj': '誰の選択を話している？',
    'enfp-isfj': '始める前に誰が動く？',
    'enfp-esfp': '一人になりたくない事情はある？',
    'esfp-istp': '途中で止める合図は？',
    'infp-isfp': '変わると寂しいのはどこ？',
    'infp-entj': '減らしたくないものは？',
    'istj-esfp': '動かすと誰が待つ？',
    'istp-esfj': '何を試して確かめた？',
  };
  for (const locale of locales) {
    const entries = collectSitemap({ language: locale });
    assert.equal(entries.length, expectedCounts[locale], locale);
    for (const [url, alternates] of entries) {
      const pathname = new URL(url).pathname;
      assert.equal(pathname, localizedPath(stripLocalePrefix(pathname), locale));
      assert.equal(alternates[localeMeta[locale].htmlLang], url);
      assert.ok(!submitted.has(url), url);
      submitted.set(url, alternates);
    }
  }
  assert.deepEqual(new Map(collectSitemap({})), submitted);
  for (const alternates of submitted.values()) {
    for (const target of Object.values(alternates)) assert.deepEqual(submitted.get(target), alternates);
  }

  const sources = new Set(redirects.map(({ source }) => source));
  assert.equal(sources.size, redirects.length);
  for (const { source, destination, statusCode } of redirects) {
    assert.equal(statusCode, 301);
    assert.ok(!submitted.has(site + source) && submitted.has(site + destination) && !sources.has(destination), source);
  }

  const { paths } = await article.getStaticPaths({});
  const generatedPaths = new Set(paths.map(({ params, locale }) => localizedPath(`/blog/${params.id}`, locale)));
  assert.ok([...sources].every((source) => !generatedPaths.has(source)), 'merged source is still generated');
  assert.equal(generatedPaths.size, 1258, 'unexpected generated blog count');
  assert.ok([...generatedPaths].every((path) => !path.startsWith('/zh/blog/')), 'Chinese blog must not be generated');
  const pairPath = (slug) => `/compatibility/${slug}`;
  const pairUrls = [...submitted.keys()].filter((url) => url.startsWith(site + '/compatibility/') || /\/[a-z]{2}\/compatibility\//.test(url));
  assert.deepEqual(new Set(pairUrls), new Set(locales.flatMap((locale) =>
    (indexedPairs[locale] ?? []).map((slug) => site + localizedPath(pairPath(slug), locale)))));
  assert.deepEqual(new Set(collectSitemap({ section: 'compatibility' }).map(([url]) => url)), new Set([
    ...locales.map((locale) => site + localizedPath('/compatibility', locale)), ...pairUrls,
  ]));
  const pairPaths = await pairPage.getStaticPaths();
  assert.equal(pairPaths.fallback, 'blocking');
  const localizedRouteCount = jaLocalizedPairs.length + enLocalizedPairs.length;
  assert.equal(pairPaths.paths.length, (240 - sharedPairs.length) * locales.length - localizedRouteCount);
  for (const locale of locales) {
    const pathsForLocale = new Set(pairPaths.paths.filter((entry) => entry.locale === locale).map(({ params }) => params.pair));
    const localizedCount = localizedPairsByLocale[locale]?.length ?? 0;
    assert.equal(pathsForLocale.size, 240 - sharedPairs.length - localizedCount, locale);
    for (const [index, slug] of pairs.entries()) {
      const reverse = aliases[index];
      assert.ok(pathsForLocale.has(slug), `${locale} ${slug}`);
      assert.equal(pathsForLocale.has(reverse), !hasAuthoredPair(slug, locale), `${locale} ${reverse}`);
    }
  }

  function assertPairRender(props, slug, locale, indexable) {
    const path = pairPath(slug);
    const url = site + localizedPath(path, locale);
    assert.equal(isIndexablePath(path, locale), indexable, url);
    const { body, head } = render(pairPage.default, props, locale, '/compatibility/[pair]', path);
    assert.ok(head.includes(`<link rel="canonical" href="${url}"`), url);
    assert.equal(head.includes('content="noindex,follow"'), !indexable, url);
    const alternates = Object.fromEntries([...head.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)]
      .map(([, lang, href]) => [lang, href]));
    const jaUrl = site + pairPath(slug);
    const expectedAlternates = {};
    if (indexable && indexedPairs.ja.includes(slug)) Object.assign(expectedAlternates, { ja: jaUrl, 'x-default': jaUrl });
    if (indexable && indexedPairs.en.includes(slug)) expectedAlternates.en = site + localizedPath(path, 'en');
    assert.deepEqual(alternates, expectedAlternates, url);
    assert.deepEqual(alternates, submitted.get(url) ?? {}, url);
    assertCrawlSafe(body, locale, url);
    const hasEnglishGuide = locale === 'en' && Object.hasOwn(englishPrompts, slug);
    const hasExtendedGuide = (locale === 'ja' && jaLocalizedPairs.includes(slug)) || hasEnglishGuide;
    for (const id of ['repair-guide', 'pair-faq']) {
      assert.equal(body.includes(`id="${id}"`), hasExtendedGuide, url);
      assert.equal(body.includes(`href="#${id}"`), hasExtendedGuide, url);
    }
    if (hasExtendedGuide) {
      const { repairGuide, faq } = props.compatibility;
      assert.equal(repairGuide.steps.length, 3, url);
      assert.equal(faq.items.length, 3, url);
      for (const text of [repairGuide.heading, repairGuide.intro, ...repairGuide.steps.flatMap(({ title, text }) => [title, text]), faq.heading, ...faq.items.flatMap(({ question, answer }) => [question, answer])]) {
        const escaped = renderToStaticMarkup(h('span', null, text)).slice(6, -7);
        assert.ok(text.trim() && body.includes(escaped), url);
      }
      for (const key of ['loveCompatibility', 'friendshipCompatibility', 'workCompatibility']) {
        assert.equal(props.compatibility[key].advice.length, 2, `${url} ${key}`);
      }
    }
    if (Object.hasOwn(englishPrompts, slug)) {
      assert.equal(body.includes(englishPrompts[slug]), hasEnglishGuide, url);
      if (hasEnglishGuide) {
        const { title } = props.compatibility;
        assert.ok(title && head.includes(`<title>${title} | `), url);
        assert.equal(body.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1], title, url);
        assert.ok(props.summary && body.includes(props.summary) && head.includes(props.summary), url);
        assert.ok(body.includes('Fictional dialogue:') && !/\d+%/.test(body), url);
      }
    }
    const hasJapaneseGuide = locale === 'ja' && Object.hasOwn(pilotPrompts, slug);
    assert.equal(body.includes('id="conversation-prompts"'), hasJapaneseGuide || hasEnglishGuide, url);
    if (Object.hasOwn(pilotPrompts, slug)) {
      const hasPilotGuide = hasJapaneseGuide;
      assert.equal(body.includes(pilotPrompts[slug]), hasPilotGuide, url);
      if (hasPilotGuide) {
        const { title } = props.compatibility;
        assert.ok(title && head.includes(`<title>${title} | `), url);
        assert.ok(body.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1] === title, url);
        assert.ok(props.summary && body.includes(props.summary) && head.includes(props.summary), url);
        assert.ok(body.includes('架空の会話') && !/完璧に補完|\d+%/.test(body), url);
        const pageLinks = links(body);
        for (const type of slug.split('-')) assert.ok(pageLinks.has(`/type/${type}`), url);
      } else if (!hasEnglishGuide) {
        assert.equal(props.summary, null, url);
        assert.equal(props.compatibility.title, undefined, url);
      }
    }
  }
  let renderedCount = 0;
  for (const locale of locales) {
    for (const [index, slug] of pairs.entries()) {
      const { props } = await pairPage.getStaticProps({ params: { pair: slug }, locale });
      assertPairRender(props, slug, locale, indexedPairs[locale]?.includes(slug) ?? false);
      const alias = aliases[index];
      const authored = hasAuthoredPair(slug, locale);
      assert.equal(props.canonicalPair, authored ? slug : null, `${locale} ${slug}`);
      if (authored) {
        assert.deepEqual(await pairPage.getStaticProps({ params: { pair: alias }, locale }), {
          redirect: { destination: localizedPath(pairPath(slug), locale), statusCode: 301 },
        });
        assert.equal(isIndexablePath(pairPath(alias), locale), false);
      } else {
        const { props: aliasProps } = await pairPage.getStaticProps({ params: { pair: alias }, locale });
        assert.equal(aliasProps.canonicalPair, null, `${locale} ${alias}`);
        assertPairRender(aliasProps, alias, locale, false);
      }
    }
    for (const pair of genericPairs) {
      for (const slug of [pair, pair.split('-').reverse().join('-')]) {
        const { props } = await pairPage.getStaticProps({ params: { pair: slug }, locale });
        assert.equal(props.canonicalPair, null, `${locale} ${slug}`);
        assert.equal(props.summary, null, `${locale} ${slug}`);
        assertPairRender(props, slug, locale, false);
      }
    }
    for (const slug of ['infp-infp', 'enfp-inpf', 'infp-enfp-extra']) {
      assert.deepEqual(await pairPage.getStaticProps({ params: { pair: slug }, locale }), { notFound: true });
    }
    const catalogResult = await catalog.getStaticProps({ locale });
    if (isBlogEnabled(locale)) {
      const { body: catalogHtml } = render(catalog.default, catalogResult.props, locale, '/blog');
      const catalogLinks = new Set([...links(catalogHtml)].filter((target) => target.startsWith(localizedPath('/blog/', locale))));
      assert.deepEqual(catalogLinks, new Set(getAllBlogIds(locale).filter((id) => isIndexableBlogPost(id, locale))
        .map((id) => localizedPath(`/blog/${id}`, locale))));
    } else {
      assert.deepEqual(catalogResult, { notFound: true }, locale);
      assert.ok(![...submitted.keys()].some((url) => url === `${site}/${locale}/blog` || url.startsWith(`${site}/${locale}/blog/`)), locale);
    }
    const { props: hubProps } = await hub.getStaticProps({ locale });
    const hubHtml = render(hub.default, hubProps, locale, '/compatibility').body;
    assert.ok(hubHtml.includes('id="compare-types"'), locale);
    const hubPairLinks = [...links(hubHtml)].filter((link) => stripLocalePrefix(link).startsWith('/compatibility/'));
    assert.deepEqual(new Set(hubPairLinks.map((link) => link.split('#')[0])), new Set(
      (indexedPairs[locale] ?? []).map((slug) => localizedPath(pairPath(slug), locale))));
    if (locale === 'en') {
      assert.ok(links(hubHtml).has('/en/blog/817'), locale);
      assert.ok(!/ideal (match|partner)|best matches/i.test(hubHtml), 'English hub must not promise a match');
      for (const slug of indexedPairs.en) {
        const { props } = await pairPage.getStaticProps({ params: { pair: slug }, locale });
        assert.equal(hubProps.popularPairs.find((pair) => pair.slug === slug)?.summary, props.summary, slug);
      }
    }
    if (!indexedPairs[locale]?.includes('infp-enfp')) {
      const genericHub = render(hub.default, { popularPairs: [] }, locale, '/compatibility').body;
      assert.ok(genericHub.includes('data-pair-result'), locale);
      const genericAdvice = renderToStaticMarkup(h('li', null, pairDefaultCopy[locale].love.advice[0]));
      assert.ok(genericHub.includes(genericAdvice), locale);
    }
    assertCrawlSafe(hubHtml, locale, site + localizedPath('/compatibility', locale));
    if (locale === 'ja') {
      for (const slug of Object.keys(pilotPrompts)) {
        const { props } = await pairPage.getStaticProps({ params: { pair: slug }, locale });
        assert.equal(hubProps.popularPairs.find((pair) => pair.slug === slug)?.summary, props.summary, slug);
      }
    }
    const surfaces = [
      { page: Home.default, props: (await Home.getStaticProps({ locale })).props, pathname: '/', asPath: '/' },
      { page: Types.default, props: (await Types.getStaticProps({ locale })).props, pathname: '/types', asPath: '/types' },
    ];
    for (const type of allTypes) {
      surfaces.push({
        page: TypePage.default,
        props: (await TypePage.getStaticProps({ params: { type }, locale })).props,
        pathname: '/type/[type]',
        asPath: `/type/${type}`,
      });
    }
    for (const surface of surfaces) {
      const rendered = render(surface.page, surface.props, locale, surface.pathname, surface.asPath);
      const surfaceUrl = site + localizedPath(surface.asPath, locale);
      assert.equal((rendered.body.match(/<h1\b/g) ?? []).length, 1, surfaceUrl);
      assertCrawlSafe(rendered.body, locale, surfaceUrl);
    }

    for (const id of ['8', '12', '13', '699', '817']) {
      const path = `/blog/${id}`;
      const url = site + localizedPath(path, locale);
      const articleResult = await article.getStaticProps({ params: { id }, locale });
      if (!isBlogEnabled(locale) || isMergedBlogPost(id, locale)) {
        assert.deepEqual(articleResult, { notFound: true }, url);
        continue;
      }
      const { props } = articleResult;
      assert.ok(props, url);
      const { body, head } = render(article.default, props, locale, '/blog/[id]', path);
      renderedCount++;
      assert.equal((body.match(/<h1\b/g) ?? []).length, 1, url);
      assert.ok(!/\*\*|>\s*#{2,6}\s/.test(body), url);
      assert.ok(head.includes(`<link rel="canonical" href="${url}"`), url);
      assert.equal((head.match(/"@type":"BlogPosting"/g) ?? []).length, 1, url);
      assert.ok(head.includes('<meta name="description"') && head.includes('<title>'), url);
      assert.ok(!head.includes('content="noindex,follow"'), url);
      assert.equal(isIndexablePath(path, locale), submitted.has(url), url);
      const htmlAlternates = Object.fromEntries([...head.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)]
        .map(([, lang, href]) => [lang, href]));
      assert.deepEqual(htmlAlternates, submitted.get(url) ?? {}, url);
      assert.ok(![...links(body)].some((link) => sources.has(link)), url);
      assert.ok(!props.relatedPosts.some((post) => isMergedBlogPost(post.id, locale)), url);
      if (submitted.has(url)) assertCrawlSafe(body, locale, url);
      if (id === '8') {
        assert.ok(!props.availableLocales.includes('en'), url);
        if (!['ja', 'en'].includes(locale)) {
          assert.ok(!body.includes('mbti-matching-chart.png'), url);
          assert.ok(links(body).has(localizedPath('/blog/817', locale)), url);
        }
      }
      if (locale !== 'ja' && ['12', '817'].includes(id)) {
        const published = id === '12' ? '2025-12-12' : '2026-12-17';
        assert.equal(props.post.publishDate, published, url);
        assert.equal(props.post.updatedDate, locale === 'en' && id === '817' ? '2026-12-24' : '2026-12-19', url);
        if (locale === 'en' || id === '12') {
          assert.ok(body.includes('Myers &amp; Briggs Foundation'), url);
        }
        if (locale === 'en') {
          assert.ok(links(body).has(localizedPath(id === '12' ? '/blog/817' : '/blog/12', locale)), url);
        }
        assert.ok(links(body).has(localizedPath(id === '12' ? '/compatibility' : '/compatibility#compare-types', locale)), url);
      }
      if (id === '13') {
        assert.equal(props.post.publishDate, '2025-12-12', url);
        assert.equal(props.post.updatedDate, '2026-12-19', url);
        assert.ok(props.post.content.includes('/statistics#distribution-chart'), url);
        assert.ok(body.includes('https://aapor.org/standards-and-ethics/transparency-initiative/'), url);
      }
      if (id === '699') {
        assert.equal(props.post.publishDate, '2025-12-30', url);
        assert.equal(props.post.updatedDate, '2026-12-19', url);
        assert.equal(props.post.image, undefined, url);
        assert.ok(props.post.content.includes('/blog/13'), url);
      }
      if (locale === 'ja' && id === '817') {
        for (const slug of Object.keys(pilotPrompts)) assert.ok(links(body).has(pairPath(slug)), slug);
        assert.ok(links(body).has('/compatibility#compare-types'), url);
      }
      if (locale !== 'ja' && id === '817') {
        if (locale === 'en') {
          for (const slug of indexedPairs.en) assert.ok(links(body).has(localizedPath(pairPath(slug), locale)), slug);
        }
        const rows = [...props.post.content.matchAll(/^\| \[([A-Z]{4})\]\(\/type\/([a-z]{4})\) \| (.*?) \| (.*?) \|$/gm)];
        const localTypes = getTypeData(locale);
        assert.equal(rows.length, 16, url);
        assert.equal(new Set(rows.map(([, type]) => type)).size, 16, url);
        for (const [, type, slug, excellent, challenging] of rows) {
          assert.equal(slug, type.toLowerCase());
          assert.ok(links(body).has(localizedPath(`/type/${slug}`, locale)), url);
          assert.deepEqual(excellent.match(/[A-Z]{4}/g), localTypes[type].compatibility.excellent, url);
          assert.deepEqual(challenging.match(/[A-Z]{4}/g), localTypes[type].compatibility.challenging, url);
        }
        assert.ok((body.match(/<table\b/g) ?? []).length >= 4, url);
      }
    }
  }
  console.log(`${renderedCount} article renders, catalog and sitemap policies for six locales, ${redirects.length} blog redirects, and compatibility index/redirect checks: passed.`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });

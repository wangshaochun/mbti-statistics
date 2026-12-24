// Run with Node 24: node scripts/check-pair-journey.cjs (no Next build or generated pages).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const ts = require('typescript');

// Next normally inlines this flag when compiling Link for the configured locales.
process.env.__NEXT_I18N_SUPPORT = 'true';

for (const extension of ['.ts', '.tsx']) {
  Module._extensions[extension] = (module, filename) => {
    const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    });
    module._compile(outputText, filename);
  };
}

const { createElement: h } = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { RouterContext } = require('next/dist/shared/lib/router-context.shared-runtime');
const { I18nProvider } = require('../src/i18n/provider.tsx');
const { locales, localizedPath } = require('../src/i18n/config.ts');
const { editorialPairSlugs, sharedAuthoredPairSlugs } = require('../src/lib/compatibilitySeo.ts');
const hub = require('../src/pages/compatibility.tsx');
const pairPage = require('../src/pages/compatibility/[pair].tsx');
const profile = require('../src/pages/type/[type].tsx');
const sitemap = require('../src/pages/api/sitemap.xml.ts').default;

function render(page, props, locale, pathname, asPath = pathname) {
  return renderToStaticMarkup(h(RouterContext.Provider, {
    value: { locale, locales, defaultLocale: 'ja', pathname, asPath, query: {}, isReady: true, isFallback: false, basePath: '' },
  }, h(I18nProvider, null, h(page, props))));
}

async function main() {
  const routes = await pairPage.getStaticPaths();
  let xml;
  sitemap({ method: 'GET', query: { section: 'compatibility' } }, {
    setHeader() {},
    status(code) { assert.equal(code, 200); return this; },
    send(body) { xml = body; },
  });
  const submitted = new Set(Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]));
  const japanesePairCount = 23;
  const englishPairs = [
    'infp-enfp', 'infj-enfp', 'infp-enfj', 'entp-infj', 'enfp-entp', 'enfj-entj', 'infp-entj',
    'enfp-intj', 'intp-entj', 'estp-isfj', 'infp-intj', 'istp-esfj', 'infp-intp', 'enfp-isfp', 'enfp-isfj',
  ];
  assert.equal(submitted.size, locales.length + japanesePairCount + englishPairs.length);

  for (const locale of locales) {
    const { props: hubProps } = await hub.getStaticProps({ locale });
    const hubHtml = render(hub.default, hubProps, locale, '/compatibility');
    const expectedCardCount = locale === 'ja' ? japanesePairCount : sharedAuthoredPairSlugs.length + (locale === 'en' ? 8 : 0);
    assert.equal(hubProps.popularPairs.length, expectedCardCount, locale);
    assert.equal((hubHtml.match(/<option\b/g) ?? []).length, 32);
    assert.ok(hubHtml.includes('id="compare-types"'));
    const summaries = new Set();
    const guideSlugs = locale === 'ja' ? hubProps.popularPairs.map(({ slug }) => slug)
      : locale === 'en' ? [...new Set([...editorialPairSlugs, ...englishPairs])] : editorialPairSlugs;
    for (const slug of guideSlugs) {
      const codes = slug.split('-');
      const reverse = [...codes].reverse().join('-');
      const canonicalPath = localizedPath(`/compatibility/${slug}`, locale);
      const indexable = locale === 'ja' || (locale === 'en' && englishPairs.includes(slug));
      assert.equal(submitted.has(`https://mbti-aisho.com${canonicalPath}`), indexable);
      assert.ok(!submitted.has(`https://mbti-aisho.com${localizedPath(`/compatibility/${reverse}`, locale)}`));
      assert.equal(hubHtml.includes(`href="${canonicalPath}"`), indexable, `${locale} ${canonicalPath}`);
      assert.ok(routes.paths.some((entry) => entry.locale === locale && entry.params.pair === slug));
      const { props } = await pairPage.getStaticProps({ params: { pair: slug }, locale });
      const { redirect } = await pairPage.getStaticProps({ params: { pair: reverse }, locale });
      assert.equal(props.canonicalPair, slug);
      assert.deepEqual(redirect, { destination: canonicalPath, statusCode: 301 });
      assert.ok(props.summary?.trim());
      summaries.add(props.summary);
      assert.ok(props.compatibility.realLifeExample.trim());
      for (const key of ['loveCompatibility', 'friendshipCompatibility', 'workCompatibility']) {
        for (const field of ['strengths', 'challenges', 'advice']) {
          assert.ok(props.compatibility[key][field][0]?.trim());
        }
      }
      const pairHtml = render(pairPage.default, props, locale, '/compatibility/[pair]', `/compatibility/${slug}`);
      for (const section of ['love', 'friendship', 'work', 'type-profiles']) {
        assert.ok(pairHtml.includes(`id="${section}"`));
        assert.ok(pairHtml.includes(`href="#${section}"`));
      }
      for (const type of codes) {
        assert.ok(pairHtml.includes(`href="${localizedPath(`/type/${type}`, locale)}"`));
        const { props: typeProps } = await profile.getStaticProps({ params: { type }, locale });
        const profileHtml = render(profile.default, typeProps, locale, '/type/[type]', `/type/${type}`);
        assert.equal(profileHtml.includes(`href="${canonicalPath}"`), indexable);
      }
    }
    assert.equal(summaries.size, guideSlugs.length);
    const { props: fallback } = await pairPage.getStaticProps({ params: { pair: 'istj-infp' }, locale });
    assert.equal(fallback.canonicalPair, null);
    assert.equal(fallback.summary, null);
  }
  console.log('Pair journey: six locales, editorial guides, profile links, redirects, generic fallback and sitemap passed.');
}

main().catch((error) => { console.error(error); process.exitCode = 1; });

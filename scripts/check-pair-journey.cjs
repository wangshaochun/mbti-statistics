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
const { authoredPairSlugs, editorialPairSlugs } = require('../src/lib/compatibilitySeo.ts');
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
  assert.equal(submitted.size, locales.length * (authoredPairSlugs.length + 1));

  for (const locale of locales) {
    const { props: hubProps } = await hub.getStaticProps({ locale });
    const hubHtml = render(hub.default, hubProps, locale, '/compatibility');
    assert.equal(hubProps.popularPairs.length, authoredPairSlugs.length);
    assert.equal((hubHtml.match(/<option\b/g) ?? []).length, 32);
    assert.ok(hubHtml.includes('id="compare-types"'));
    const summaries = new Set();
    for (const slug of editorialPairSlugs) {
      const codes = slug.split('-');
      const reverse = [...codes].reverse().join('-');
      const canonicalPath = localizedPath(`/compatibility/${slug}`, locale);
      assert.ok(submitted.has(`https://mbti-aisho.com${canonicalPath}`));
      assert.ok(!submitted.has(`https://mbti-aisho.com${localizedPath(`/compatibility/${reverse}`, locale)}`));
      assert.ok(hubHtml.includes(`href="${canonicalPath}"`), `${locale} ${canonicalPath}: ${hubHtml.match(/href="[^"]*infp-[^"]*"/g)?.join(', ')}`);
      assert.ok(routes.paths.some((entry) => entry.locale === locale && entry.params.pair === slug));
      const { props } = await pairPage.getStaticProps({ params: { pair: slug }, locale });
      const { props: reversed } = await pairPage.getStaticProps({ params: { pair: reverse }, locale });
      assert.equal(props.canonicalPair, slug);
      assert.deepEqual(reversed, props);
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
        assert.ok(profileHtml.includes(`href="${canonicalPath}"`));
      }
    }
    assert.equal(summaries.size, editorialPairSlugs.length);
    const { props: fallback } = await pairPage.getStaticProps({ params: { pair: 'istj-infp' }, locale });
    assert.equal(fallback.canonicalPair, null);
    assert.equal(fallback.summary, null);
  }
  console.log('Pair journey: six locales, both guides, profile links, reverse order, generic fallback and sitemap passed.');
}

main().catch((error) => { console.error(error); process.exitCode = 1; });

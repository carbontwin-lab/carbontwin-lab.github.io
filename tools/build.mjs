// Writes es/, fa/ and sitemap.xml from the English pages at the root, and the head of every page.
// Run after any change of a page or a text: node tools/build.mjs   (check only: node tools/build.mjs --check)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FA, ES, NAMES } from './texts.mjs';
import { PAGES } from './pages.mjs';
import { BENCHMARKS, DEFAULTS, PRICES, withDefault } from '../assets/cbam-data.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), SITE = 'https://carbonportrait.com/';
const LANGS = { en: ['EN', 'English', 'en_GB'], es: ['ES', 'Español', 'es_ES'], fa: ['فا', 'فارسی', 'fa_IR'] };
const TEXT = { es: ES, fa: FA }, check = process.argv.includes('--check');
const url = (lang, path) => SITE + (lang === 'en' ? '' : lang + '/') + path;
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const stale = [];
const save = (file, text) => {
  const full = join(ROOT, file);
  if (existsSync(full) && readFileSync(full, 'utf8') === text) return;
  if (check) return stale.push(file);
  mkdirSync(dirname(full), { recursive: true }); writeFileSync(full, text);
};
const alternates = path => [...Object.keys(LANGS).map(l => [l, url(l, path)]), ['x-default', url('en', path)]];

function data(lang, page) {
  const org = { '@type': 'Organization', '@id': SITE + '#organization', name: 'CarbonPortrait', url: SITE,
    logo: SITE + 'assets/logo-512.png', sameAs: ['https://www.linkedin.com/company/carbonportrait/', 'https://github.com/carbontwin-lab'],
    founder: { '@type': 'Person', name: 'Pouria Javaheri', sameAs: ['https://www.linkedin.com/in/pouriajavaheri', 'https://scholar.google.com/citations?user=QB3zin8AAAAJ'] } };
  const at = url(lang, page.path), t = page[lang];
  const graph = [org];
  if (!page.path) graph.push({ '@type': 'WebSite', '@id': SITE + '#website', name: 'CarbonPortrait', url: SITE, inLanguage: Object.keys(LANGS), publisher: { '@id': org['@id'] } });
  else graph.push(
    { '@type': 'Article', headline: t.card, description: t.description, inLanguage: lang, mainEntityOfPage: at, image: `${SITE}assets/og/${page.picture}-${lang}.jpg`,
      datePublished: page.updated, dateModified: page.updated, author: { '@id': org['@id'] }, publisher: { '@id': org['@id'] } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'CarbonPortrait', item: url(lang, '') }, { '@type': 'ListItem', position: 2, name: t.card, item: at }] });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function head(lang, page) {
  const t = page[lang], at = url(lang, page.path), picture = `${SITE}assets/og/${page.picture}-${lang}.jpg`;
  return ['<!--head-->', `<title>${esc(t.title)}</title>`, `<meta name="description" content="${esc(t.description)}">`, `<link rel="canonical" href="${at}">`,
    ...alternates(page.path).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`),
    `<meta property="og:site_name" content="CarbonPortrait">`, `<meta property="og:type" content="${page.type}">`, `<meta property="og:url" content="${at}">`,
    `<meta property="og:title" content="${esc(t.title)}">`, `<meta property="og:description" content="${esc(t.description)}">`,
    `<meta property="og:image" content="${picture}">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', `<meta property="og:image:alt" content="${esc(t.card)}">`,
    `<meta property="og:locale" content="${LANGS[lang][2]}">`, ...Object.keys(LANGS).filter(l => l !== lang).map(l => `<meta property="og:locale:alternate" content="${LANGS[l][2]}">`),
    '<meta name="twitter:card" content="summary_large_image">',
    `<script type="application/ld+json">${data(lang, page)}</script>`, '<!--/head-->'].join('\n');
}

const number = { en: 'en-GB', es: 'es', fa: 'fa' };
// Table of the calculator page: default values and their cost, from assets/cbam-data.js.
function defaultsTable(lang) {
  const name = new Intl.DisplayNames([lang], { type: 'region' }), n = v => v.toLocaleString(number[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const euro = v => v.toLocaleString(number[lang], { style: 'currency', currency: 'EUR' }), price = PRICES[3];
  return ['EG', 'DZ', 'RU', 'TT', 'SA', 'QA', 'NG', 'US', 'TR', 'UA', 'CN'].map(c =>
    `\n      <tr><th scope="row">${name.of(c)}</th>${['ammonia', 'urea'].map((p, i) => `<td>${n(DEFAULTS[c][i])}</td><td>${euro(withDefault(p, c, price).cost)}</td>`).join('')}</tr>`).join('') + '\n    ';
}
// Table of the free allocation guide. CBAM factor by year: Directive 2003/87/EC, Article 10a(1a), and the Commission proposal COM(2026) 616.
const LAW = { 2026: 97.5, 2027: 95, 2028: 90, 2029: 77.5, 2030: 51.5, 2031: 39, 2032: 26.5, 2033: 14, 2034: 0 };
const PROPOSAL = { 2026: 97.5, 2027: 95, 2028: 91.5, 2029: 81, 2030: 59, 2031: 48, 2032: 37.5, 2033: 27, 2034: 15 };
const EXAMPLE = { emissions: 1.8, price: 80 };   // invented plant: t CO2 per t of ammonia, EUR per allowance; also named in the page's text
function allocationTable(lang) {
  const share = v => (v / 100).toLocaleString(number[lang], { style: 'percent', maximumFractionDigits: 1 });
  const cost = v => ((EXAMPLE.emissions - BENCHMARKS.ammonia.own * v / 100) * EXAMPLE.price).toLocaleString(number[lang], { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  return Object.keys(LAW).map(y => `\n      <tr><th scope="row">${y}</th>${[LAW, PROPOSAL].map(s => `<td>${share(s[y])}</td><td>${cost(s[y])}</td>`).join('')}</tr>`).join('') + '\n    ';
}
const fill = (html, re, make, what) => { if (!re.test(html)) throw new Error('Missing in page: ' + what); return html.replace(re, make); };
const faDigits = s => s.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

for (const [file, page] of Object.entries(PAGES)) {
  const source = readFileSync(join(ROOT, file), 'utf8');
  for (const lang of Object.keys(LANGS)) {
    let h = fill(source, /<!--head-->[\s\S]*?<!--\/head-->/, () => head(lang, page), 'head');
    h = fill(h, /(<div class="lang"[^>]*>)[\s\S]*?<\/div>/, (_, open) => open + Object.entries(LANGS).map(([l, [short, name]]) =>
      `<a href="${url(l, page.path).slice(SITE.length - 1)}" hreflang="${l}" lang="${l}" title="${name}" data-lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${short}</a>`).join('') + '</div>', 'language links');
    h = h.replace(/<!--defaults-->[\s\S]*?<!--\/defaults-->/, () => '<!--defaults-->' + defaultsTable(lang) + '<!--/defaults-->');
    h = h.replace(/<!--allocation-->[\s\S]*?<!--\/allocation-->/, () => '<!--allocation-->' + allocationTable(lang) + '<!--/allocation-->');
    h = h.replace(/(<td data-n>)([\d.]+)</g, (_, open, v) => lang === 'en' ? open + v + '<' : open + Number(v).toLocaleString(number[lang], { useGrouping: false }) + '<');
    if (lang !== 'en') {
      const T = TEXT[lang];
      h = h.replace('<html lang="en" dir="ltr">', `<html lang="${lang}" dir="${lang === 'fa' ? 'rtl' : 'ltr'}">`);
      h = h.replace(/(<(\w+)[^>]*\sdata-i="(\w+)"[^>]*>)([^<]*)(<\/\2>)/g, (_, open, tag, key, old, close) => {
        if (!T[key]) throw new Error(`No ${lang} text for ${key} (${file})`);
        return open + esc(T[key]).replace(/&quot;/g, '"') + close;
      });
      h = h.replace(/<[^>]*\sdata-a="(\w+)"[^>]*>/g, (tag, key) => tag.replace(/aria-label="[^"]*"/, `aria-label="${esc(NAMES[key][lang])}"`));
      // Links between pages stay in the language; the language links and files under /assets/ are left alone.
      h = h.replace(/<a (?![^>]*data-lang)[^>]*>/g, a => a.replace(/href="\/(?!\/)/, `href="/${lang}/`));
      h = h.replace(/(<td><i[^>]*><\/i>)([\d.]+)%/g, (_, open, n) => open + (lang === 'es' ? n.replace('.', ',') + '\u00a0%' : faDigits(n).replace('.', '٫') + '٪'));
      if (lang === 'fa') h = h.replace(/(<th scope="row">)(\d{4})</g, (_, open, y) => open + faDigits(y) + '<');
    }
    const keys = (source.match(/\sdata-i="/g) || []).length, simple = (source.match(/<(\w+)[^>]*\sdata-i="\w+"[^>]*>[^<]*<\/\1>/g) || []).length;
    if (keys !== simple) throw new Error(`${file}: a data-i element holds other elements`);
    save(lang === 'en' ? file : `${lang}/${file}`, h);
  }
}

save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.values(PAGES).flatMap(p => Object.keys(LANGS).map(l => `  <url><loc>${url(l, p.path)}</loc><lastmod>${p.updated}</lastmod>${alternates(p.path).map(([a, u]) => `<xhtml:link rel="alternate" hreflang="${a}" href="${u}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`);
if (stale.length) { console.error('Out of date, run node tools/build.mjs: ' + stale.join(', ')); process.exit(1); }

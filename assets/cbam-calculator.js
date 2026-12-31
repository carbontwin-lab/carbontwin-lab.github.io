// The CBAM cost calculator. All words are in the page; this only fills in names of countries and numbers.
import { DEFAULTS, PRICES, withDefault, withOwn } from './cbam-data.js';
const $ = id => document.getElementById(id), lang = document.documentElement.lang;
const names = new Intl.DisplayNames([lang], { type: 'region' });
const euro = new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang, { style: 'currency', currency: 'EUR' });
const whole = new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const tonnes = new Intl.NumberFormat(lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const read = id => { const v = $(id).valueAsNumber; return Number.isFinite(v) && v >= 0 ? v : null; };

function countries() {
  const column = $('product').value === 'urea' ? 1 : 0, chosen = $('country').value || 'EG';
  const list = Object.keys(DEFAULTS).filter(c => DEFAULTS[c][column] !== null).map(c => [c, names.of(c)]).sort((a, b) => a[1].localeCompare(b[1], lang));
  $('country').replaceChildren(...list.map(([c, name]) => new Option(name, c)));
  $('country').value = list.some(([c]) => c === chosen) ? chosen : 'EG';
}
function fill(name, result, amount) {
  const put = (key, text) => { $(`${name}-${key}`).textContent = text; };
  put('cost', result ? euro.format(result.cost) : '–');
  put('total', result && amount !== null ? whole.format(result.cost * amount) : '–');
  for (const key of ['emissions', 'free', 'certificates']) put(key, result ? tonnes.format(result[key]) : '–');
}
function show() {
  const product = $('product').value, price = read('price'), amount = read('amount'), emissions = read('emissions'), ammonia = read('ammonia');
  $('ammonia-field').hidden = product !== 'urea';
  const ownReady = price !== null && emissions !== null && (product !== 'urea' || ammonia !== null);
  fill('default', price === null ? null : withDefault(product, $('country').value, price), amount);
  fill('own', ownReady ? withOwn(product, emissions, ammonia, price) : null, amount);
}
$('quarter').addEventListener('change', e => { if (PRICES[e.target.value]) $('price').value = PRICES[e.target.value]; else $('price').focus(); });
$('price').addEventListener('input', e => { const q = Object.keys(PRICES).find(k => PRICES[k] === e.target.valueAsNumber); $('quarter').value = q ?? 'other'; });
$('product').addEventListener('change', countries);
$('calculator').addEventListener('input', show); $('calculator').addEventListener('change', show);
$('calculator').addEventListener('submit', e => e.preventDefault());
countries(); show();

// Published CBAM figures of 2026 for anhydrous ammonia (CN 2814 10 00) and urea with over 45 % nitrogen (CN 3102 10 19).
// Used by the calculator page and by tools/build.mjs. Same figures as cbamReference.ts and cbamCost.ts in the app: change both.
export const FACTOR = 0.975;   // share of free allocation left in 2026, Directive 2003/87/EC, Article 10a(1a)
export const MARKUP = 0.01;    // on default values of fertilisers, Implementing Regulation (EU) 2025/2621
// EUR per certificate, by quarter of import in 2026: Implementing Regulation (EU) 2025/2548. Only published quarters.
export const PRICES = { 1: 75.36, 2: 75.28, 3: 82.32 };
// t CO2e per tonne: Implementing Regulation (EU) 2025/2620. `own` goes with verified values and leaves out the ammonia; `byDefault` includes it.
export const BENCHMARKS = { ammonia: { own: 1.522, byDefault: 1.522 }, urea: { own: 0.053, byDefault: 0.902 } };
// Default values before the mark-up, t CO2e per tonne, [ammonia, urea]: Implementing Regulation (EU) 2025/2621 as corrected by (EU) 2026/1740.
export const DEFAULTS = {
  AL: [null, 1.42],
  AM: [null, 1.51],
  AR: [2.36, 1.6],
  AU: [1.92, 1.37],
  AZ: [2.25, 1.53],
  BA: [null, 1.62],
  BD: [2.51, 1.7],
  BR: [3.21, 2.07],
  BY: [2.25, 1.48],
  CA: [1.98, 1.37],
  CI: [null, 1.61],
  CL: [null, 1.66],
  CM: [null, 1.68],
  CN: [4.36, 2.85],
  CO: [2.34, 1.58],
  CR: [null, 1.61],
  CS: [2.26, 1.46],
  CU: [null, 1.6],
  DO: [null, 1.65],
  DZ: [2.08, 1.41],
  EC: [null, 1.59],
  EG: [2.05, 1.39],
  ET: [null, 1.93],
  GB: [2.05, 1.26],
  GE: [2.19, 1.5],
  GH: [null, 3.68],
  GT: [null, 1.71],
  HN: [null, 4.64],
  ID: [2.28, 1.58],
  IL: [null, 1.36],
  IN: [3.28, 2.22],
  IQ: [2.12, 1.47],
  IR: [2.08, 1.45],
  JO: [null, 1.46],
  JP: [2.19, 1.52],
  KE: [null, 1.49],
  KG: [null, 1.57],
  KH: [null, 2.73],
  KP: [2.2, 1.45],
  KR: [null, 1.54],
  KW: [2.1, 1.46],
  KZ: [2.3, 1.58],
  LB: [null, 1.6],
  LK: [null, 1.72],
  LY: [2.17, 1.5],
  MA: [2.2, 1.5],
  MD: [null, 1.57],
  MG: [null, 1.44],
  MK: [null, 1.45],
  ML: [null, 1.61],
  MM: [2.2, 1.52],
  MN: [null, 1.39],
  MU: [null, 1.56],
  MX: [2.4, 1.63],
  MY: [2.22, 1.54],
  NG: [2.11, 1.46],
  NI: [null, 1.7],
  NP: [null, 1.72],
  NZ: [1.8, 1.25],
  PA: [null, 1.35],
  PE: [2.33, 1.58],
  PH: [2.33, 1.61],
  PK: [2.46, 1.65],
  PY: [null, 1.35],
  QA: [2.07, 1.37],
  RH: [2.18, 1.51],
  RU: [2.26, 1.47],
  SA: [2.1, 1.47],
  SD: [null, 1.48],
  SN: [null, 1.55],
  SR: [null, 1.36],
  SV: [null, 1.58],
  SY: [2.14, 1.48],
  TH: [2.24, 1.54],
  TJ: [null, 1.49],
  TM: [2.37, 1.57],
  TN: [2.1, 1.46],
  TR: [2.27, 1.51],
  TT: [2.42, 1.61],
  TW: [2.2, 1.39],
  TZ: [null, 1.44],
  UA: [2.25, 1.45],
  US: [3.41, 2.29],
  UY: [null, 1.58],
  UZ: [2.3, 1.57],
  VE: [2.33, 1.58],
  VN: [3.61, 2.43],
  YD: [null, 1.44],
  ZA: [3.64, 2.36],
  ZM: [null, 1.51]
};

const side = (emissions, free, price) => {
  const certificates = Math.max(0, emissions - free);   // more free allocation than emissions gives no money back
  return { emissions, free, certificates, cost: certificates * price };
};
/** With the default value of the country; null when the list has none. */
export function withDefault(product, country, price) {
  const value = DEFAULTS[country]?.[product === 'urea' ? 1 : 0] ?? null;
  return value === null ? null : side(value * (1 + MARKUP), FACTOR * BENCHMARKS[product].byDefault, price);
}
/** With the plant's own verified value; `ammonia` is t of ammonia per t of urea, taken at the EU value for ammonia. */
export function withOwn(product, emissions, ammonia, price) {
  const free = FACTOR * (BENCHMARKS[product].own + (product === 'urea' ? ammonia * BENCHMARKS.ammonia.byDefault : 0));
  return side(emissions, free, price);
}

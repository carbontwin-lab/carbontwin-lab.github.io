// What search engines and link previews show for each page: title, description, words on the preview picture.
export const PAGES = {
  'index.html': {
    path: '', picture: 'home', type: 'website', updated: '2026-12-31',
    en: { title: 'Carbon intensity of ammonia, urea and methanol | CarbonPortrait', card: 'Industrial carbon intelligence',
      description: 'Measure the carbon footprint of ammonia, urea and methanol plants, compare it with producers worldwide, prepare CBAM data and find the cheapest cuts.' },
    es: { title: 'Huella de carbono de amoníaco, urea y metanol | CarbonPortrait', card: 'Inteligencia de carbono industrial',
      description: 'Mida la huella de carbono de plantas de amoníaco, urea y metanol, compárela con productores de todo el mundo y prepare los datos para el CBAM.' },
    fa: { title: 'ردپای کربن آمونیاک، اوره و متانول | CarbonPortrait', card: 'هوش کربنی صنعتی',
      description: 'ردپای کربن واحدهای آمونیاک، اوره و متانول را بسنجید، با تولیدکنندگان جهان مقایسه کنید، دادهٔ CBAM را آماده کنید و کم‌هزینه‌ترین راه کاهش را بیابید.' }
  },
  'cipher.html': {
    path: 'cipher.html', picture: 'cipher', type: 'article', updated: '2026-12-31',
    en: { title: 'CIPHER: carbon-intensity index from A to G | CarbonPortrait', card: 'CIPHER: a carbon-intensity index from A to G',
      description: 'How the CIPHER index rates ammonia, urea and methanol plants from A to G: cradle-to-gate inventory, exergy allocation, uncertainty and a global benchmark.' },
    es: { title: 'CIPHER: índice de intensidad de carbono A–G | CarbonPortrait', card: 'CIPHER: un índice de intensidad de carbono de la A a la G',
      description: 'Cómo clasifica CIPHER las plantas de amoníaco, urea y metanol de la A a la G: inventario de la cuna a la puerta, exergía, incertidumbre y referencia mundial.' },
    fa: { title: 'CIPHER: شاخص شدت کربن از A تا G | CarbonPortrait', card: 'CIPHER: شاخص شدت کربن از A تا G',
      description: 'شاخص CIPHER چگونه به واحدهای آمونیاک، اوره و متانول کلاس A تا G می‌دهد: موجودی از گهواره تا دروازه، تخصیص اگزرژی، عدم قطعیت و بنچمارک جهانی.' }
  },
  'cbam-ammonia-urea.html': {
    path: 'cbam-ammonia-urea.html', picture: 'cbam', type: 'article', updated: '2026-12-31',
    en: { title: 'CBAM for ammonia and urea: how it is calculated | CarbonPortrait', card: 'How CBAM is calculated for ammonia and urea',
      description: 'Which emissions CBAM counts for ammonia and urea, why the CO2 in urea is not deducted, actual data or default values, and what plants should prepare.' },
    es: { title: 'CBAM del amoníaco y la urea: cómo se calcula | CarbonPortrait', card: 'Cómo se calcula el CBAM del amoníaco y la urea',
      description: 'Qué emisiones cuenta el CBAM en el amoníaco y la urea, por qué no se descuenta el CO2 de la urea, datos reales o valores por defecto y qué preparar.' },
    fa: { title: 'محاسبهٔ CBAM برای آمونیاک و اوره | CarbonPortrait', card: 'محاسبهٔ CBAM برای آمونیاک و اوره',
      description: 'در CBAM کدام انتشار آمونیاک و اوره شمرده می‌شود، چرا CO2 اوره کم نمی‌شود، دادهٔ واقعی یا مقدار پیش‌فرض، و کارخانه چه چیزی باید آماده کند.' }
  }
};

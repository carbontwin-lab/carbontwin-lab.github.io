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
  },
  'ammonia-carbon-footprint.html': {
    path: 'ammonia-carbon-footprint.html', picture: 'footprint', type: 'article', updated: '2026-12-31',
    en: { title: 'Carbon footprint of ammonia under ISO 14067 | CarbonPortrait', card: 'The carbon footprint of ammonia under ISO 14067',
      description: 'How to calculate the cradle-to-gate carbon footprint of ammonia under ISO 14067: what to count, a worked example, CO2 to urea, steam and gas supply.' },
    es: { title: 'Huella de carbono del amoníaco según ISO 14067 | CarbonPortrait', card: 'La huella de carbono del amoníaco según la ISO 14067',
      description: 'Cómo calcular la huella de carbono del amoníaco de la cuna a la puerta según la ISO 14067: qué contar, un ejemplo, el CO2 de la urea, el vapor y el gas.' },
    fa: { title: 'ردپای کربن آمونیاک بر پایهٔ ISO 14067 | CarbonPortrait', card: 'ردپای کربن آمونیاک بر پایهٔ ISO 14067',
      description: 'محاسبهٔ ردپای کربن آمونیاک از گهواره تا دروازه بر پایهٔ ISO 14067: چه چیزی شمرده می‌شود، یک مثال عددی، CO2 ارسالی به اوره، بخار و تأمین گاز.' }
  },
  'cbam-calculator.html': {
    path: 'cbam-calculator.html', picture: 'calculator', type: 'website', updated: '2026-12-31',
    en: { title: 'CBAM calculator for ammonia and urea, 2026 | CarbonPortrait', card: 'CBAM cost calculator for ammonia and urea',
      description: 'Free calculator: the CBAM cost per tonne of ammonia or urea imported into the EU in 2026, with default values by country or a plant’s own data.' },
    es: { title: 'Calculadora del CBAM: amoníaco y urea, 2026 | CarbonPortrait', card: 'Calculadora del coste del CBAM para amoníaco y urea',
      description: 'Calculadora gratuita: el coste del CBAM por tonelada de amoníaco o urea importada en la UE en 2026, con valores por defecto por país o datos propios.' },
    fa: { title: 'محاسبه‌گر CBAM آمونیاک و اوره، ۲۰۲۶ | CarbonPortrait', card: 'محاسبه‌گر هزینهٔ CBAM برای آمونیاک و اوره',
      description: 'محاسبه‌گر رایگان: هزینهٔ CBAM هر تن آمونیاک یا اورهٔ واردشده به اتحادیهٔ اروپا در ۲۰۲۶، با مقدار پیش‌فرض هر کشور یا دادهٔ خود کارخانه.' }
  },
  'free-allocation-ammonia.html': {
    path: 'free-allocation-ammonia.html', picture: 'allocation', type: 'article', updated: '2026-12-31',
    en: { title: 'EU ETS free allocation for ammonia plants | CarbonPortrait', card: 'What losing free allocation costs an ammonia plant',
      description: 'EU ETS free allocation for ammonia, year by year to 2034: the 1.522 benchmark, the CBAM factor, the cost per tonne and what a plant can do now.' },
    es: { title: 'Asignación gratuita del amoníaco en el EU ETS | CarbonPortrait', card: 'Cuánto cuesta a una planta de amoníaco perder la asignación gratuita',
      description: 'Asignación gratuita del amoníaco en el EU ETS, año a año hasta 2034: el valor de referencia 1,522, el factor CBAM, el coste por tonelada y qué hacer.' },
    fa: { title: 'سهمیهٔ رایگان آمونیاک در بازار کربن اروپا | CarbonPortrait', card: 'هزینهٔ حذف سهمیهٔ رایگان برای کارخانهٔ آمونیاک',
      description: 'سهمیهٔ رایگان آمونیاک در بازار کربن اروپا، سال‌به‌سال تا ۲۰۳۴: مقدار مرجع ۱٫۵۲۲، ضریب CBAM، هزینهٔ هر تن و کارهایی که کارخانه می‌تواند بکند.' }
  }
};

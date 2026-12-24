import type { MediaCurrencySymbolReplaceList } from '../types/currencySymbolTypes'

/**
 * Verified cross-engine currency symbol replacements normalizing client browser Intl outputs
 * (WebKit / Chromium) to the canonical server Node ICU representation.
 *
 * Проверенные кросс-движковые замены символов валют, приводящие вывод клиентского Intl
 * (WebKit / Chromium) к эталонному серверному представлению Node ICU.
 */
export const currencySymbolList: MediaCurrencySymbolReplaceList = [
  // WebKit: Japanese Yen halfwidth U+00A5 -> fullwidth U+FFE5 in Japanese locale
  {
    from: '\u00A5',
    to: '\uFFE5',
    locales: ['ja'],
    boundary: true
  },
  // WebKit: Saudi Riyal U+20C1 -> Arabic localized abbreviation or ISO code
  {
    from: '\u20C1',
    to: '\u0631.\u0633.',
    locales: ['ar'],
    boundary: true
  },
  {
    from: '\u20C1',
    to: 'SAR',
    excludeLocales: ['ar'],
    boundary: true
  },
  // WebKit: Maldivian Rufiyaa Thaana symbol -> MVR
  {
    from: '\u0783.',
    to: 'MVR',
    boundary: true
  },
  // WebKit: Philippine Peso in deprecated tl-PH tag
  {
    from: 'PHP',
    to: '\u20B1',
    locales: ['tl-PH'],
    boundary: true
  },
  // WebKit & Chromium: Cyrillic TMT outside Russian locales -> Latin TMT
  {
    from: '\u0422\u041C\u0422',
    to: 'TMT',
    excludeLocales: ['ru'],
    boundary: true
  },
  // Chromium: Ukrainian Hryvnia -> canonical hryvnia sign / ISO code
  {
    from: '\u0433\u0440\u043D.',
    to: '\u20B4',
    locales: ['ru'],
    boundary: true
  },
  {
    from: '\u0433\u0440\u043D',
    to: '\u20B4',
    locales: ['uk'],
    boundary: true
  },
  {
    from: '\u0433\u0440\u043D.',
    to: 'UAH',
    locales: ['be', 'kk', 'ka', 'hy', 'az', 'uz'],
    boundary: true
  },
  // Chromium & WebKit: Caribbean Guilder (XCG) -> localized Node ICU symbols
  {
    from: 'XCG',
    to: 'Cf',
    locales: ['it'],
    boundary: true
  },
  {
    from: 'XCG',
    to: 'Cg',
    locales: ['en-CA', 'ru', 'ja', 'sk'],
    boundary: true
  },
  {
    from: 'XCG',
    to: 'Cg.',
    excludeLocales: ['en-CA', 'ru', 'ja', 'sk', 'it', 'ca', 'is', 'pl', 'sv', 'sq', 'tk'],
    boundary: true
  },
  {
    from: 'Cg',
    to: 'Cg.',
    locales: ['tl-PH'],
    boundary: true
  },
  // Chromium: native locale currency symbols older ICU fallback -> canonical symbols
  {
    from: 'BYN',
    to: 'Br',
    locales: ['be'],
    boundary: true
  },
  {
    from: 'KZT',
    to: '\u20B8',
    locales: ['kk'],
    boundary: true
  },
  {
    from: 'GEL',
    to: '\u20BE',
    locales: ['ka'],
    boundary: true
  },
  {
    from: 'AMD',
    to: '\u058F',
    locales: ['hy'],
    boundary: true
  },
  {
    from: 'AZN',
    to: '\u20BC',
    locales: ['az'],
    boundary: true
  },
  {
    from: 'UZS',
    to: 'so\u02BBm',
    locales: ['uz'],
    boundary: true
  },
  {
    from: 'ZWG',
    to: 'ZiG',
    locales: ['nl'],
    boundary: true
  }
] as const

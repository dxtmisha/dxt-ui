import { currencySymbolList } from '@dxtmisha/media'

import { escapeExp } from './escapeExp'
import { isString } from './isString'

/** Cache of compiled token-boundary regular expressions by source token / Кэш скомпилированных регулярных выражений с проверкой границ */
const BOUNDARY_REGEXP_CACHE = /* #__PURE__ */ new Map<string, RegExp>()

/** Normalized parsed locale tag / Нормализованный разобранный тег локали */
interface NormalizedLocation {
  /** Full lowercased BCP-47 tag with hyphens / Полный тег в нижнем регистре с дефисами */
  readonly full: string
  /** Base language subtag / Базовый подтег языка */
  readonly language: string
}

/**
 * Normalizes a locale tag into full tag and base language subtag.
 *
 * Нормализует тег локали в полный тег и базовый подтег языка.
 * @param location locale code / код локали
 * @returns normalized location or undefined / нормализованная локаль или undefined
 */
function normalizeLocation(location: string | undefined): NormalizedLocation | undefined {
  if (!isString(location)) {
    return undefined
  }

  const full = location.trim().replace(/_/g, '-').toLowerCase()

  if (!full) {
    return undefined
  }

  return {
    full,
    language: full.split('-')[0]
  }
}

/**
 * Checks whether a normalized locale tag matches any entry in the target list by full locale or base language.
 *
 * Проверяет, соответствует ли нормализованный тег локали хотя бы одному элементу списка по полной локали или базовому языку.
 * @param parsedLocation normalized locale / нормализованная локаль
 * @param targets allowed or excluded locale/language list / список разрешённых или исключённых локалей
 * @returns true when matched / true при совпадении
 */
function isLocaleMatch(
  parsedLocation: NormalizedLocation | undefined,
  targets: readonly string[]
): boolean {
  if (!parsedLocation) {
    return false
  }

  return targets.some((target) => {
    const normalizedTarget = target.trim().replace(/_/g, '-').toLowerCase()

    return parsedLocation.full === normalizedTarget
      || (!normalizedTarget.includes('-') && parsedLocation.language === normalizedTarget)
      || (normalizedTarget.includes('-') && parsedLocation.full.startsWith(`${normalizedTarget}-`))
  })
}

/**
 * Returns a cached global Unicode boundary RegExp for replacing isolated currency tokens.
 *
 * Возвращает кэшированное глобальное регулярное выражение с проверкой границ токена.
 * @param token source currency token / исходный токен валюты
 * @returns compiled RegExp / скомпилированное регулярное выражение
 */
function getBoundaryRegExp(token: string): RegExp {
  let regExp = BOUNDARY_REGEXP_CACHE.get(token)

  if (!regExp) {
    regExp = new RegExp(`(^|[^\\p{L}.])${escapeExp(token)}(?=[^\\p{L}.]|$)`, 'gu')
    BOUNDARY_REGEXP_CACHE.set(token, regExp)
  }

  return regExp
}

/**
 * Normalizes currency symbols in an incoming formatted string or symbol token so client browser
 * Intl discrepancies (WebKit / Chromium) match the canonical server Node ICU representation.
 *
 * Нормализует символы валют во входящей строке или символе валюты, приводя расхождения
 * браузерного Intl (WebKit / Chromium) к эталонному серверному формату Node ICU.
 * @param value formatted currency string or symbol / отформатированная строка валюты или символ
 * @param location optional BCP-47 locale or language tag / необязательный код локали или языка (BCP-47)
 * @returns string with normalized currency symbols / строка с нормализованными символами валют
 */
export function replaceCurrencySymbol(
  value?: string,
  location?: string
): string {
  if (!isString(value) || value === '') {
    return ''
  }

  let result = value
  let parsedLocation: NormalizedLocation | undefined
  let isLocationParsed = false

  const getParsedLocation = (): NormalizedLocation | undefined => {
    if (!isLocationParsed) {
      parsedLocation = normalizeLocation(location)
      isLocationParsed = true
    }

    return parsedLocation
  }

  for (const rule of currencySymbolList) {
    if (!rule.from || !result.includes(rule.from)) {
      continue
    }

    if (
      (rule.locales && !isLocaleMatch(getParsedLocation(), rule.locales))
      || (rule.excludeLocales && isLocaleMatch(getParsedLocation(), rule.excludeLocales))
    ) {
      continue
    }

    if (rule.boundary) {
      result = result.replace(
        getBoundaryRegExp(rule.from),
        (_match, prefix: string) => `${prefix}${rule.to}`
      )
    } else {
      result = result.split(rule.from).join(rule.to)
    }
  }

  return result
}

/**
 * Currency symbol normalization rule between SSR (Node ICU) and browser engines.
 *
 * Правило нормализации символа валюты между SSR (Node ICU) и браузерными движками.
 */
export interface MediaCurrencySymbolReplaceItem {
  /** Source symbol string emitted by a browser engine / Исходный символ, возвращаемый браузерным движком */
  readonly from: string
  /** Canonical server symbol string (Node ICU reference) / Эталонный серверный символ (Node ICU) */
  readonly to: string
  /** Optional language or locale prefixes where the rule applies / Необязательные коды языка или локали, где действует правило */
  readonly locales?: readonly string[]
  /** Optional language or locale prefixes excluded from the rule / Необязательные коды языка или локали, исключённые из правила */
  readonly excludeLocales?: readonly string[]
  /** Enables token boundary matching to avoid replacing partial words / Включает проверку границ токена во избежание частичной замены */
  readonly boundary?: boolean
}

/**
 * List of currency symbol normalization rules.
 *
 * Список правил нормализации символов валют.
 */
export type MediaCurrencySymbolReplaceList = readonly MediaCurrencySymbolReplaceItem[]

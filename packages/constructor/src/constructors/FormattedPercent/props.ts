import type { NumberOrString } from '@dxtmisha/functional'

/** FormattedPercent design token properties / Свойства дизайн-токенов FormattedPercent */
type FormattedPercentPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties for FormattedPercent / Базовые свойства для FormattedPercent */
export type FormattedPercentPropsBasic = {
  /** Percentage: 25 is 25% / Проценты: 25 это 25% */
  value?: NumberOrString
  /** The value is a fraction: 0.25 is 25% / Значение задано долей: 0.25 это 25% */
  ratio?: boolean
  /** Maximum number of digits after the point / Наибольшее число знаков после запятой */
  fractionDigits?: number

  /** Whether to format the value / Требуется ли форматировать значение */
  formatting?: boolean
  /** Text shown instead of an empty or invalid value / Текст вместо пустого или неверного значения */
  valueInvalid?: string

  /** Language for formatting / Язык для форматирования */
  language?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FormattedPercentProps = FormattedPercentPropsBasic & FormattedPercentPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFormattedPercent = {
  fractionDigits: 2,
  formatting: true,
  valueInvalid: '--',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

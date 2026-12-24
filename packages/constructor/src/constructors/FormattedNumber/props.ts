import type { NumberOrString } from '@dxtmisha/functional'

type FormattedNumberPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties for FormattedNumber / Базовые свойства для FormattedNumber */
export type FormattedNumberPropsBasic = {
  /** Value to format / Значение для форматирования */
  value?: NumberOrString
  /** Currency code for formatting / Код валюты для форматирования */
  currency?: string
  /** Unit of measurement / Единица измерения */
  unit?: string

  /** Whether to format the value / Требуется ли форматировать значение */
  formatting?: boolean

  /** Language for formatting / Язык для форматирования */
  language?: string

  /** Text shown instead of a value that is not a number / Текст вместо значения, не являющегося числом */
  valueInvalid?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FormattedNumberProps = FormattedNumberPropsBasic & FormattedNumberPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFormattedNumber = {
  formatting: true,
  valueInvalid: '--',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

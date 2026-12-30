import type { FormattedListFormat, FormattedListType } from './basicTypes'

/** FormattedList design token properties / Свойства дизайн-токенов FormattedList */
type FormattedListPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties for FormattedList / Базовые свойства для FormattedList */
export type FormattedListPropsBasic = {
  /** Items of the list / Элементы перечня */
  value?: readonly string[]
  /** How the items are related: and, or, units / Как связаны элементы: «и», «или», единицы */
  type?: FormattedListType
  /** Length of the conjunctions / Длина союзов */
  format?: FormattedListFormat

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
export type FormattedListProps = FormattedListPropsBasic & FormattedListPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFormattedList = {
  type: 'conjunction' as const,
  format: 'long' as const,
  formatting: true,
  valueInvalid: '--',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

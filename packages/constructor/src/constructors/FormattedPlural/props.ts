import type { NumberOrString } from '@dxtmisha/functional'

/** FormattedPlural design token properties / Свойства дизайн-токенов FormattedPlural */
type FormattedPluralPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties for FormattedPlural / Базовые свойства для FormattedPlural */
export type FormattedPluralPropsBasic = {
  /** Count / Количество */
  value?: NumberOrString
  /** Word forms in the order one|two|few|many|other|zero / Формы слова в порядке one|two|few|many|other|zero */
  words?: string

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
export type FormattedPluralProps = FormattedPluralPropsBasic & FormattedPluralPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFormattedPlural = {
  formatting: true,
  valueInvalid: '--',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

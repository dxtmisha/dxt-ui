import type { NumberOrString } from '@dxtmisha/functional'

/** FormattedPhone design token properties / Свойства дизайн-токенов FormattedPhone */
type FormattedPhonePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties for FormattedPhone / Базовые свойства для FormattedPhone */
export type FormattedPhonePropsBasic = {
  /** Phone number with the country code / Номер телефона с кодом страны */
  value?: NumberOrString

  /** Whether to format the value / Требуется ли форматировать значение */
  formatting?: boolean
  /** Text shown instead of an empty or invalid value / Текст вместо пустого или неверного значения */
  valueInvalid?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FormattedPhoneProps = FormattedPhonePropsBasic & FormattedPhonePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFormattedPhone = {
  formatting: true,
  valueInvalid: '--',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

import type { FormattedGeoType } from './basicTypes'

/** FormattedGeo design token properties / Свойства дизайн-токенов FormattedGeo */
type FormattedGeoPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties for FormattedGeo / Базовые свойства для FormattedGeo */
export type FormattedGeoPropsBasic = {
  /** Country, language or currency code, or a full locale: "VN", "vi", "vi-VN", "VND" / Код страны, языка или валюты либо полная локаль: «VN», «vi», «vi-VN», «VND» */
  value?: string
  /** Which name to show / Какое название показывать */
  type?: FormattedGeoType

  /** Whether to format the value / Требуется ли форматировать значение */
  formatting?: boolean
  /** Text shown instead of a code that has no name / Текст вместо кода, для которого нет названия */
  valueInvalid?: string

  /** Language of the name / Язык, на котором выводится название */
  language?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FormattedGeoProps = FormattedGeoPropsBasic & FormattedGeoPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFormattedGeo = {
  type: 'country' as const,
  formatting: true,
  valueInvalid: '--',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

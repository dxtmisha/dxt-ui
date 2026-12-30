import type { NumberOrString } from '@dxtmisha/functional'

import type { FormattedFileSizeUnit } from './basicTypes'

/** FormattedFileSize design token properties / Свойства дизайн-токенов FormattedFileSize */
type FormattedFileSizePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties for FormattedFileSize / Базовые свойства для FormattedFileSize */
export type FormattedFileSizePropsBasic = {
  /** File size / Размер файла */
  value?: NumberOrString
  /** Unit of the value / Единица, в которой задано значение */
  unit?: FormattedFileSizeUnit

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
export type FormattedFileSizeProps = FormattedFileSizePropsBasic & FormattedFileSizePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFormattedFileSize = {
  unit: 'byte' as const,
  formatting: true,
  valueInvalid: '--',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

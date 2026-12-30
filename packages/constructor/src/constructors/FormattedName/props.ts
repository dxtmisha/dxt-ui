/** FormattedName design token properties / Свойства дизайн-токенов FormattedName */
type FormattedNamePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties for FormattedName / Базовые свойства для FormattedName */
export type FormattedNamePropsBasic = {
  /** Last name / Фамилия */
  last?: string
  /** First name / Имя */
  first?: string
  /** Middle name or patronymic / Отчество */
  surname?: string
  /** Shorten the names to initials / Сократить имя и отчество до инициалов */
  short?: boolean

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
export type FormattedNameProps = FormattedNamePropsBasic & FormattedNamePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFormattedName = {
  formatting: true,
  valueInvalid: '--',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

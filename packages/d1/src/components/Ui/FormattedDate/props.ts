import { type FormattedDatePropsBasic, defaultsFormattedDate } from '@dxtmisha/constructor/FormattedDate'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type FormattedDateProps = FormattedDatePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsFormattedDate,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

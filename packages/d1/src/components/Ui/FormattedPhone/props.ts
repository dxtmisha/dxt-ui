import { type FormattedPhonePropsBasic, defaultsFormattedPhone } from '@dxtmisha/constructor/FormattedPhone'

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
export type FormattedPhoneProps = FormattedPhonePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsFormattedPhone,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

import { type FormattedNumberPropsBasic, defaultsFormattedNumber } from '@dxtmisha/constructor/FormattedNumber'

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
export type FormattedNumberProps = FormattedNumberPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsFormattedNumber,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

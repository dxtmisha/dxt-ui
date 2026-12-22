import { type FieldCounterPropsBasic, defaultsFieldCounter } from '@dxtmisha/constructor/FieldCounter'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  dir?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type FieldCounterProps = FieldCounterPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsFieldCounter,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

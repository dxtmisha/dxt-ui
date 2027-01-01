import { type PageMainPropsBasic, defaultsPageMain } from '@dxtmisha/constructor/PageMain'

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
export type PageMainProps = PageMainPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsPageMain,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

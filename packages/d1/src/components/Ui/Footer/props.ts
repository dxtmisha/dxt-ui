import { type FooterPropsBasic, defaultsFooter } from '@dxtmisha/constructor/Footer'

export const propsValues = {
  // :values [!] System label / Системная метка
  align: ['stretch', 'start', 'center', 'end']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  align?: 'stretch' | 'start' | 'center' | 'end'
  divider?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type FooterProps = FooterPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsFooter,
  ...{
    // :default [!] System label / Системная метка
    align: 'stretch'
    // :default [!] System label / Системная метка
  }
}

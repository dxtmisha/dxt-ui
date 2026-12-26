import { type PanelPropsBasic, defaultsPanel } from '@dxtmisha/constructor/Panel'

export const propsValues = {
  // :values [!] System label / Системная метка
  padding: ['sm', 'md', 'lg', 'ySm', 'yMd', 'yLg', 'none']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  divider?: boolean
  padding?: 'sm' | 'md' | 'lg' | 'ySm' | 'yMd' | 'yLg' | 'none'
  paddingByIndent?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type PanelProps = PanelPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsPanel,
  ...{
    // :default [!] System label / Системная метка
    padding: 'md'
    // :default [!] System label / Системная метка
  }
}

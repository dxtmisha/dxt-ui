import { type SidebarPropsBasic, defaultsSidebar } from '@dxtmisha/constructor/Sidebar'

export const propsValues = {
  // :values [!] System label / Системная метка
  side: ['left', 'right'],
  adaptive: ['staticAlways', 'staticSm', 'staticMd', 'staticLg', 'staticXl', 'static2xl'],
  container: ['staticSm', 'staticMd', 'staticLg', 'staticXl', 'static2xl']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  side?: 'left' | 'right'
  adaptive?: 'staticAlways' | 'staticSm' | 'staticMd' | 'staticLg' | 'staticXl' | 'static2xl'
  container?: 'staticSm' | 'staticMd' | 'staticLg' | 'staticXl' | 'static2xl'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type SidebarProps = SidebarPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsSidebar,
  ...{
    // :default [!] System label / Системная метка
    side: 'left'
    // :default [!] System label / Системная метка
  }
}

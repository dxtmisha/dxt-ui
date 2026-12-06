import { type TabsNavigationPropsBasic, defaultsTabsNavigation } from '@dxtmisha/constructor/TabsNavigation'
import type { HorizontalScrollProps } from '../HorizontalScroll'
import type { TabItemProps } from '../TabItem'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  divider?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties / Тип, описывающий входящие свойства
 */
export type TabsNavigationProps = TabsNavigationPropsBasic<
  TabItemProps,
  HorizontalScrollProps
> & PropsToken

/**
 * Default value for property / Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsTabsNavigation,
  divider: true,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

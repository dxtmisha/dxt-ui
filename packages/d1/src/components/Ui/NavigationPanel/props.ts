import { type NavigationPanelPropsBasic, defaultsNavigationPanel } from '@dxtmisha/constructor/NavigationPanel'
import type { MotionAxisProps } from '../MotionAxis'
import type { MotionFadeProps } from '../MotionFade'
import type { NavigationItemProps } from '../NavigationItem'
import type { NavigationListProps } from '../NavigationList'
import type { NavigationRailProps } from '../NavigationRail'

export const propsValues = {
  // :values [!] System label / Системная метка
  adaptive: ['compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl', 'fullSm', 'fullMd', 'fullLg', 'fullXl', 'full2xl']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  compact?: boolean
  adaptive?: 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type NavigationPanelProps = NavigationPanelPropsBasic<
  NavigationItemProps,
  NavigationListProps,
  NavigationRailProps,
  MotionAxisProps,
  MotionFadeProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsNavigationPanel,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

import { type FeatureCardPropsBasic, defaultsFeatureCard } from '@dxtmisha/constructor/FeatureCard'

import type { ActionsProps } from '../Actions'
import type { IconProps } from '../Icon'
import type { ImageProps } from '../Image'

export const propsValues = {
  // :values [!] System label / Системная метка
  align: ['start', 'center']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  horizontal?: boolean
  align?: 'start' | 'center'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type FeatureCardProps = FeatureCardPropsBasic<ActionsProps, IconProps, ImageProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsFeatureCard,
  ...{
    // :default [!] System label / Системная метка
    align: 'start'
    // :default [!] System label / Системная метка
  }
}

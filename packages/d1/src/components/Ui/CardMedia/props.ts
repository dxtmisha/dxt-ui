import { type CardMediaPropsBasic, defaultsCardMedia } from '@dxtmisha/constructor/CardMedia'

import type { ActionsProps } from '../Actions'
import type { BadgeProps } from '../Badge'
import type { CarouselProps } from '../Carousel'
import type { ImageProps } from '../Image'

export const propsValues = {
  // :values [!] System label / Системная метка
  badgesDirection: ['vertical', 'horizontal']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  badgesDirection?: 'vertical' | 'horizontal'
  inheritRounded?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CardMediaProps = CardMediaPropsBasic<ActionsProps, BadgeProps, CarouselProps, ImageProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsCardMedia,
  ...{
    // :default [!] System label / Системная метка
    badgesDirection: 'vertical'
    // :default [!] System label / Системная метка
  }
}

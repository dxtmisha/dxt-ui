import type { ActionsPropsBasic, ActionsPropsInclude } from '../Actions'
import type { BadgePropsBasic } from '../Badge'
import type { CarouselPropsBasic, CarouselPropsInclude } from '../Carousel'
import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { CardMediaBadge } from './basicTypes'

/** CardMedia design token properties / Свойства дизайн-токенов CardMedia */
type CardMediaPropsToken = {
  // :type [!] System label / Системная метка
  badgesDirection?: 'vertical' | 'horizontal'
  // :type [!] System label / Системная метка
}

/** Basic properties of the CardMedia component / Базовые свойства компонента CardMedia */
export type CardMediaPropsBasic<
  Actions extends ActionsPropsBasic = ActionsPropsBasic,
  Badge extends BadgePropsBasic = BadgePropsBasic,
  Carousel extends CarouselPropsBasic = CarouselPropsBasic,
  Image extends ImagePropsBasic = ImagePropsBasic
> = ActionsPropsInclude<Actions>
  & CarouselPropsInclude<Carousel>
  & ImagePropsInclude<Image>
  & SkeletonPropsInclude
  & {
    /** Badges over the media / Бейджи поверх медиа */
    badges?: CardMediaBadge<Badge>[]

    /** Plays the carousel while hovered, a number sets the interval in ms / Проигрывает карусель при наведении, число задаёт интервал в мс */
    autoplayOnHover?: boolean | number

    /** Makes the buttons over the media inert / Делает кнопки поверх медиа неактивными (`inert`) */
    actionsInert?: boolean
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CardMediaProps = CardMediaPropsBasic & CardMediaPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCardMedia = {
  ...{
    // :default [!] System label / Системная метка
    badgesDirection: 'vertical'
    // :default [!] System label / Системная метка
  }
}

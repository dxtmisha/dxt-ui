import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { AriaLabelPropsInclude, AriaRolePropsInclude } from '../../types/ariaTypes'
import type { EventClickProps } from '../../types/eventClickTypes'

/** Token-generated properties / Свойства, сгенерированные из токенов */
type CarouselItemPropsToken = {
  // :type [!] System label / Системная метка
  selected?: boolean
  snap?: 'start' | 'center' | 'end' | 'none'
  // :type [!] System label / Системная метка
}

/**
 * Type describing basic incoming properties /
 * Тип, описывающий базовые входящие свойства
 */
export type CarouselItemPropsBasic<
  Image extends ImagePropsBasic = ImagePropsBasic
> = ImagePropsInclude<Image>
  & EventClickProps
  & SkeletonPropsInclude
  & AriaLabelPropsInclude
  & AriaRolePropsInclude
  & {
    /** Current slide number or identifier for accessibility / Номер или идентификатор текущего слайда для доступности */
    slide?: number | string

    /** Total slides count for accessibility / Общее количество слайдов для доступности */
    total?: number | string

    /** Hides unselected slides from assistive technology and disables their interaction / Скрывает невыбранные слайды от вспомогательных технологий и отключает взаимодействие */
    hideUnselected?: boolean

    /** Enables the standard click and keyboard listeners / Включает стандартные обработчики кликов и клавиатуры */
    click?: boolean

    /** HTML tag for the container / HTML-тег для контейнера */
    tag?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CarouselItemProps = CarouselItemPropsBasic & CarouselItemPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCarouselItem = {
  ...{
    // :default [!] System label / Системная метка
    snap: 'start'
    // :default [!] System label / Системная метка
  }
}

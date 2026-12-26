import type { ButtonPropsBasic } from '../Button'
import {
  type CarouselPropsBasic,
  defaultsCarousel
} from '../Carousel'
import type { CarouselItemPropsBasic } from '../CarouselItem'
import type { CarouselPaginationPropsBasic } from '../CarouselPagination'
import type { IconPropsBasic } from '../Icon'

import type { CarouselMultipleStep } from './basicTypes'

/** CarouselMultiple design token properties / Свойства дизайн-токенов CarouselMultiple */
type CarouselMultiplePropsToken = {
  // :type [!] System label / Системная метка
  vertical?: boolean
  bleed?: boolean
  snap?: 'mandatory' | 'proximity' | 'none'
  snapAlign?: 'start' | 'center' | 'end' | 'none'
  snapStop?: 'normal' | 'always'
  arrowsPosition?: 'inside' | 'outside' | 'bottom' | 'top'
  paginationPosition?: 'inside' | 'outside' | 'top'
  align?: 'stretch' | 'start' | 'center' | 'end'
  itemAuto?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the CarouselMultiple component / Базовые свойства компонента CarouselMultiple */
export type CarouselMultiplePropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  CarouselItem extends CarouselItemPropsBasic = CarouselItemPropsBasic,
  CarouselPagination extends CarouselPaginationPropsBasic = CarouselPaginationPropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic
> = CarouselPropsBasic<Button, CarouselItem, CarouselPagination, Icon> & {
  /** Number of slides visible simultaneously / Количество одновременно видимых слайдов */
  columns?: number | string

  /** Target minimum slide size in pixels or CSS length for dynamic column count / Целевой минимальный размер слайда для динамического расчёта колонок */
  itemWidth?: number | string

  /** Optional gap override between slides (number as px or CSS length) / Необязательное переопределение отступа между слайдами */
  gap?: number | string

  /** Shrinks visible slides slightly to peek the next slide when total slides exceed visible count / Слегка сужает видимые слайды для показа следующего, если элементов больше, чем помещается */
  peek?: boolean | number | string

  /** Step mode or count per navigation click (`number` auto-capped to visible, `'page'`, or `'overlap'`) / Режим или размер шага навигации */
  step?: CarouselMultipleStep

  /** Allows slides to size naturally by their content width/height / Позволяет слайдам принимать естественный размер по содержимому */
  itemAuto?: boolean
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CarouselMultipleProps = CarouselMultiplePropsBasic & CarouselMultiplePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCarouselMultiple = {
  ...defaultsCarousel,
  step: 1,
  hideUnselected: false,
  ...{
    // :default [!] System label / Системная метка
    snap: 'mandatory',
    snapAlign: 'start',
    snapStop: 'normal',
    arrowsPosition: 'inside',
    paginationPosition: 'outside',
    align: 'stretch'
    // :default [!] System label / Системная метка
  }
}

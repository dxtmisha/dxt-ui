import { type CarouselMultiplePropsBasic, defaultsCarouselMultiple } from '@dxtmisha/constructor/CarouselMultiple'

import type { ButtonProps } from '../Button'
import type { CarouselItemProps } from '../CarouselItem'
import type { CarouselPaginationProps } from '../CarouselPagination'
import type { IconProps } from '../Icon'

export const propsValues = {
  // :values [!] System label / Системная метка
  snap: ['mandatory', 'proximity', 'none'],
  snapAlign: ['start', 'center', 'end', 'none'],
  snapStop: ['normal', 'always'],
  arrowsPosition: ['inside', 'outside', 'bottom', 'top'],
  paginationPosition: ['inside', 'outside', 'top'],
  align: ['stretch', 'start', 'center', 'end'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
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
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CarouselMultipleProps = CarouselMultiplePropsBasic<
  ButtonProps,
  CarouselItemProps,
  CarouselPaginationProps,
  IconProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsCarouselMultiple,
  iconArrowLeft: 'chevron_left',
  iconArrowRight: 'chevron_right',
  iconArrowUp: 'keyboard_arrow_up',
  iconArrowDown: 'keyboard_arrow_down',
  iconPlay: 'play_arrow',
  iconPause: 'pause',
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

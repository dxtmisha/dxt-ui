import { type CarouselPaginationPropsBasic, defaultsCarouselPagination } from '@dxtmisha/constructor/CarouselPagination'
import type { CarouselPaginationItemProps } from '../CarouselPaginationItem'

export const propsValues = {
  // :values [!] System label / Системная метка
  type: ['bullet', 'dot', 'line', 'fraction', 'progressbar'],
  palette: ['red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black', 'white']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  type?: 'bullet' | 'dot' | 'line' | 'fraction' | 'progressbar'
  vertical?: boolean
  dynamic?: boolean
  palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CarouselPaginationProps = CarouselPaginationPropsBasic<CarouselPaginationItemProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsCarouselPagination,
  ...{
    // :default [!] System label / Системная метка
    type: 'bullet'
    // :default [!] System label / Системная метка
  }
}

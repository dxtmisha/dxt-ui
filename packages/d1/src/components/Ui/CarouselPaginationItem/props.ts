import { type CarouselPaginationItemPropsBasic, defaultsCarouselPaginationItem } from '@dxtmisha/constructor/CarouselPaginationItem'

export const propsValues = {
  // :values [!] System label / Системная метка
  scale: ['none', 'xs', 'sm', 'md'],
  palette: ['red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black', 'white']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  selected?: boolean
  readonly?: boolean
  disabled?: boolean
  scale?: 'none' | 'xs' | 'sm' | 'md'
  palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CarouselPaginationItemProps = CarouselPaginationItemPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: object = {
  ...defaultsCarouselPaginationItem,
  ...{
    // :default [!] System label / Системная метка
    scale: 'md'
    // :default [!] System label / Системная метка
  }
}

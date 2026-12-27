import { type SegmentControlPropsBasic, defaultsSegmentControl } from '@dxtmisha/constructor/SegmentControl'
import type { HorizontalScrollProps } from '../HorizontalScroll'
import type { SegmentControlItemProps } from '../SegmentControlItem'

export const propsValues = {
  // :values [!] System label / Системная метка
  size: ['sm', 'md', 'lg']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  divider?: boolean
  size?: 'sm' | 'md' | 'lg'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties / Тип, описывающий входящие свойства
 */
export type SegmentControlProps = SegmentControlPropsBasic<
  SegmentControlItemProps,
  HorizontalScrollProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsSegmentControl,
  ...{
    // :default [!] System label / Системная метка
    size: 'md'
    // :default [!] System label / Системная метка
  }
}

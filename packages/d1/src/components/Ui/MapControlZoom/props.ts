import { type MapControlZoomPropsBasic, defaultsMapControlZoom } from '@dxtmisha/constructor/MapControlZoom'

import type { ButtonProps } from '../Button'

export const propsValues = {
  // :values [!] System label / Системная метка
  direction: ['vertical', 'horizontal']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  direction?: 'vertical' | 'horizontal'
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type MapControlZoomProps = MapControlZoomPropsBasic<ButtonProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsMapControlZoom,
  ...{
    // :default [!] System label / Системная метка
    direction: 'vertical'
    // :default [!] System label / Системная метка
  }
}

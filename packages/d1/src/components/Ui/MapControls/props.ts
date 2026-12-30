import { type MapControlsPropsBasic, defaultsMapControls } from '@dxtmisha/constructor/MapControls'

import type { ButtonProps } from '../Button'
import type { MapControlGeolocationProps } from '../MapControlGeolocation'
import type { MapControlMapTypeProps } from '../MapControlMapType'
import type { MapControlScaleProps } from '../MapControlScale'
import type { MapControlZoomProps } from '../MapControlZoom'

export const propsValues = {
  // :values [!] System label / Системная метка
  position: ['topStart', 'topEnd', 'bottomStart', 'bottomEnd'],
  direction: ['vertical', 'horizontal']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  position?: 'topStart' | 'topEnd' | 'bottomStart' | 'bottomEnd'
  direction?: 'vertical' | 'horizontal'
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type MapControlsProps = MapControlsPropsBasic<
  ButtonProps,
  MapControlZoomProps,
  MapControlGeolocationProps,
  MapControlMapTypeProps,
  MapControlScaleProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsMapControls,
  ...{
    // :default [!] System label / Системная метка
    position: 'topEnd',
    direction: 'vertical'
    // :default [!] System label / Системная метка
  }
}

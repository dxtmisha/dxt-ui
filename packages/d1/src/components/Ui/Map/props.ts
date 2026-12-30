import { type MapPropsBasic, defaultsMap } from '@dxtmisha/constructor/Map'

import type { ButtonProps } from '../Button'
import type { IconProps } from '../Icon'
import type { MapControlGeolocationProps } from '../MapControlGeolocation'
import type { MapControlMapTypeProps } from '../MapControlMapType'
import type { MapControlsProps } from '../MapControls'
import type { MapControlScaleProps } from '../MapControlScale'
import type { MapControlSearchProps } from '../MapControlSearch'
import type { MapControlZoomProps } from '../MapControlZoom'
import type { ProgressProps } from '../Progress'

export const propsValues = {
  // :values [!] System label / Системная метка
  aspectRatio: ['wide', 'standard', 'square', 'auto'],
  rounded: ['none', 'sm', 'md', 'lg', 'xl'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  aspectRatio?: 'wide' | 'standard' | 'square' | 'auto'
  disabled?: boolean
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  bordered?: boolean
  elevated?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type MapProps = MapPropsBasic<
  ButtonProps,
  IconProps,
  ProgressProps,
  MapControlsProps,
  MapControlZoomProps,
  MapControlGeolocationProps,
  MapControlMapTypeProps,
  MapControlScaleProps,
  MapControlSearchProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsMap,
  ...{
    // :default [!] System label / Системная метка
    aspectRatio: 'wide',
    rounded: 'lg'
    // :default [!] System label / Системная метка
  }
}

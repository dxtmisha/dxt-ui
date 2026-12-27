import { type ImageZoomPropsBasic, defaultsImageZoom } from '@dxtmisha/constructor/ImageZoom'

import type { ButtonProps } from '../Button'
import type { IconProps } from '../Icon'
import type { ImageProps } from '../Image'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ImageZoomProps = ImageZoomPropsBasic<
  ButtonProps,
  IconProps,
  ImageProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsImageZoom,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

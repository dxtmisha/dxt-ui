import { type VideoPropsBasic, defaultsVideo } from '@dxtmisha/constructor/Video'

import type { ButtonProps } from '../Button'
import type { IconProps } from '../Icon'
import type { ImageProps } from '../Image'
import type { MenuProps } from '../Menu'
import type { ProgressProps } from '../Progress'
import type { SliderProps } from '../Slider'

export const propsValues = {
  // :values [!] System label / Системная метка
  aspectRatio: ['wide', 'standard', 'square', 'vertical', 'cinema', 'auto'],
  fit: ['contain', 'cover'],
  rounded: ['none', 'sm', 'md', 'lg', 'xl'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  aspectRatio?: 'wide' | 'standard' | 'square' | 'vertical' | 'cinema' | 'auto'
  fit?: 'contain' | 'cover'
  disabled?: boolean
  readonly?: boolean
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  bordered?: boolean
  elevated?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type VideoProps = VideoPropsBasic<ButtonProps, IconProps, ImageProps, ProgressProps, SliderProps, MenuProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsVideo,
  ...{
    // :default [!] System label / Системная метка
    aspectRatio: 'wide',
    fit: 'contain',
    rounded: 'lg'
    // :default [!] System label / Системная метка
  }
}

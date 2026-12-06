import { type ImagePropsBasic, defaultsImage } from '@dxtmisha/constructor/Image'

export const propsValues = {
  // :values [!] System label / Системная метка
  size: ['auto', 'contain', 'cover']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  turn?: boolean
  disabled?: boolean
  hide?: boolean
  adaptive?: boolean
  static?: boolean
  size?: 'auto' | 'contain' | 'cover'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ImageProps = ImagePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsImage,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

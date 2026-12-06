import { type HorizontalScrollPropsBasic, defaultsHorizontalScroll } from '@dxtmisha/constructor/HorizontalScroll'

export const propsValues = {
  // :values [!] System label / Системная метка
  align: ['block', 'center', 'left', 'right']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  bleed?: boolean
  align?: 'block' | 'center' | 'left' | 'right'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type HorizontalScrollProps = HorizontalScrollPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsHorizontalScroll,
  ...{
    // :default [!] System label / Системная метка
    bleed: true,
    align: 'stretch'
    // :default [!] System label / Системная метка
  }
}

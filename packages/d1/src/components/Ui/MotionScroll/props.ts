import { type MotionScrollPropsBasic, defaultsMotionScroll } from '@dxtmisha/constructor/MotionScroll'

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
export type MotionScrollProps = MotionScrollPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsMotionScroll,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

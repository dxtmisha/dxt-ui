import { type SurfacePropsBasic, defaultsSurface } from '@dxtmisha/constructor/Surface'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  blur?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type SurfaceProps = SurfacePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsSurface,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

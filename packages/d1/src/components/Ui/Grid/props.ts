import { type GridPropsBasic, defaultsGrid } from '@dxtmisha/constructor/Grid'

export const propsValues = {
  // :values [!] System label / Системная метка
  align: ['center', 'top', 'bottom', 'stretch', 'baseline', 'start', 'end']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  align?: 'center' | 'top' | 'bottom' | 'stretch' | 'baseline' | 'start' | 'end'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type GridProps = GridPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsGrid,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

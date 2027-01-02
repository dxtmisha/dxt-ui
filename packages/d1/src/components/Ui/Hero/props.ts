import { type HeroPropsBasic, defaultsHero } from '@dxtmisha/constructor/Hero'

export const propsValues = {
  // :values [!] System label / Системная метка
  mediaPosition: ['background', 'start', 'end', 'top', 'bottom'],
  align: ['start', 'center', 'end']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  mediaPosition?: 'background' | 'start' | 'end' | 'top' | 'bottom'
  align?: 'start' | 'center' | 'end'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type HeroProps = HeroPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsHero,
  ...{
    // :default [!] System label / Системная метка
    mediaPosition: 'end',
    align: 'start'
    // :default [!] System label / Системная метка
  }
}

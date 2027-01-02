import { type SurfacePropsBasic, defaultsSurface } from '@dxtmisha/constructor/Surface'

export const propsValues = {
  // :values [!] System label / Системная метка
  elevation: ['sm', 'md', 'lg'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  primary?: boolean
  secondary?: boolean
  inverse?: boolean
  blur?: boolean
  elevation?: 'sm' | 'md' | 'lg'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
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
    elevation: 'sm'
    // :default [!] System label / Системная метка
  }
}

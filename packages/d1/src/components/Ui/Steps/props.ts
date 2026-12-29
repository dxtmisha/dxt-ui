import { type StepsPropsBasic, defaultsSteps } from '@dxtmisha/constructor/Steps'
import type { IconProps } from '../Icon'

export const propsValues = {
  // :values [!] System label / Системная метка
  direction: ['horizontal', 'vertical'],
  labelPlacement: ['horizontal', 'vertical'],
  size: ['sm', 'md', 'lg'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  direction?: 'horizontal' | 'vertical'
  labelPlacement?: 'horizontal' | 'vertical'
  clickable?: boolean
  dot?: boolean
  disabled?: boolean
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type StepsProps = StepsPropsBasic<IconProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsSteps,
  ...{
    // :default [!] System label / Системная метка
    direction: 'horizontal',
    labelPlacement: 'horizontal',
    size: 'md'
    // :default [!] System label / Системная метка
  }
}

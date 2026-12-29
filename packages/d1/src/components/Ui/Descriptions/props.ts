import { type DescriptionsPropsBasic, defaultsDescriptions } from '@dxtmisha/constructor/Descriptions'
import type { IconProps } from '../Icon'

export const propsValues = {
  // :values [!] System label / Системная метка
  layout: ['horizontal', 'vertical'],
  size: ['sm', 'md', 'lg'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  layout?: 'horizontal' | 'vertical'
  bordered?: boolean
  dotted?: boolean
  striped?: boolean
  compact?: boolean
  size?: 'sm' | 'md' | 'lg'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type DescriptionsProps = DescriptionsPropsBasic<IconProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsDescriptions,
  ...{
    // :default [!] System label / Системная метка
    layout: 'horizontal',
    size: 'md'
    // :default [!] System label / Системная метка
  }
}

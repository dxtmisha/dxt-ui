import { type ChatChoicesPropsBasic, defaultsChatChoices } from '@dxtmisha/constructor/ChatChoices'

import type { ButtonProps } from '../Button'
import type { IconProps } from '../Icon'

export const propsValues = {
  // :values [!] System label / Системная метка
  mode: ['single', 'multiple', 'confirm'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  mode?: 'single' | 'multiple' | 'confirm'
  resolved?: boolean
  compact?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChatChoicesProps = ChatChoicesPropsBasic<IconProps, ButtonProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChatChoices,
  ...{
    // :default [!] System label / Системная метка
    mode: 'single'
    // :default [!] System label / Системная метка
  }
}

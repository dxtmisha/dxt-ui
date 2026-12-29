import { type ResultPropsBasic, defaultsResult } from '@dxtmisha/constructor/Result'
import type { ActionsProps } from '../Actions'
import type { IconProps } from '../Icon'
import type { ImageProps } from '../Image'

export const propsValues = {
  // :values [!] System label / Системная метка
  status: ['success', 'error', 'warning', 'info', 'empty'],
  size: ['sm', 'md', 'lg'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  status?: 'success' | 'error' | 'warning' | 'info' | 'empty'
  compact?: boolean
  bordered?: boolean
  size?: 'sm' | 'md' | 'lg'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ResultProps = ResultPropsBasic<ActionsProps, IconProps, ImageProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsResult,
  ...{
    // :default [!] System label / Системная метка
    status: 'info',
    size: 'md'
    // :default [!] System label / Системная метка
  }
}

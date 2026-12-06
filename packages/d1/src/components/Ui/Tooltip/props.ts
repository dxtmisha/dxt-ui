import { type TooltipPropsBasic, defaultsTooltip } from '@dxtmisha/constructor/Tooltip'
import type { ArrowProps } from '../Arrow'

export const propsValues = {
  // :values [!] System label / Системная метка
  maxWidth: ['sm', 'md', 'lg']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  interactive?: boolean
  embedded?: boolean
  maxWidth?: 'sm' | 'md' | 'lg'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type TooltipProps = TooltipPropsBasic<ArrowProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsTooltip,
  ...{
    // :default [!] System label / Системная метка
    interactive: true,
    maxWidth: 'md'
    // :default [!] System label / Системная метка
  }
}

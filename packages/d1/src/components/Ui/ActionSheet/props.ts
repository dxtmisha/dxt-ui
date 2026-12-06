import { type ActionSheetPropsBasic, defaultsActionSheet } from '@dxtmisha/constructor/ActionSheet'

import type { WindowProps } from '../Window'
import type { BarsProps } from '../Bars'
import type { ActionsProps } from '../Actions'

export const propsValues = {
  // :values [!] System label / Системная метка
  width: ['sm', 'md', 'lg', 'auto']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  width?: 'sm' | 'md' | 'lg' | 'auto'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ActionSheetProps = ActionSheetPropsBasic<
  WindowProps,
  BarsProps,
  ActionsProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsActionSheet,
  windowAttrs: {
    adaptive: 'actionSheet'
  },
  ...{
    // :default [!] System label / Системная метка
    width: 'md'
    // :default [!] System label / Системная метка
  }
}

import { type WidgetGridPropsBasic, defaultsWidgetGrid } from '@dxtmisha/constructor/WidgetGrid'

import type { WidgetProps } from '../Widget'

export const propsValues = {
  // :values [!] System label / Системная метка
  mode: ['auto', 'dense', 'free', 'rows', 'compact']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  editable?: boolean
  mode?: 'auto' | 'dense' | 'free' | 'rows' | 'compact'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type WidgetGridProps = WidgetGridPropsBasic<WidgetProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsWidgetGrid,
  ...{
    // :default [!] System label / Системная метка
    mode: 'auto'
    // :default [!] System label / Системная метка
  }
}

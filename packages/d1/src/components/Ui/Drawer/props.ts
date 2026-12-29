import { type DrawerPropsBasic, defaultsDrawer } from '@dxtmisha/constructor/Drawer'
import type { ActionsProps } from '../Actions'
import type { BarsProps } from '../Bars'
import type { WindowProps } from '../Window'

export const propsValues = {
  // :values [!] System label / Системная метка
  position: ['right', 'left', 'top', 'bottom'],
  width: ['sm', 'md', 'lg', 'full', 'auto']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  position?: 'right' | 'left' | 'top' | 'bottom'
  divider?: boolean
  width?: 'sm' | 'md' | 'lg' | 'full' | 'auto'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type DrawerProps = DrawerPropsBasic<WindowProps, BarsProps, ActionsProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsDrawer,
  ...{
    // :default [!] System label / Системная метка
    position: 'right',
    divider: true,
    width: 'md'
    // :default [!] System label / Системная метка
  }
}

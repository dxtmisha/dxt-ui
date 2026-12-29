import type { ActionsPropsBasic, ActionsPropsInclude } from '../Actions'
import type { BarsPropsBasic, BarsPropsInclude } from '../Bars'
import type { WindowPropsBasic, WindowPropsInclude } from '../Window'

import type { ModelPropsOpen } from '../../types/modelTypes'

/** Drawer design token properties / Свойства дизайн-токенов Drawer */
type DrawerPropsToken = {
  // :type [!] System label / Системная метка
  position?: 'right' | 'left' | 'top' | 'bottom'
  divider?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Drawer component / Базовые свойства компонента Drawer */
export type DrawerPropsBasic<
  Window extends WindowPropsBasic = WindowPropsBasic,
  Bars extends BarsPropsBasic = BarsPropsBasic,
  Actions extends ActionsPropsBasic = ActionsPropsBasic
> = WindowPropsInclude<Window>
  & BarsPropsInclude<Bars>
  & ActionsPropsInclude<Actions>
  & ModelPropsOpen
  & {
    /** Whether the drawer is open / Открыта ли панель Drawer */
    open?: boolean
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type DrawerProps = DrawerPropsBasic & DrawerPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsDrawer = {
  barsBackHide: true,
  ...{
    // :default [!] System label / Системная метка
    position: 'right',
    divider: true
    // :default [!] System label / Системная метка
  }
}

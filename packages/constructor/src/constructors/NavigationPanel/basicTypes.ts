import type { ListRecord } from '@dxtmisha/functional'
import type { NavigationItemPropsBasic } from '../NavigationItem'

/** CSS variable set by the styles on the screens with the compact view / CSS-переменная, задаваемая стилями на экранах с компактным видом */
export const __NAVIGATION_PANEL_COMPACT_NAME = '--sys-navigation-panel-compact'

/** Menu item shared by both views of the panel / Пункт меню, общий для обоих видов панели */
export type NavigationPanelItem<
  Item extends NavigationItemPropsBasic = NavigationItemPropsBasic
> = Item & {
  /** Short label for the compact view / Укороченный текст для компактного вида */
  labelShort?: string
}

/** Menu list of the panel / Список меню панели */
export type NavigationPanelListRecord<
  Item extends NavigationItemPropsBasic = NavigationItemPropsBasic
> = ListRecord<NavigationPanelItem<Item>>

/** Properties of the panel slots / Свойства слотов панели */
export type NavigationPanelSlotProps = {
  /** Whether the compact view is active / Включён ли компактный вид */
  compact: boolean
  /** Name of the open additional menu / Название открытого дополнительного меню */
  menu?: string
  /** Opens the additional menu / Открывает дополнительное меню */
  openMenu: (menu: string) => void
  /** Closes the additional menu / Закрывает дополнительное меню */
  closeMenu: () => void
  /** Switches between the full and compact views / Переключает полный и компактный виды */
  toggle: () => void
  /** Sets the compact or full view / Устанавливает компактный или полный вид */
  setCompact: (compact: boolean) => void
}

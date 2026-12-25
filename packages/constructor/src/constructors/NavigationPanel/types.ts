import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { MotionAxisComponentInclude } from '../MotionAxis'
import type { MotionFadeComponentInclude } from '../MotionFade'
import type { NavigationListComponentInclude } from '../NavigationList'
import type { NavigationRailComponentInclude } from '../NavigationRail'

import type { EventClickEmits } from '../../types/eventClickTypes'
import type { ModelEmitsCompact, ModelEmitsMenu } from '../../types/modelTypes'
import type { NavigationPanelSlotProps } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type NavigationPanelComponents
  = NavigationListComponentInclude
    & NavigationRailComponentInclude
    & MotionAxisComponentInclude
    & MotionFadeComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type NavigationPanelEmits
  = EventClickEmits
    & ModelEmitsCompact
    & ModelEmitsMenu

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface NavigationPanelExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Opens the additional menu / Открывает дополнительное меню */
  openMenu(menu: string): void

  /** Closes the additional menu / Закрывает дополнительное меню */
  closeMenu(): void

  /** Switches between the full and compact views / Переключает полный и компактный виды */
  toggle(): void

  /** Sets the compact or full view / Устанавливает компактный или полный вид */
  setCompact(compact: boolean): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface NavigationPanelSlots {
  /** Content above the menu lists / Содержимое над списками меню */
  header?(props: NavigationPanelSlotProps): any

  /** Content below the menu lists / Содержимое под списками меню */
  footer?(props: NavigationPanelSlotProps): any

  /** Additional menus, the slot name is the value of the menu property / Дополнительные меню, название слота — значение свойства menu */
  [menu: string]: ((props: NavigationPanelSlotProps) => any) | undefined
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type NavigationPanelClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  motionFade: string
  motionAxis: string
  navigationList: string
  navigationRail: string
  view: string
  body: string
  views: string
  list: string
  header: string
  footer: string
  content: string
  top: string
  bottom: string
  menu: string
  menuBody: string
  // :classes [!] System label / Системная метка
}

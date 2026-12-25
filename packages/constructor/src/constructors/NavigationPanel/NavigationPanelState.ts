import { isFunction } from '@dxtmisha/functional'

import type { ModelInclude } from '../../classes/ModelInclude'

import type { NavigationPanelAdaptive } from './NavigationPanelAdaptive'

import type { NavigationPanelSlotProps } from './basicTypes'
import type { NavigationPanelProps } from './props'
import type { NavigationPanelSlots } from './types'

/** Slide name of the main menu lists / Название слайда основных списков меню */
export const NAVIGATION_PANEL_MAIN = 'main'

/** Slide name of the compact view / Название слайда компактного вида */
export const NAVIGATION_PANEL_VIEW_COMPACT = 'compact'

/** Slide name of the full view / Название слайда полного вида */
export const NAVIGATION_PANEL_VIEW_FULL = 'full'

/** Slot names which cannot be used by additional menus / Названия слотов, недоступные дополнительным меню */
const NAVIGATION_PANEL_RESERVED: readonly string[] = ['header', 'footer', NAVIGATION_PANEL_MAIN]

/**
 * State of the panel: the current view and the open additional menu.
 *
 * Состояние панели: текущий вид и открытое дополнительное меню.
 */
export class NavigationPanelState {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param adaptive adaptive view getter / геттер адаптивного вида
   * @param compactModel model of the compact property / модель свойства compact
   * @param menuModel model of the menu property / модель свойства menu
   * @param slots component slots / слоты компонента
   */
  constructor(
    protected readonly props: Readonly<NavigationPanelProps>,
    protected readonly adaptive: () => NavigationPanelAdaptive,
    protected readonly compactModel: () => ModelInclude<boolean>,
    protected readonly menuModel: () => ModelInclude<string | undefined>,
    protected readonly slots?: NavigationPanelSlots
  ) {
  }

  /**
   * Checks whether the compact view is active.
   *
   * Проверяет, включён ли компактный вид.
   * @returns true for the compact view / true для компактного вида
   */
  isCompact(): boolean {
    return Boolean(this.props.compact || this.props.modelCompact || this.adaptive().isCompact())
  }

  /**
   * Checks whether the slot can be shown as an additional menu.
   *
   * Проверяет, может ли слот отображаться как дополнительное меню.
   * @param name slot name / название слота
   * @returns true if the slot is an additional menu / true, если слот является дополнительным меню
   */
  isMenuSlot(name: string): boolean {
    return !NAVIGATION_PANEL_RESERVED.includes(name) && isFunction(this.slots?.[name])
  }

  /**
   * Returns the name of the open additional menu which has a slot.
   *
   * Возвращает название открытого дополнительного меню, для которого есть слот.
   * @returns menu name or undefined / название меню или undefined
   */
  getMenu(): string | undefined {
    const menu = this.props.menu || this.props.modelMenu

    return menu && this.isMenuSlot(menu) ? menu : undefined
  }

  /**
   * Returns the properties passed to the slots.
   *
   * Возвращает свойства, передаваемые в слоты.
   * @returns slot properties / свойства слотов
   */
  getSlotProps(): NavigationPanelSlotProps {
    return {
      compact: this.isCompact(),
      menu: this.getMenu(),
      openMenu: this.openMenu,
      closeMenu: this.closeMenu,
      toggle: this.toggle,
      setCompact: this.setCompact
    }
  }

  /**
   * Returns the slide name of the current view.
   *
   * Возвращает название слайда текущего вида.
   * @returns view name / название вида
   */
  getView(): string {
    return this.isCompact() ? NAVIGATION_PANEL_VIEW_COMPACT : NAVIGATION_PANEL_VIEW_FULL
  }

  /**
   * Requests to set the compact or full view.
   *
   * Запрашивает установку компактного или полного вида.
   * @param compact true for the compact view / true для компактного вида
   */
  readonly setCompact = (compact: boolean): void => {
    this.adaptive().set(compact)
    this.compactModel().emit(compact)
  }

  /**
   * Requests to close the additional menu.
   *
   * Запрашивает закрытие дополнительного меню.
   */
  readonly closeMenu = (): void => {
    this.menuModel().emit(undefined)
  }

  /**
   * Closes the open additional menu by Escape. The key which an inner element has already handled is left to it.
   *
   * Закрывает открытое дополнительное меню по Escape. Клавиша, уже обработанная внутренним элементом, остаётся за ним.
   * @param event keyboard event / событие клавиатуры
   */
  readonly closeMenuByKey = (event: KeyboardEvent): void => {
    if (
      event.key !== 'Escape'
      || event.defaultPrevented
      || event.isComposing
      || !this.getMenu()
    ) {
      return
    }

    event.preventDefault()
    event.stopPropagation()
    this.closeMenu()
  }

  /**
   * Requests to open the additional menu.
   *
   * Запрашивает открытие дополнительного меню.
   * @param menu menu name / название меню
   */
  readonly openMenu = (menu: string): void => {
    this.menuModel().emit(menu)
  }

  /**
   * Requests to switch between the full and compact views.
   *
   * Запрашивает переключение между полным и компактным видами.
   */
  readonly toggle = (): void => {
    this.setCompact(!this.isCompact())
  }
}

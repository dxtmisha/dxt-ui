// ai-none

import type { ListDataRef, NumberOrStringOrBoolean } from '@dxtmisha/functional'

import type { MenuValue } from './MenuValue'

import type { MenuPropsBasic } from './props'

/**
 * Navigation manager for Menu component.
 *
 * Менеджер навигации для компонента Menu.
 */
export class MenuGo {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param data getter returning data manager for list / функция, возвращающая менеджер данных списка
   * @param value getter returning value manager / функция, возвращающая менеджер значений
   */
  constructor(
    protected readonly props: Readonly<MenuPropsBasic>,
    protected readonly data: () => ListDataRef,
    protected readonly value: () => MenuValue
  ) {
  }

  /**
   * Navigates to the previous item in the menu.
   *
   * Переходит к предыдущему элементу меню.
   * @returns value of the previous item or undefined / значение предыдущего элемента или undefined
   */
  readonly previous = (): NumberOrStringOrBoolean | undefined => {
    return this.go(-1)
  }

  /**
   * Navigates to the next item in the menu.
   *
   * Переходит к следующему элементу меню.
   * @returns value of the next item or undefined / значение следующего элемента или undefined
   */
  readonly next = (): NumberOrStringOrBoolean | undefined => {
    return this.go(1)
  }

  /**
   * Returns the step value for navigation.
   *
   * Возвращает значение шага для навигации.
   * @returns step value / значение шага
   */
  protected getStep(): number {
    const step = Number(this.props.step)

    return Number.isFinite(step) && step >= 1 ? Math.trunc(step) : 1
  }

  /**
   * Navigates through the menu items by the specified direction.
   *
   * Перемещается по элементам меню в указанном направлении.
   * @param direction direction multiplier (-1 for previous, 1 for next) / множитель направления (-1 для предыдущего, 1 для следующего)
   * @returns value of the selected item or undefined / значение выбранного элемента или undefined
   */
  protected go(direction: number): NumberOrStringOrBoolean | undefined {
    const value = this.data().getSelectedByStep(this.getStep() * direction)

    if (value !== undefined) {
      this.value().setValue(value, true)
    }

    return value
  }
}

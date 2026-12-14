// ai-none

import { ref } from 'vue'
import { isFilledOrNumber, isFunction } from '@dxtmisha/functional'

import type { TooltipSlots } from './types'
import type { TooltipProps } from './props'

/**
 * Class for working with display statuses.
 *
 * Класс для работы со статусами отображения.
 */
export class TooltipStatus {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param slots object for working with slots / объект для работы со слотами
   */
  constructor(
    protected readonly props: Readonly<TooltipProps>,
    protected readonly slots?: TooltipSlots
  ) {
  }

  /** Reactive state for open / Реактивное состояние открытия */
  readonly open = ref(false)
  /** Reactive state for display / Реактивное состояние показа */
  readonly show = ref(false)
  /** Reactive state for preparation / Реактивное состояние подготовки */
  readonly preparation = ref(false)

  /**
   * Checks if the arrow needs to be displayed.
   *
   * Проверяет, нужно ли отображать стрелку.
   * @returns true if the arrow needs to be displayed / true, если стрелку нужно отобразить
   */
  isArrow(): boolean {
    return Boolean(this.props.arrowShow && this.preparation.value)
  }

  /**
   * Checks if the current status matches the selected one.
   *
   * Проверяет, соответствует ли текущий статус выбранному.
   * @param open the value of the current state / значение текущего состояния
   * @returns true if the current status matches / true, если текущий статус совпадает
   */
  isMatch(open: boolean): boolean {
    return this.open.value === open
  }

  /**
   * Checks if the element needs to be displayed.
   *
   * Проверяет, нужно ли отображать элемент.
   * @returns true if the element needs to be displayed / true, если элемент нужно отобразить
   */
  isShow(): boolean {
    return Boolean(this.show.value || this.open.value || this.props.inDom) && this.isText()
  }

  /**
   * Checks if there is text to display.
   *
   * Проверяет, есть ли текст для отображения.
   * @returns true if there is text to display / true, если есть текст для отображения
   */
  isText(): boolean {
    return (
      !this.props.disabled
      && Boolean(
        isFilledOrNumber(this.props.label)
        || isFilledOrNumber(this.props.description)
        || (
          this.slots
          && (
            isFunction(this.slots.default)
            || isFunction(this.slots.description)
            || isFunction(this.slots.body)
          )
        )
      )
    )
  }

  /**
   * Changes the open state.
   *
   * Изменяет состояние открытия.
   * @param open the value of the current state / значение текущего состояния
   */
  setOpen(open: boolean): void {
    this.open.value = open
  }

  /**
   * Changes the preparation status.
   *
   * Изменяет статус подготовки.
   * @param preparation the value of the current state / значение текущего состояния
   */
  setPreparation(preparation: boolean): void {
    this.preparation.value = preparation
  }

  /**
   * Changes the display state.
   *
   * Изменяет состояние показа.
   * @param show the value of the current state / значение текущего состояния
   */
  setShow(show: boolean): void {
    this.show.value = show
  }
}

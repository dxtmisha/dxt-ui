// ai-none

import { ref } from 'vue'

/**
 * Class for storing and working with the transition symbol for the active group.
 *
 * Класс для хранения и работы с символом перехода для активной группы.
 */
export class MaskRubberTransition {
  /** Transition symbol value / Значение символа перехода */
  readonly item = ref<string>('')

  /**
   * Checks if a transition symbol is set.
   *
   * Проверяет, установлен ли символ перехода.
   * @returns true if a transition symbol is active / true, если установлен символ перехода
   */
  is(): boolean {
    return this.item.value !== ''
  }

  /**
   * Checks if provided char equals current transition symbol.
   *
   * Проверяет, совпадает ли символ с текущим символом перехода.
   * @param char candidate char / проверяемый символ
   * @returns true if candidate matches active transition symbol / true, если символ совпадает с текущим символом перехода
   */
  isChar(char: string): boolean {
    return this.item.value === char
  }

  /**
   * Sets new transition symbol.
   *
   * Устанавливает новый символ перехода.
   * @param char transition symbol / символ перехода
   * @returns current instance / текущий экземпляр
   */
  set(char: string): this {
    this.item.value = char
    return this
  }

  /**
   * Resets transition symbol to empty.
   *
   * Сбрасывает символ перехода в пустой.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    return this.set('')
  }
}

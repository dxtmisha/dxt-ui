// ai-none

import { computed, ref } from 'vue'
import { DesignLifecycleDelayAbstract, isString } from '@dxtmisha/functional'

import type { ListProps } from './props'

/** Default delay in milliseconds before resetting character search buffer / Задержка по умолчанию (мс) перед сбросом буфера символьного поиска */
const LIST_SEARCH_RESET_DELAY_MS = 2000

/**
 * Class for working with search.
 *
 * Класс для работы с поиском.
 */
export class ListSearch extends DesignLifecycleDelayAbstract {
  /** Search item value / Элемент значения поиска */
  readonly item = ref<string>()

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   */
  constructor(
    protected readonly props: Readonly<ListProps>
  ) {
    super()
  }

  /** Current search string / Текущая строка поиска */
  readonly highlight = computed<string | undefined>(() => this.item.value ?? this.props.highlight)

  /**
   * Checks if search is enabled.
   *
   * Проверяет, включен ли поиск.
   * @returns true if search is enabled, false otherwise / true, если поиск включен, иначе false
   */
  is(): boolean {
    return Boolean(this.highlight.value?.trim())
  }

  /**
   * Sets the search string.
   *
   * Устанавливает строку поиска.
   * @param value new value / новое значение
   */
  set(value?: unknown): void {
    const data = this.getValue(value)

    if (this.item.value !== data) {
      this.item.value = data
    }
  }

  /**
   * Adds a new character to the search.
   *
   * Добавляет новый символ к поиску.
   * @param char new character / новый символ
   */
  add(char: string): void {
    this.addChar(char)
      .makeReset()
  }

  /**
   * Resets the search string.
   *
   * Сбрасывает строку поиска.
   * @returns this instance / этот экземпляр
   */
  reset(): this {
    this.stopTimeout()
    this.set()
    return this
  }

  /** Cleanup lifecycle resources on unmount / Очистка ресурсов жизненного цикла при размонтировании */
  override readonly onUnmounted = (): void => {
    this.stopTimeout()
  }

  /**
   * Returns a processed value.
   *
   * Возвращает обработанное значение.
   * @param value source value / исходное значение
   * @returns processed value or undefined / обработанное значение или undefined
   */
  protected getValue(value?: unknown): string | undefined {
    if (isString(value)) {
      const trimmed = value.trim()

      if (trimmed.length > 0) {
        return trimmed
      }
    }

    return undefined
  }

  /**
   * Appends a character to the search string.
   *
   * Добавляет символ к строке поиска.
   * @param char new character / новый символ
   * @returns this instance / этот экземпляр
   */
  protected addChar(char: string): this {
    if (
      this.item.value
      && this.hasTimeout()
    ) {
      this.item.value += char
    } else {
      this.item.value = char
    }

    return this
  }

  /**
   * Schedules reset to the initial state after a delay.
   *
   * Планирует сброс к исходному состоянию после задержки.
   * @returns this instance / этот экземпляр
   */
  protected makeReset(): this {
    this.startTimeout(() => {}, LIST_SEARCH_RESET_DELAY_MS)

    return this
  }
}

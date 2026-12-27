import { ref } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleDelayAbstract,
  isFilledOrNumber,
  writeClipboardData
} from '@dxtmisha/functional'

import type { SnippetProps } from './props'
import type { SnippetEmits } from './types'

/**
 * Copies the value of Snippet and keeps the copied state.
 *
 * Копирует значение Snippet и хранит состояние копирования.
 */
export class SnippetEvent extends DesignLifecycleDelayAbstract {
  /** Reactive value that has just been copied / Реактивное только что скопированное значение */
  readonly copied = ref<string>()

  /** Reactive number of successful copies / Реактивное количество успешных копирований */
  readonly count = ref<number>(0)

  /** Unmounted flag to prevent post-unmount updates / Флаг размонтирования для предотвращения обновлений после размонтирования */
  protected unmounted: boolean = false

  /**
   * Constructor for initializing SnippetEvent.
   *
   * Конструктор для инициализации SnippetEvent.
   * @param props input data / входные данные
   * @param emits callback function triggered on events / функция обратного вызова при событиях
   */
  constructor(
    protected readonly props: Readonly<SnippetProps>,
    protected readonly emits?: ConstrEmit<SnippetEmits>
  ) {
    super()
  }

  /**
   * Checks whether the copied state is active. The state belongs to the copied value,
   * so it is turned off as soon as the value changes.
   *
   * Проверяет, активно ли состояние копирования. Состояние принадлежит скопированному значению,
   * поэтому оно выключается, как только значение меняется.
   * @returns true if the current value has just been copied / true, если текущее значение только что скопировано
   */
  isCopied(): boolean {
    return this.copied.value !== undefined && this.copied.value === this.getValue()
  }

  /**
   * Returns the number of successful copies.
   *
   * Возвращает количество успешных копирований.
   * @returns number of copies / количество копирований
   */
  getCount(): number {
    return this.count.value
  }

  /**
   * Copies the value to the clipboard.
   *
   * Копирует значение в буфер обмена.
   * @returns promise resolved after copying / промис, выполняющийся после копирования
   */
  readonly copy = async (): Promise<void> => {
    const value = this.getValue()

    if (
      this.unmounted
      || value === undefined
    ) {
      return
    }

    if (
      await writeClipboardData(value)
      && !this.unmounted
    ) {
      this.toCopied(value)
    }
  }

  /**
   * Resets the unmounted flag on mount.
   *
   * Сбрасывает флаг размонтирования при монтировании.
   */
  override readonly onMounted = (): void => {
    this.unmounted = false
  }

  /**
   * Blocks further updates on unmount. The pending timeout is cleared by `stopAll`.
   *
   * Блокирует дальнейшие обновления при размонтировании. Ожидающий таймер очищается методом `stopAll`.
   */
  override readonly onUnmounted = (): void => {
    this.unmounted = true
  }

  /**
   * Returns the value to be copied.
   *
   * Возвращает значение для копирования.
   * @returns value as a string or undefined if it is empty / значение строкой или undefined, если оно пустое
   */
  protected getValue(): string | undefined {
    return isFilledOrNumber(this.props.value) ? String(this.props.value) : undefined
  }

  /**
   * Enables the copied state for a limited time and reports the copied value.
   *
   * Включает состояние копирования на ограниченное время и сообщает о скопированном значении.
   * @param value copied value / скопированное значение
   */
  protected toCopied(value: string): void {
    this.copied.value = value
    this.count.value++
    this.emits?.('copy', value)

    this.startTimeout(() => {
      this.copied.value = undefined
    }, this.props.delayHide)
  }
}

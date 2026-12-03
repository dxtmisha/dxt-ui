// ai-none

import { DesignLifecycleAbstract, isString } from '@dxtmisha/functional'
import type { DraggableWrapperProps } from './props'

/** Default drag start delay in milliseconds / Задержка начала перетаскивания по умолчанию в миллисекундах */
const DEFAULT_DELAY = 640

/**
 * Helper class for managing the start delay timeout of draggable sorting.
 *
 * Вспомогательный класс для управления таймером задержки начала перетаскивания.
 */
export class DraggableWrapperDelay extends DesignLifecycleAbstract {
  /** Active delay timeout timer / Активный таймер задержки */
  protected timeout?: ReturnType<typeof setTimeout>

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   */
  constructor(
    protected readonly props: Readonly<DraggableWrapperProps>
  ) {
    super()
  }

  /** Callback after component unmounting / Обработчик после демонтирования компонента */
  override readonly onUnmounted = (): void => {
    this.stop()
  }

  /**
   * Returns the drag delay value.
   *
   * Возвращает значение задержки перетаскивания.
   * @returns delay in milliseconds / задержка в миллисекундах
   */
  get delay(): number {
    const value = this.props.delay

    if (
      value === undefined
      || (isString(value) && value.trim() === '')
    ) {
      return DEFAULT_DELAY
    }

    const parsed = Number(value)
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : DEFAULT_DELAY
  }

  /**
   * Checks if a delay timeout is currently active.
   *
   * Проверяет, активен ли в данный момент таймер задержки.
   * @returns check result / результат проверки
   */
  is(): boolean {
    return this.timeout !== undefined
  }

  /**
   * Starts the delay timeout for drag-and-drop initiation.
   *
   * Запускает таймер задержки для начала перетаскивания.
   * @param callback function to execute after the delay / функция для выполнения после задержки
   */
  start(callback: () => void): void {
    this.stop()
    this.timeout = setTimeout(() => {
      this.timeout = undefined
      callback()
    }, this.delay)
  }

  /**
   * Stops/clears the delay timeout if it is active.
   *
   * Останавливает/очищает таймер задержки, если он активен.
   * @returns true if an active timer was stopped / true, если активный таймер был остановлен
   */
  stop(): boolean {
    if (this.timeout !== undefined) {
      clearTimeout(this.timeout)
      this.timeout = undefined

      return true
    }

    return false
  }
}

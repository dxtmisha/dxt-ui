// ai-none

import { DesignLifecycleDelayAbstract, isString } from '@dxtmisha/functional'
import type { DraggableWrapperProps } from './props'

/** Default drag start delay in milliseconds / Задержка начала перетаскивания по умолчанию в миллисекундах */
const DEFAULT_DELAY = 640

/**
 * Helper class for managing the start delay timeout of draggable sorting.
 * Extends `DesignLifecycleDelayAbstract` to resolve `props.delay` with fallback to `DEFAULT_DELAY`
 * and ensure automatic timer cancellation on unmount.
 *
 * Вспомогательный класс для управления таймером задержки начала перетаскивания.
 * Наследует `DesignLifecycleDelayAbstract`, вычисляет задержку из `props.delay` с откатом к `DEFAULT_DELAY`
 * и гарантирует автоматическую отмену таймера при размонтировании.
 */
export class DraggableWrapperDelay extends DesignLifecycleDelayAbstract {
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
    let parsed: number | undefined

    if (typeof value === 'number') {
      parsed = value
    } else if (isString(value)) {
      const trimmed = value.trim()

      if (trimmed !== '') {
        parsed = Number(trimmed)
      }
    }

    return parsed !== undefined && Number.isFinite(parsed) && parsed >= 0
      ? parsed
      : DEFAULT_DELAY
  }

  /**
   * Checks if a delay timeout is currently active.
   *
   * Проверяет, активен ли в данный момент таймер задержки.
   * @returns check result / результат проверки
   */
  is(): boolean {
    return this.hasTimeout()
  }

  /**
   * Starts the delay timeout for drag-and-drop initiation.
   *
   * Запускает таймер задержки для начала перетаскивания.
   * @param callback function to execute after the delay / функция для выполнения после задержки
   */
  start(callback: () => void): void {
    this.startTimeout(callback, this.delay)
  }

  /**
   * Stops/clears the delay timeout if it is active.
   *
   * Останавливает/очищает таймер задержки, если он активен.
   * @returns true if an active timer was stopped / true, если активный таймер был остановлен
   */
  stop(): boolean {
    if (this.hasTimeout()) {
      this.stopTimeout()

      return true
    }

    return false
  }
}

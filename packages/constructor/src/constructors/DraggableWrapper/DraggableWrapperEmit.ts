// ai-none

import {
  type ConstrEmit,
  DesignLifecycleDelayAbstract
} from '@dxtmisha/functional'

import type { DraggableWrapperClient } from './DraggableWrapperClient'
import type { DraggableWrapperItem } from './DraggableWrapperItem'
import type { DraggableWrapperSquare } from './DraggableWrapperSquare'

import type { DraggableWrapperEventParameters } from './basicTypes'
import type { DraggableWrapperEmits } from './types'

/** Delay before emitting drop/position event in milliseconds / Задержка перед генерацией события сброса/позиции в миллисекундах */
const EMIT_DELAY = 240

/**
 * Class for handling drag-and-drop events emission.
 *
 * Класс для обработки отправки событий перетаскивания.
 */
export class DraggableWrapperEmit extends DesignLifecycleDelayAbstract {
  /** Pending deferred emission callback / Ожидающий отложенный колбэк отправки события */
  protected pendingCallback?: () => void

  /**
   * Constructor.
   *
   * Конструктор.
   * @param client client coordinates manager factory / фабрика менеджера клиентских координат
   * @param item item helper instance factory / фабрика экземпляра помощника по элементам
   * @param square square placeholder manager factory / фабрика менеджера элемента-заполнителя
   * @param emits callback function triggered on events / функция обратного вызова, запускаемая при событиях
   */
  constructor(
    protected readonly client: () => DraggableWrapperClient,
    protected readonly item: () => DraggableWrapperItem,
    protected readonly square: () => DraggableWrapperSquare,
    protected readonly emits?: ConstrEmit<DraggableWrapperEmits>
  ) {
    super()
  }

  /**
   * Synchronously flushes any pending deferred event emission.
   *
   * Синхронно выполняет ожидающую отложенную отправку события.
   */
  flush(): void {
    const callback = this.pendingCallback

    if (callback) {
      this.stopTimeout()
      callback()
    }
  }

  /**
   * Triggers drop and position change events.
   *
   * Вызывает события сброса и изменения положения.
   */
  on(): void {
    const item = this.item()
    const activeElement = item.getActive().get()
    const goElement = item.getGo().get()

    if (
      activeElement
      && goElement
    ) {
      const valueActive = activeElement.dataset?.value
      const valueGo = goElement.dataset?.value
      const isDrop = this.client().hasDrop()

      const parameters: DraggableWrapperEventParameters = {
        active: activeElement,
        selection: item.getSelection().get(),
        to: goElement,

        value: [valueActive, valueGo],
        valueActive,
        valueSelection: item.getValues(),
        valueTo: valueGo,

        before: this.square().isBefore()
      }

      const callback = (): void => {
        this.pendingCallback = undefined

        if (isDrop) {
          this.emits?.('drop', parameters)
        } else {
          this.emits?.('position', parameters)
        }
      }

      this.pendingCallback = callback
      this.startTimeout(callback, EMIT_DELAY)
    }
  }

  /**
   * Clears pending scheduled event emission timer upon component unmounting.
   *
   * Очищает ожидающий таймер отложенной генерации события при демонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stop()
  }

  /**
   * Clears any pending scheduled event emission timer.
   *
   * Очищает ожидающий таймер отложенной генерации события.
   */
  stop(): void {
    this.pendingCallback = undefined
    this.stopTimeout()
  }

  /**
   * Clears pending deferred emission callback along with all lifecycle timers and watchers.
   *
   * Очищает ожидающий колбэк отложенной отправки вместе со всеми таймерами и наблюдателями жизненного цикла.
   * @returns current instance / текущий экземпляр
   */
  override stopAll(): this {
    this.pendingCallback = undefined
    return super.stopAll()
  }
}

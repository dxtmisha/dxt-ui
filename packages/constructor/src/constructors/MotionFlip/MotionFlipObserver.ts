// ai-none

import { watch } from 'vue'
import {
  DesignLifecycleAbstract,
  EventItem,
  isDomRuntime
} from '@dxtmisha/functional'

import type { MotionFlipAction } from './MotionFlipAction'
import type { MotionFlipElement } from './MotionFlipElement'
import type { MotionFlipItems } from './MotionFlipItems'
import type { MotionFlipProps } from './props'

/**
 * Class for managing DOM mutation and resize observations to auto-trigger and keep FLIP animations synchronized.
 * Watches reactive `auto`, `disabled`, and container element changes, observes `childList` mutations plus container/window resizes, and disconnects cleanly on unmount.
 *
 * Класс для управления наблюдением за мутациями DOM и изменением размеров для автоматического запуска и синхронизации FLIP-анимаций.
 * Отслеживает реактивные изменения `auto`, `disabled` и элемента-контейнера, наблюдает за мутациями `childList`, а также изменением размеров контейнера/окна, и корректно отключается при размонтировании.
 */
export class MotionFlipObserver extends DesignLifecycleAbstract {
  /** Whether the initial ResizeObserver notification has already been processed / Было ли уже обработано первичное уведомление ResizeObserver */
  protected isResizeInitialized = false

  /** Mutation observer instance / Экземпляр наблюдателя за мутациями */
  protected observer?: MutationObserver

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param action action controller getter / геттер контроллера действий
   * @param elementManager element manager getter / геттер менеджера элемента
   * @param items item list controller getter / геттер контроллера списка элементов
   * @param isActive optional active animation predicate getter / необязательный геттер проверки активности анимации
   */
  constructor(
    protected readonly props: Readonly<MotionFlipProps>,
    protected readonly action: () => MotionFlipAction,
    protected readonly elementManager: () => MotionFlipElement,
    protected readonly items: () => MotionFlipItems,
    protected readonly isActive?: () => boolean
  ) {
    super()
  }

  /**
   * Checks whether automatic DOM mutation observation should be enabled.
   *
   * Проверяет, должно ли быть включено автоматическое наблюдение за мутациями DOM.
   * @param props component properties / свойства компонента
   * @returns true if automatic observation is active / true, если автоматическое наблюдение активно
   */
  static is(props?: Readonly<MotionFlipProps>): boolean {
    return Boolean(props?.auto && !props?.disabled)
  }

  /**
   * Starts mutation observation and reactive watchers when component mounts.
   *
   * Запускает наблюдение за мутациями и реактивные наблюдатели при монтировании компонента.
   */
  override readonly onMounted = (): void => {
    this.update()

    this.stopWatch()
    this.registerWatch(
      watch(
        [
          () => this.props.auto,
          () => this.props.disabled,
          () => this.elementManager().getElement()
        ],
        this.update
      )
    )
  }

  /**
   * Disconnects mutation observer and stops watchers when component unmounts.
   *
   * Отключает наблюдатель мутаций и останавливает наблюдатели при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.stop()
  }

  /**
   * Updates observer state based on auto property, disabled state, and element availability.
   *
   * Обновляет состояние наблюдателя в зависимости от свойства auto, состояния disabled и доступности элемента.
   */
  protected readonly update = (): void => {
    if (MotionFlipObserver.is(this.props)) {
      this.start()
    } else {
      this.stop()
    }
  }

  /**
   * Container resize observer handler skipping redundant initial mount notifications when container dimensions did not change.
   *
   * Обработчик наблюдателя изменения размера контейнера, пропускающий избыточное первичное уведомление при неизменных размерах контейнера.
   */
  protected readonly onElementResize = (): void => {
    if (!this.isResizeInitialized) {
      this.isResizeInitialized = true

      if (!this.elementManager().hasSizeChanged()) {
        return
      }
    }

    this.onResize()
  }

  /**
   * Mutation event handler for DOM changes, ignoring mutations caused by an active manual update callback.
   *
   * Обработчик событий мутации для изменений DOM, игнорирующий мутации, вызванные активным ручным колбэком update.
   */
  protected readonly onMutation = (): void => {
    const action = this.action()

    if (action.isUpdate()) {
      this.takeRecords()
      return
    }

    if (action.isEnable()) {
      action.go()
      this.takeRecords()
    }
  }

  /**
   * Coalesces container and window resize events into a single animation frame to refresh baseline item geometry when idle.
   *
   * Объединяет события изменения размера контейнера и окна в один кадр анимации для обновления исходной геометрии элементов в простое.
   */
  protected readonly onResize = (): void => {
    if (this.isActive?.()) {
      return
    }

    this.startAnimationFrame(() => {
      if (!this.isActive?.()) {
        this.items().initOriginalSize()
      }
    })
  }

  /**
   * Starts DOM mutation and resize observation on target element.
   *
   * Запускает наблюдение за мутациями DOM и изменением размеров на целевом элементе.
   */
  protected start(): void {
    this.stop()

    const element = this.elementManager().getElement()

    if (element && typeof MutationObserver !== 'undefined') {
      this.items().init()

      this.observer = new MutationObserver(this.onMutation)
      this.observer.observe(element, {
        childList: true
      })

      this.startResize(element)
    }
  }

  /**
   * Starts container ResizeObserver and passive window resize listeners.
   *
   * Запускает ResizeObserver контейнера и пассивный слушатель изменения размера окна.
   * @param element observed container HTML element / наблюдаемый HTML-элемент контейнера
   */
  protected startResize(element: HTMLElement): void {
    this.isResizeInitialized = false

    this.registerEventItem(
      'elementResize',
      () => new EventItem<HTMLElement, Event>(element, 'resize', this.onElementResize),
      true
    )

    if (isDomRuntime()) {
      this.registerEventItem(
        'windowResize',
        () => new EventItem(window, 'resize', this.onResize, { passive: true })
          .setElementControl(element),
        true
      )
    }
  }

  /**
   * Stops DOM mutation and resize observation and cancels pending frames.
   *
   * Останавливает наблюдение за мутациями DOM и изменением размеров и отменяет ожидающие кадры.
   */
  protected stop(): void {
    this.stopAnimationFrame()
    this.removeEventItem('elementResize', 'windowResize')
    this.isResizeInitialized = false

    if (this.observer) {
      this.observer.disconnect()
      this.observer = undefined
    }
  }

  /**
   * Drains and discards any pending mutation records from the observer.
   *
   * Извлекает и сбрасывает все ожидающие записи мутаций из наблюдателя.
   */
  protected takeRecords(): void {
    this.observer?.takeRecords()
  }
}

// ai-none

import {
  type ConstrBind,
  DesignLifecycleAbstract,
  getMouseClient,
  isDomRuntime
} from '@dxtmisha/functional'
import type { ImageCoordinator } from '@dxtmisha/functional-basic'

import type { DraggableWrapperClassesData } from './DraggableWrapperClassesData'
import type { DraggableWrapperClient } from './DraggableWrapperClient'
import type { DraggableWrapperDelay } from './DraggableWrapperDelay'
import type { DraggableWrapperItem } from './DraggableWrapperItem'
import type { DraggableWrapperPosition } from './DraggableWrapperPosition'
import type { DraggableWrapperSelection } from './DraggableWrapperSelection'
import type { DraggableWrapperSquare } from './DraggableWrapperSquare'

import type { DraggableWrapperProps } from './props'

/** Minimum pointer travel in pixels before treating a gesture as a drag / Минимальное смещение указателя в пикселях для распознавания перетаскивания */
const DRAG_THRESHOLD = 4

/** Maximum fallback wait in milliseconds when return transitionend does not fire / Максимальное время ожидания фолбэка в миллисекундах, если transitionend возврата не сработал */
const RETURN_FALLBACK_DELAY = 350

/** Event types that terminate an active drag gesture / Типы событий, завершающие активный жест перетаскивания */
const END_EVENTS = /* #__PURE__ */ new Set([
  'mouseup',
  'contextmenu',
  'blur',
  'touchend',
  'touchcancel'
])

/**
 * Class managing draggable event validation and filters.
 *
 * Класс, управляющий валидацией и фильтрами событий перетаскивания.
 */
export class DraggableWrapperEvents extends DesignLifecycleAbstract {
  /** Active listener flag / Флаг активности слушателей */
  protected isListeners = false

  /** Active drag or return transition flag / Флаг активного перетаскивания или перехода возврата */
  protected hasActiveDrag = false

  /** Whether pointer moved past drag threshold while an item drag was active / Сместился ли указатель за порог во время активного перетаскивания элемента */
  protected hasDragged = false

  /** Pointer coordinates recorded on mousedown / Координаты указателя, зафиксированные при mousedown */
  protected startClient?: ImageCoordinator

  /** Pending timer clearing the post-drag synthetic click suppressor / Таймер снятия подавления синтетического клика после перетаскивания */
  protected clickSuppressTimer?: ReturnType<typeof setTimeout>

  /** Fallback timer finishing return state if transitionend is skipped / Резервный таймер завершения возврата, если transitionend был пропущен */
  protected returnFallbackTimer?: ReturnType<typeof setTimeout>

  /** Animation frame ID monitoring external class overwrite during return / Идентификатор кадра анимации для проверки перезаписи классов во время возврата */
  protected returnCheckFrame?: number

  /** Latest pointer coordinates queued for the next animation frame / Последние координаты указателя в очереди на следующий кадр анимации */
  protected pendingClient?: ImageCoordinator

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param classes classes helper instance factory / фабрика экземпляра помощника по классам
   * @param client client coordinates manager factory / фабрика менеджера клиентских координат
   * @param delay drag start delay helper factory / фабрика вспомогательного класса задержки начала перетаскивания
   * @param item item helper instance factory / фабрика экземпляра помощника по элементам
   * @param position coordinate position helper factory / фабрика вспомогательного класса позиционирования
   * @param selection multiselection helper factory / фабрика вспомогательного класса множественного выбора
   * @param square square placeholder manager factory / фабрика менеджера элемента-заполнителя
   */
  constructor(
    protected readonly props: Readonly<DraggableWrapperProps>,
    protected readonly classes: () => DraggableWrapperClassesData,
    protected readonly client: () => DraggableWrapperClient,
    protected readonly delay: () => DraggableWrapperDelay,
    protected readonly item: () => DraggableWrapperItem,
    protected readonly position: () => DraggableWrapperPosition,
    protected readonly selection: () => DraggableWrapperSelection,
    protected readonly square: () => DraggableWrapperSquare
  ) {
    super()
  }

  /**
   * Returns bound attributes for the element.
   *
   * Возвращает привязанные атрибуты для элемента.
   * @returns element binding properties / свойства привязки элемента
   */
  get binds(): ConstrBind {
    return {
      onMousedown: this.onMousedown,
      onTouchstart: this.onMousedown,
      onTransitionend: this.onTransitionend
    }
  }

  /**
   * Checks if the event is a drag end event.
   *
   * Проверяет, является ли событие событием окончания перетаскивания.
   * @param event event object / объект события
   * @returns check result / результат проверки
   */
  isEnd(event: Event): boolean {
    return END_EVENTS.has(event.type)
  }

  /**
   * Checks if no mouse buttons are pressed during a mouse event.
   *
   * Проверяет, не нажата ли ни одна кнопка мыши во время события мыши.
   * @param event event object / объект события
   * @returns check result / результат проверки
   */
  isNoButtons(event: Event): boolean {
    return event instanceof MouseEvent && event.buttons === 0
  }

  /**
   * Bound start event listener.
   *
   * Привязанный слушатель события запуска.
   * @param event drag event / событие перетаскивания
   */
  readonly onMousedown = (
    event: MouseEvent | TouchEvent
  ): void => {
    if (
      this.props.disabled
      || (event instanceof MouseEvent && event.button !== 0)
    ) {
      return
    }

    const item = this.classes().findClick(event.target)

    if (!item) {
      return
    }

    event.stopPropagation()

    if (event.cancelable) {
      event.preventDefault()
    }

    if (isDomRuntime()) {
      window.getSelection()?.removeAllRanges()
    }

    this.cancelMoveFrame()
    this.clearClickSuppress()
    this.clearReturnFallback()
    this.position().finalize?.()

    const startClient = getMouseClient(event)

    this.hasDragged = false
    this.startClient = startClient
    this.hasActiveDrag = true
    this.item().getFocus().set(item)

    this.delay().start(() => {
      this.client().prepare(item, startClient)
      this.item().getActive().prepare(item, startClient)
      this.square().prepare(item)
      this.selection().prepare()
    })

    this.addListeners()
  }

  /**
   * Bound transitionend event listener.
   *
   * Привязанный слушатель события завершения перехода.
   * @param event transition event / событие перехода
   */
  readonly onTransitionend = (event: TransitionEvent): void => {
    if (
      event.propertyName === 'transform'
      || event.propertyName === 'left'
    ) {
      this.clearReturnFallback()
      this.position().reset()

      if (!this.item().getActive().is()) {
        this.hasActiveDrag = false
      }
    }
  }

  /**
   * Callback after component unmounting.
   *
   * Обработчик после демонтирования компонента.
   */
  override readonly onUnmounted = (): void => {
    this.cancelMoveFrame()
    this.clearClickSuppress()
    this.clearReturnFallback()
    this.hasDragged = false
    this.startClient = undefined

    if (
      this.isListeners
      || this.hasActiveDrag
    ) {
      this.delay()?.stop()
      this.selection()?.stop()

      const position = this.position()

      if (position) {
        position.abort()
      } else {
        const activeElement = this.item()?.getActive()?.get()

        if (activeElement) {
          const list = this.classes().getList()

          activeElement.classList.remove(
            list.active,
            list.selection,
            list.selectionMore,
            list.return
          )
        }

        this.square()?.reset()
        this.item()?.reset()
        this.client()?.reset()
      }

      this.removeListeners()
      this.hasActiveDrag = false
    }
  }

  /**
   * Binds window drag event listeners.
   *
   * Добавляет слушатели событий перетаскивания к окну.
   */
  protected addListeners(): void {
    this.isListeners = true

    if (isDomRuntime()) {
      window.addEventListener('mousemove', this.handleMove)
      window.addEventListener('mouseup', this.handleMove)
      window.addEventListener('contextmenu', this.handleMove)
      window.addEventListener('blur', this.handleMove)
      window.addEventListener('touchmove', this.handleMove, { passive: false })
      window.addEventListener('touchend', this.handleMove, { passive: false })
      window.addEventListener('touchcancel', this.handleMove, { passive: false })
    }
  }

  /**
   * Unbinds window drag event listeners.
   *
   * Удаляет слушатели событий перетаскивания окна.
   */
  protected removeListeners(): void {
    this.isListeners = false

    if (isDomRuntime()) {
      window.removeEventListener('mousemove', this.handleMove)
      window.removeEventListener('mouseup', this.handleMove)
      window.removeEventListener('contextmenu', this.handleMove)
      window.removeEventListener('blur', this.handleMove)
      window.removeEventListener('touchmove', this.handleMove)
      window.removeEventListener('touchend', this.handleMove)
      window.removeEventListener('touchcancel', this.handleMove)
    }
  }

  /**
   * Cancels any pending animation frame without applying queued coordinates.
   *
   * Отменяет ожидающий кадр анимации без применения накопленных координат.
   */
  protected cancelMoveFrame(): void {
    this.stopAnimationFrame()
    this.pendingClient = undefined
  }

  /**
   * Removes any active post-drag click suppressor listener and timer.
   *
   * Удаляет активный слушатель и таймер подавления клика после перетаскивания.
   */
  protected clearClickSuppress(): void {
    if (this.clickSuppressTimer === undefined) {
      return
    }

    clearTimeout(this.clickSuppressTimer)
    this.clickSuppressTimer = undefined

    if (isDomRuntime()) {
      window.removeEventListener('click', this.onSuppressClick, true)
    }
  }

  /**
   * Clears any pending return transition fallback timer and animation frame check.
   *
   * Очищает ожидающий резервный таймер и проверку кадра анимации перехода возврата.
   */
  protected clearReturnFallback(): void {
    if (this.returnCheckFrame !== undefined) {
      if (typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(this.returnCheckFrame)
      }

      this.returnCheckFrame = undefined
    }

    if (this.returnFallbackTimer !== undefined) {
      clearTimeout(this.returnFallbackTimer)
      this.returnFallbackTimer = undefined
    }
  }

  /**
   * Flushes queued pointer coordinates to client and position helpers.
   *
   * Применяет отложенные координаты указателя к помощникам клиента и позиционирования.
   */
  protected readonly flushMove = (): void => {
    const client = this.pendingClient
    this.pendingClient = undefined

    if (
      client
      && this.item().getActive().is()
    ) {
      this.client().move(client)
      this.position().update(client)
    }
  }

  /**
   * Cancels pending animation frame and synchronously applies the last queued coordinates.
   *
   * Отменяет ожидающий кадр анимации и синхронно применяет последние накопленные координаты.
   */
  protected flushPendingMove(): void {
    if (this.animationFrameStops?.length) {
      this.stopAnimationFrame()
      this.flushMove()
    }
  }

  /**
   * Move event helper.
   *
   * Вспомогательный метод для перемещения.
   * @param event move event / событие перемещения
   */
  protected readonly handleMove = (event: MouseEvent | TouchEvent | Event): void => {
    if (
      this.isEnd(event)
      || this.isNoButtons(event)
    ) {
      this.stop()
      return
    }

    if (
      this.item().getActive().is()
    ) {
      event.stopPropagation()

      const client = getMouseClient(event as MouseEvent | TouchEvent)

      if (
        !this.hasDragged
        && (
          Boolean(this.item().getGo?.().is())
          || (
            this.startClient !== undefined
            && Math.hypot(client.x - this.startClient.x, client.y - this.startClient.y) >= DRAG_THRESHOLD
          )
        )
      ) {
        this.hasDragged = true
      }

      this.scheduleMove(client)
    } else {
      const item = this.classes().findClick(event.target)

      if (
        !item
        || item !== this.item().getFocus().get()
      ) {
        this.stop()
      }
    }
  }

  /**
   * Suppresses the trailing synthetic click event emitted immediately after a drag gesture.
   *
   * Подавляет синтетическое событие click, возникающее сразу после завершения перетаскивания.
   * @param event click event / событие клика
   */
  protected readonly onSuppressClick = (event: MouseEvent): void => {
    event.stopPropagation()
    event.preventDefault()
    this.clearClickSuppress()
  }

  /**
   * Schedules a one-shot capture-phase click suppressor for the current browser event turn.
   *
   * Планирует одноразовое подавление события click в фазе захвата на текущий цикл событий браузера.
   */
  protected scheduleClickSuppress(): void {
    if (!isDomRuntime()) {
      return
    }

    this.clearClickSuppress()
    window.addEventListener('click', this.onSuppressClick, true)
    this.clickSuppressTimer = setTimeout(() => {
      this.clearClickSuppress()
    }, 0)
  }

  /**
   * Queues pointer coordinates update for the next animation frame.
   *
   * Ставит обновление координат указателя в очередь на следующий кадр анимации.
   * @param client pointer coordinates / координаты указателя
   */
  protected scheduleMove(client: ImageCoordinator): void {
    this.pendingClient = client

    if (!this.animationFrameStops?.length) {
      if (typeof requestAnimationFrame === 'function') {
        this.startAnimationFrame(this.flushMove, true)
      } else {
        this.flushMove()
      }
    }
  }

  /**
   * Schedules a fallback cleanup for return transitions in case transitionend is skipped
   * (for example, when Vue patches element classes or reduced motion sets zero duration).
   *
   * Планирует резервную очистку для перехода возврата на случай пропуска transitionend
   * (например, при перезаписи классов Vue или нулевой длительности в режиме reduced motion).
   */
  protected scheduleReturnFallback(): void {
    this.clearReturnFallback()

    const completeIfStillActive = (): void => {
      this.clearReturnFallback()

      if (this.item().getActive().is()) {
        this.position().reset()

        if (!this.item().getActive().is()) {
          this.hasActiveDrag = false
        }
      }
    }

    if (typeof requestAnimationFrame === 'function') {
      this.returnCheckFrame = requestAnimationFrame(() => {
        this.returnCheckFrame = undefined

        const activeElement = this.item().getActive().get?.()
        if (
          activeElement
          && !this.classes().isReturn?.(activeElement)
        ) {
          completeIfStillActive()
        }
      })
    }

    this.returnFallbackTimer = setTimeout(completeIfStillActive, RETURN_FALLBACK_DELAY)
  }

  /**
   * Stops the drag process and cleans up event listeners.
   *
   * Останавливает процесс перетаскивания и очищает слушатели событий.
   */
  protected stop(): void {
    this.flushPendingMove()

    const shouldSuppressClick = this.hasDragged || Boolean(this.item().getGo?.().is())
    this.hasDragged = false
    this.startClient = undefined

    if (this.delay().stop()) {
      this.hasActiveDrag = false
    } else {
      if (shouldSuppressClick) {
        this.scheduleClickSuppress()
      }

      this.position().stop()
      this.selection().stop()

      if (this.item().getActive().is()) {
        this.scheduleReturnFallback()
      } else {
        this.hasActiveDrag = false
      }
    }

    this.removeListeners()
  }
}

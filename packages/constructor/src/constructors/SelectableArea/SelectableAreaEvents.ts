// ai-none

import {
  type ConstrBind,
  DesignLifecycleDelayAbstract,
  getKey,
  getMouseClient,
  type ImageCoordinator,
  isDomRuntime
} from '@dxtmisha/functional'

import type { SelectableAreaClassesData } from './SelectableAreaClassesData'
import type { SelectableAreaItem } from './SelectableAreaItem'
import type { SelectableAreaSquare } from './SelectableAreaSquare'

import type { SelectableAreaProps } from './props'

/** Set of DOM event types that terminate an active square drag / Набор типов DOM-событий, завершающих активное перетаскивание квадрата */
const DRAG_END_EVENTS: ReadonlySet<string> = /* #__PURE__ */ new Set([
  'mouseup',
  'contextmenu',
  'blur',
  'touchend',
  'touchcancel',
  'pointercancel'
])

/** Drag end events meaning the browser or system took the gesture away / События завершения, означающие, что браузер или система забрали жест */
const DRAG_CANCEL_EVENTS: ReadonlySet<string> = /* #__PURE__ */ new Set([
  'touchcancel',
  'pointercancel'
])

/** Time a finger has to rest before the selection square starts, in milliseconds / Время удержания пальца до запуска квадрата выделения, в миллисекундах */
const TOUCH_HOLD_DELAY = 400

/** Finger shift that turns a hold into a scroll, in pixels / Смещение пальца, превращающее удержание в прокрутку, в пикселях */
const TOUCH_HOLD_TOLERANCE = 10

/**
 * Class managing selectable area event bindings.
 *
 * Класс, управляющий привязками событий области выделения.
 */
export class SelectableAreaEvents extends DesignLifecycleDelayAbstract {
  /** Active listener flag / Флаг активности слушателей */
  protected isListeners = false

  /** Keyboard events already processed by this instance / События клавиатуры, уже обработанные этим экземпляром */
  protected readonly handledKeyboardEvents = new WeakSet<KeyboardEvent>()

  /** Active touch drag flag / Флаг активного перетаскивания пальцем */
  protected isTouchDrag = false

  /** Finger position of a pending touch hold / Позиция пальца при ожидающем удержании */
  protected holdClient?: ImageCoordinator

  /** Selection saved when the drag started, restored on cancel / Выделение на момент начала перетаскивания, восстанавливаемое при отмене */
  protected selectedBeforeDrag: string[] = []

  /** Latest pointer coordinates queued for the next animation frame / Последние координаты указателя в очереди на следующий кадр анимации */
  protected pendingClient?: ImageCoordinator

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props properties / свойства
   * @param classes classes manager factory / фабрика менеджера классов
   * @param item item manager factory / фабрика менеджера элементов
   * @param square square placeholder manager factory / фабрика менеджера элемента-заполнителя
   */
  constructor(
    protected readonly props: Readonly<SelectableAreaProps>,
    protected readonly classes: () => SelectableAreaClassesData,
    protected readonly item: () => SelectableAreaItem,
    protected readonly square: () => SelectableAreaSquare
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
      onKeydown: this.onKeydown,
      onMousedown: this.onMousedown,
      onTouchstart: this.onTouchstart
    }
  }

  /**
   * Checks if the target is a form field or editable content that handles Enter and Space itself.
   *
   * Проверяет, является ли цель полем формы или редактируемым содержимым, которое само обрабатывает Enter и пробел.
   * @param target event target / цель события
   * @returns check result / результат проверки
   */
  isEditable(target: EventTarget | null): boolean {
    return target instanceof Element
      && target.closest('input, select, textarea, [contenteditable]:not([contenteditable="false"])') !== null
  }

  /**
   * Checks if the event means the gesture was cancelled rather than finished.
   *
   * Проверяет, означает ли событие отмену жеста, а не его завершение.
   * @param event event object / объект события
   * @returns check result / результат проверки
   */
  isCancel(event: Event): boolean {
    return DRAG_CANCEL_EVENTS.has(event.type)
  }

  /**
   * Checks if the event is a drag end event.
   *
   * Проверяет, является ли событие событием окончания перетаскивания.
   * @param event event object / объект события
   * @returns check result / результат проверки
   */
  isEnd(event: Event): boolean {
    return DRAG_END_EVENTS.has(event.type)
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
   * General onClick handler.
   *
   * Общий обработчик onClick.
   * @param event mouse or touch event / событие мыши или касания
   */
  readonly onClick = (event: MouseEvent | TouchEvent): void => {
    if (this.props.disabled) {
      return
    }

    const target = event.target
    const classesData = this.classes()
    const click = classesData.findClick(target)

    if (click) {
      const item = classesData.findItem(target)
      const value = item?.dataset.value

      if (value !== undefined) {
        if (isDomRuntime()) {
          window.getSelection()?.removeAllRanges()
        }

        const mouseEvent = event as MouseEvent

        this.selectValue(
          value,
          Boolean(mouseEvent.shiftKey),
          Boolean(mouseEvent.ctrlKey || mouseEvent.metaKey)
        )
      }
    }
  }

  /**
   * Keyboard handler for accessible item selection (Enter/Space) and clearing selection (Escape).
   *
   * Обработчик клавиатуры для доступного выбора элемента (Enter/Space) и сброса выделения (Escape).
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      event.isComposing
      || this.props.disabled
      || this.handledKeyboardEvents.has(event)
    ) {
      return
    }

    // The same event reaches the handler on the item and again on the wrapper
    this.handledKeyboardEvents.add(event)

    const key = getKey(event)

    if (key === 'Escape') {
      if (this.item().get().length > 0) {
        event.preventDefault()
        // Outer overlays must not close on the same key press that cleared the selection
        event.stopPropagation()
        this.item().reset()
      }

      return
    }

    if (
      key === 'Enter'
      || key === ' '
      || key === 'Space'
    ) {
      const target = event.target

      if (this.isEditable(target)) {
        return
      }

      const classesData = this.classes()
      const item = classesData.findItem(target)
      const value = item?.dataset.value

      if (value !== undefined) {
        if (key === ' ' || key === 'Space') {
          event.preventDefault()
        }

        this.selectValue(
          value,
          event.shiftKey,
          event.ctrlKey || event.metaKey
        )
      }
    }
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
      !this.isStartAllowed(event)
      || (event instanceof MouseEvent && event.button !== 0)
      || !this.classes().isMain(event.target)
    ) {
      return
    }

    const isStarted = this.startDrag(
      getMouseClient(event),
      Boolean((event as MouseEvent).metaKey)
    )

    if (
      isStarted
      && event instanceof MouseEvent
      && event.cancelable
    ) {
      event.preventDefault()
    }
  }

  /**
   * Waits for a touch hold before starting the square, so that a swipe keeps scrolling the page.
   *
   * Ожидает удержания пальца перед запуском квадрата, чтобы свайп по-прежнему прокручивал страницу.
   * @param event touch event / событие касания
   */
  readonly onTouchstart = (event: TouchEvent): void => {
    // A second finger means a multi-touch gesture, not a hold
    if (this.holdClient) {
      this.cancelHold()
      return
    }

    if (
      !this.isStartAllowed(event)
      || (event.touches?.length ?? 0) > 1
      || !this.classes().isMain(event.target)
      || !isDomRuntime()
    ) {
      return
    }

    this.holdClient = getMouseClient(event)

    // Registered before the gesture starts, otherwise the browser does not let touchmove be cancelled
    window.addEventListener('touchmove', this.onHoldMove, { passive: false })
    window.addEventListener('touchend', this.cancelHold)
    window.addEventListener('touchcancel', this.cancelHold)
    window.addEventListener('pointercancel', this.cancelHold)

    this.startTimeout(this.startHoldDrag, TOUCH_HOLD_DELAY)
  }

  /**
   * Drops the pending hold when the finger moves away before the delay ends.
   *
   * Отменяет ожидающее удержание, если палец сместился до окончания задержки.
   * @param event touch event / событие касания
   */
  readonly onHoldMove = (event: TouchEvent): void => {
    const start = this.holdClient

    if (!start) {
      return
    }

    const client = getMouseClient(event)

    if (Math.hypot(client.x - start.x, client.y - start.y) > TOUCH_HOLD_TOLERANCE) {
      this.cancelHold()
    }
  }

  /**
   * Stops waiting for a touch hold.
   *
   * Прекращает ожидание удержания.
   */
  readonly cancelHold = (): void => {
    this.stopTimeout()

    if (!this.holdClient) {
      return
    }

    this.holdClient = undefined

    if (!isDomRuntime()) {
      return
    }

    window.removeEventListener('touchmove', this.onHoldMove)
    window.removeEventListener('touchend', this.cancelHold)
    window.removeEventListener('touchcancel', this.cancelHold)
    window.removeEventListener('pointercancel', this.cancelHold)
  }

  /**
   * Mouse and touch move/end event handler.
   *
   * Обработчик событий перемещения и завершения для мыши и касания.
   * @param event mouse, touch, or cancellation event / событие мыши, касания или отмены
   */
  readonly onMousemove = (event: MouseEvent | TouchEvent | Event): void => {
    if (this.isTouchDrag) {
      // Long press opens the context menu on touch devices, the drag goes on
      if (event.type === 'contextmenu') {
        event.preventDefault()
        return
      }

      // Emulated mouse events do not belong to the touch gesture
      if (event.type.startsWith('mouse')) {
        return
      }
    }

    if (this.isCancel(event)) {
      this.cancelDrag()
      return
    }

    if (
      this.isEnd(event)
      || this.isNoButtons(event)
    ) {
      if (event.cancelable) {
        event.preventDefault()
      }

      event.stopPropagation()
      this.flushPendingMove()

      const square = this.square()

      square.selectionBySquare()
      square.end()

      this.classes().setBlockSelection(false)
      this.removeListeners()

      this.item().set(square.getSelectedCurrent())

      return
    }

    if (
      this.isTouchDrag
      && event.cancelable
    ) {
      event.preventDefault()
    }

    this.scheduleMove(getMouseClient(event as MouseEvent | TouchEvent))
  }

  /**
   * Cancels the active drag on Escape before outer overlays receive the key.
   *
   * Отменяет активное перетаскивание по Escape до того, как клавишу получат внешние оверлеи.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onDragKeydown = (event: KeyboardEvent): void => {
    if (
      event.isComposing
      || getKey(event) !== 'Escape'
    ) {
      return
    }

    event.preventDefault()
    event.stopPropagation()
    this.cancelDrag()
  }

  /**
   * Cleans up active drag listeners, animation frames, and body selection lock on unmount.
   *
   * Очищает активные слушатели перетаскивания, кадры анимации и блокировку выделения body при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.cancelHold()
    this.cancelMoveFrame()

    if (this.isListeners) {
      this.square().reset()
      this.classes().setBlockSelection(false)
      this.removeListeners()
    }
  }

  /**
   * Checks whether a new drag may start from this event.
   *
   * Проверяет, можно ли начать новое перетаскивание этим событием.
   * @param event start event / событие начала
   * @returns check result / результат проверки
   */
  protected isStartAllowed(event: MouseEvent | TouchEvent): boolean {
    return !this.isListeners
      && !this.props.active
      && !this.props.disabled
      && !(event as MouseEvent).ctrlKey
      && !(event as MouseEvent).shiftKey
  }

  /**
   * Starts the selection square at the given point of the wrapper.
   *
   * Запускает квадрат выделения в указанной точке обертки.
   * @param client pointer coordinates / координаты указателя
   * @param isKeepSelected whether the current selection is kept / сохраняется ли текущее выделение
   * @returns true if the drag started / true, если перетаскивание началось
   */
  protected startDrag(
    client: Readonly<ImageCoordinator>,
    isKeepSelected: boolean
  ): boolean {
    const classesData = this.classes()
    const point = classesData.getPoint(client)

    if (!point) {
      return false
    }

    if (isDomRuntime()) {
      window.getSelection()?.removeAllRanges()
    }

    this.selectedBeforeDrag = [...this.item().get()]
    this.square().start(point, isKeepSelected ? this.selectedBeforeDrag : [])

    this.addListeners()
    classesData.setBlockSelection(true)

    return true
  }

  /**
   * Starts the square after the finger has rested long enough.
   *
   * Запускает квадрат после достаточного удержания пальца.
   */
  protected readonly startHoldDrag = (): void => {
    const client = this.holdClient
    this.cancelHold()

    if (
      !client
      || this.isListeners
      || this.props.active
      || this.props.disabled
    ) {
      return
    }

    if (this.startDrag(client, false)) {
      this.isTouchDrag = true
    }
  }

  /**
   * Aborts the active drag and restores the selection it started with.
   *
   * Прерывает активное перетаскивание и восстанавливает выделение, с которого оно началось.
   */
  protected cancelDrag(): void {
    this.cancelMoveFrame()
    this.square().reset()
    this.classes().setBlockSelection(false)
    this.removeListeners()
    this.item().set(this.selectedBeforeDrag)
  }

  /**
   * Binds window drag event listeners.
   *
   * Привязывает слушатели событий перетаскивания к окну.
   */
  protected addListeners(): void {
    if (!isDomRuntime()) {
      return
    }

    this.isListeners = true

    window.addEventListener('mousemove', this.onMousemove)
    window.addEventListener('mouseup', this.onMousemove)
    window.addEventListener('contextmenu', this.onMousemove)
    window.addEventListener('blur', this.onMousemove)
    window.addEventListener('touchmove', this.onMousemove, { passive: false })
    window.addEventListener('touchend', this.onMousemove, { passive: false })
    window.addEventListener('touchcancel', this.onMousemove, { passive: false })
    window.addEventListener('pointercancel', this.onMousemove)
    window.addEventListener('keydown', this.onDragKeydown, { capture: true })
  }

  /**
   * Unbinds window drag event listeners.
   *
   * Отвязывает слушатели событий перетаскивания от окна.
   */
  protected removeListeners(): void {
    this.isListeners = false
    this.isTouchDrag = false

    if (!isDomRuntime()) {
      return
    }

    window.removeEventListener('mousemove', this.onMousemove)
    window.removeEventListener('mouseup', this.onMousemove)
    window.removeEventListener('contextmenu', this.onMousemove)
    window.removeEventListener('blur', this.onMousemove)
    window.removeEventListener('touchmove', this.onMousemove)
    window.removeEventListener('touchend', this.onMousemove)
    window.removeEventListener('touchcancel', this.onMousemove)
    window.removeEventListener('pointercancel', this.onMousemove)
    window.removeEventListener('keydown', this.onDragKeydown, { capture: true })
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
   * Flushes queued pointer coordinates to square and selection item helpers.
   *
   * Применяет отложенные координаты указателя к помощникам квадрата и выбора элементов.
   */
  protected readonly flushMove = (): void => {
    const client = this.pendingClient
    this.pendingClient = undefined

    if (!client) {
      return
    }

    const point = this.classes().getPoint(client)

    if (!point) {
      return
    }

    const square = this.square()

    square.move(point)
    this.item().set(square.getSelectedCurrent())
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
   * Queues pointer coordinates update for the next animation frame.
   *
   * Ставит обновление координат указателя в очередь на следующий кадр анимации.
   * @param client pointer coordinates / координаты указателя
   */
  protected scheduleMove(client: Readonly<ImageCoordinator>): void {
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
   * Applies selection logic for a target value using click, meta, or shift semantics.
   *
   * Применяет логику выбора для целевого значения с учетом клика, meta или shift.
   * @param value target item value / значение целевого элемента
   * @param shiftKey whether Shift modifier is pressed / зажат ли модификатор Shift
   * @param metaKey whether Ctrl or Meta modifier is pressed / зажат ли модификатор Ctrl или Meta
   */
  protected selectValue(
    value: string,
    shiftKey: boolean,
    metaKey: boolean
  ): void {
    if (shiftKey) {
      this.item().selectionByShift(value)
    } else if (metaKey || this.props.active) {
      this.item().selectionByMeta(value)
    } else {
      this.item().selectionByClick(value)
    }
  }
}

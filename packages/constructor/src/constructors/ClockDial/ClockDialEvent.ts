// ai-none

import type { Ref } from 'vue'
import {
  DesignLifecycleAbstract,
  getKey,
  getMouseClient,
  isDomRuntime,
  isFilled,
  isNull
} from '@dxtmisha/functional'
import type { ImageCoordinator } from '@dxtmisha/functional-basic'

import type { EnabledInclude } from '../../classes/EnabledInclude'
import type { ModelValueInclude } from '../../classes/ModelValueInclude'
import type { ClockDialControl } from './ClockDialControl'
import type { ClockDialEmit } from './ClockDialEmit'
import type { ClockDialList } from './ClockDialList'
import type { ClockDialSelect } from './ClockDialSelect'
import type { ClockDialProps } from './props'

/**
 * Class for managing user pointer, touch, and keyboard interactions on the ClockDial component.
 * Coordinates click selection, keyboard navigation with IME composition guard, frame-coalesced pointer/touch drag tracking, and lifecycle listener cleanup.
 *
 * Класс для управления взаимодействием пользователя с помощью указателя, касания и клавиатуры на компоненте ClockDial.
 * Координирует выбор кликом, навигацию с клавиатуры с защитой от IME-композиции, коалесцированное по кадрам отслеживание перетаскивания и очистку слушателей жизненного цикла.
 */
export class ClockDialEvent extends DesignLifecycleAbstract {
  /** Flag indicating that value was modified during current drag session / Флаг, указывающий на изменение значения во время текущей сессии перетаскивания */
  protected isChanged = false

  /** Flag indicating active pointer drag interaction / Флаг активности взаимодействия перетаскивания */
  protected isDragging = false

  /** Latest pointer coordinates queued for the next animation frame / Последние координаты указателя в очереди на следующий кадр анимации */
  protected pendingClient?: ImageCoordinator

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component input properties / входные свойства компонента
   * @param element container element reference / ссылка на элемент контейнера
   * @param control clock dial keyboard and step control manager factory / фабрика менеджера управления клавиатурой и шагами циферблата часов
   * @param emit event emission manager factory / фабрика менеджера эмита событий
   * @param enabled enabled state helper factory / фабрика помощника состояния активности
   * @param list clock dial list manager factory / фабрика менеджера списка циферблата часов
   * @param model model value helper factory / фабрика помощника значения модели
   * @param select coordinate hit-testing selector factory / фабрика селектора проверки попадания координат
   */
  constructor(
    protected readonly props: Readonly<ClockDialProps>,
    protected readonly element: Readonly<Ref<HTMLElement | undefined>>,
    protected readonly control: () => ClockDialControl,
    protected readonly emit: () => ClockDialEmit,
    protected readonly enabled: () => EnabledInclude,
    protected readonly list: () => ClockDialList,
    protected readonly model: () => ModelValueInclude<number>,
    protected readonly select: () => ClockDialSelect
  ) {
    super()
  }

  /**
   * Checks if interactive event handling is enabled for current props.
   *
   * Проверяет, включена ли интерактивная обработка событий для текущих свойств.
   * @param props component input properties / входные свойства компонента
   * @returns true if event handling is enabled / true, если обработка событий активна
   */
  static is(props?: Readonly<ClockDialProps>): boolean {
    return !props?.clock
  }

  /**
   * Cleanup lifecycle listeners, pending animation frames, and drag state on unmount.
   *
   * Очищает слушатели жизненного цикла, ожидающие кадры анимации и состояние перетаскивания при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.cancelMoveFrame()
    this.isDragging = false
    this.isChanged = false
    this.stopListeners()
  }

  /**
   * Click event handler on a clock dial mark element.
   *
   * Обработчик события клика по элементу метки циферблата часов.
   * @param event native mouse event / нативное событие мыши
   */
  readonly onClick = (event: MouseEvent): void => {
    if (!this.isInteractive()) {
      return
    }

    this.element.value?.focus()

    const eventTarget = isDomRuntime() && event.target instanceof Element ? event.target : null
    const target = eventTarget?.closest<HTMLElement>('[data-value]')
    const rawValue = target?.dataset.value

    if (isFilled(rawValue, true)) {
      const value = Number(rawValue)

      if (!Number.isNaN(value)) {
        const mark = this.list().find(value)

        if (mark && !mark.disabled) {
          const emit = this.emit()

          this.model().set(value)
          emit.emit('input')
          emit.emit('change')

          // A pointer click already picked on release
          if (event.detail === 0) {
            emit.emit('pick')
          }
        }
      }
    }
  }

  /**
   * Keyboard keydown event listener on focused clock dial.
   * Handles arrow keys navigation (ArrowUp, ArrowDown, ArrowLeft, ArrowRight), Home/End and Enter/Space pick.
   *
   * Слушатель события нажатия клавиш клавиатуры на сфокусированном циферблате часов.
   * Обрабатывает навигацию стрелками (ArrowUp, ArrowDown, ArrowLeft, ArrowRight), Home/End и выбор Enter/Space.
   * @param event native keyboard event / нативное событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      event.isComposing
      || !this.isInteractive()
    ) {
      return
    }

    const key = getKey(event)

    switch (key) {
      case 'ArrowRight':
      case 'ArrowUp':
        event.preventDefault()
        this.control().increase()
        break
      case 'ArrowLeft':
      case 'ArrowDown':
        event.preventDefault()
        this.control().decrease()
        break
      case 'Home':
        event.preventDefault()
        this.control().toEdge(false)
        break
      case 'End':
        event.preventDefault()
        this.control().toEdge(true)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        this.emitPick()
        break
    }
  }

  /**
   * Start drag event listener for mouse and touch on the interactive censor area.
   *
   * Слушатель события начала перетаскивания для мыши и касания на интерактивной области цензора.
   * @param event native mouse or touch event / нативное событие мыши или касания
   */
  readonly onStart = (event: MouseEvent | TouchEvent): void => {
    if (
      !this.isInteractive()
      || ('button' in event && event.button !== 0)
    ) {
      return
    }

    this.element.value?.focus()

    if (event.cancelable !== false) {
      event.preventDefault()
    }

    if (this.isDragging) {
      this.cancelMoveFrame()
      this.stopListeners()
    } else {
      this.isChanged = false
    }

    this.isDragging = true

    this.updateByCoordinates(getMouseClient(event))

    if (this.isDragging) {
      this.startListeners()
    }
  }

  /**
   * Checks whether user pointer and keyboard interactions are allowed in the current state.
   *
   * Проверяет, разрешены ли взаимодействия с указателем и клавиатурой в текущем состоянии.
   * @returns true if interactions are enabled / true, если взаимодействия активны
   */
  protected isInteractive(): boolean {
    return this.enabled().isEnabled && !this.props.clock
  }

  /**
   * Updates selected clock value and emits input event by pointer coordinates.
   *
   * Обновляет выбранное значение часов и генерирует событие input по координатам указателя.
   * @param client pointer coordinates / координаты указателя
   */
  protected updateByCoordinates(client: ImageCoordinator): void {
    const selectedItem = this.select().selectByCoordinates(client.x, client.y)

    if (selectedItem) {
      this.isChanged = true
      this.emit().emit('input')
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
   * Flushes queued pointer coordinates for the active animation frame.
   *
   * Применяет отложенные координаты указателя для активного кадра анимации.
   */
  protected readonly flushMove = (): void => {
    const client = this.pendingClient
    this.pendingClient = undefined

    if (!client || !this.isDragging) {
      return
    }

    this.updateByCoordinates(client)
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
   * Global pointer up/end/cancel/blur event listener completing drag session.
   *
   * Глобальный слушатель завершения или отмены взаимодействия указателя.
   */
  protected readonly onPointerEnd = (event?: Event): void => {
    if (this.isDragging) {
      this.flushPendingMove()
      this.isDragging = false
      this.stopListeners()

      if (this.isChanged) {
        this.isChanged = false
        this.emit().emit('change')
      }

      if (
        event?.type === 'mouseup'
        || event?.type === 'touchend'
      ) {
        this.emitPick()
      }
    }
  }

  /**
   * Emits pick when a selected value exists.
   *
   * Отправляет pick, когда есть выбранное значение.
   */
  protected emitPick(): void {
    const value = this.model().get()

    if (!isNull(value) && !Number.isNaN(value)) {
      this.emit().emit('pick')
    }
  }

  /**
   * Global pointer move event listener during drag, coalesced per animation frame.
   *
   * Глобальный слушатель перемещения указателя во время перетаскивания с коалесцированием по кадрам анимации.
   * @param event mouse or touch event / событие мыши или касания
   */
  protected readonly onPointerMove = (event: MouseEvent | TouchEvent): void => {
    if (this.isDragging) {
      if (event.type === 'touchmove' && event.cancelable) {
        event.preventDefault()
      }

      this.scheduleMove(getMouseClient(event))
    }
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
   * Attaches window-level event listeners for smooth drag tracking and cancellation cleanup.
   *
   * Прикрепляет слушатели событий на уровне окна для плавного отслеживания перетаскивания и очистки при отмене.
   */
  protected startListeners(): void {
    if (!isDomRuntime()) {
      return
    }

    window.addEventListener('mousemove', this.onPointerMove)
    window.addEventListener('mouseup', this.onPointerEnd)
    window.addEventListener('touchmove', this.onPointerMove, { passive: false })
    window.addEventListener('touchend', this.onPointerEnd)
    window.addEventListener('touchcancel', this.onPointerEnd)
    window.addEventListener('pointercancel', this.onPointerEnd)
    window.addEventListener('blur', this.onPointerEnd)
  }

  /**
   * Detaches window-level event listeners.
   *
   * Удаляет слушатели событий на уровне окна.
   */
  protected stopListeners(): void {
    if (!isDomRuntime()) {
      return
    }

    window.removeEventListener('mousemove', this.onPointerMove)
    window.removeEventListener('mouseup', this.onPointerEnd)
    window.removeEventListener('touchmove', this.onPointerMove)
    window.removeEventListener('touchend', this.onPointerEnd)
    window.removeEventListener('touchcancel', this.onPointerEnd)
    window.removeEventListener('pointercancel', this.onPointerEnd)
    window.removeEventListener('blur', this.onPointerEnd)
  }
}

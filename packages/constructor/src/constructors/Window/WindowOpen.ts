// ai-none

import { ref, watch, type Ref } from 'vue'
import { DesignLifecycleDelayAbstract, frame, isDomRuntime } from '@dxtmisha/functional'

import type { TabIndexInclude } from '../../classes/TabIndexInclude'

import type { WindowClient } from './WindowClient'
import type { WindowCoordinates } from './WindowCoordinates'
import type { WindowElement } from './WindowElement'
import type { WindowEmit } from './WindowEmit'
import type { WindowFlash } from './WindowFlash'
import type { WindowHook } from './WindowHook'
import type { WindowOrigin } from './WindowOrigin'
import type { WindowPosition } from './WindowPosition'
import type { WindowStatus } from './WindowStatus'
import type { WindowStyles } from './WindowStyles'

import type { WindowProps } from './props'

/** Timeout identifier for delayed closing / Идентификатор таймера для отложенного закрытия */
const TIMEOUT_CLOSE_NAME = 'close'
/** Timeout identifier for resetting consecutive clicks / Идентификатор таймера для сброса последовательных кликов */
const TIMEOUT_CLICKS_NAME = 'clicks'
/** Timeout identifier for closing without transitionend / Идентификатор таймера закрытия без события transitionend */
const TIMEOUT_HIDE_NAME = 'hide'
/** Close transition delay in milliseconds / Задержка перехода закрытия в миллисекундах */
const DELAY_CLOSE = 48
/** Maximum wait for the closing transition in milliseconds / Максимальное ожидание перехода закрытия в миллисекундах */
const DELAY_HIDE_FALLBACK = 1000
/** Delay in milliseconds before resetting consecutive click counter / Задержка в миллисекундах перед сбросом счётчика последовательных кликов */
const DELAY_CLICKS_RESET = 128
/** Interval in milliseconds for checking window DOM presence / Интервал в миллисекундах для проверки присутствия окна в DOM */
const INTERVAL_CHECK_DOM = 400

/**
 * Class for managing the status of an open window.
 *
 * Класс для управления статусом открытого окна.
 */
export class WindowOpen extends DesignLifecycleDelayAbstract {
  /** Count of consecutive open/toggle click attempts / Количество последовательных попыток клика открытия/переключения */
  protected clicks: number = 0

  /** Timer ID for interval check of element DOM presence / Идентификатор таймера для периодической проверки присутствия элемента в DOM */
  protected timer?: ReturnType<typeof setInterval>

  /** Sequence counter to cancel stale async transitions / Счётчик последовательности для отмены устаревших асинхронных переходов */
  protected frameSequence: number = 0

  /** Opening sequence with an active coordinate loop / Номер открытия с активным отслеживанием координат */
  protected coordinatesSequence?: number

  /** Identifies the latest request while a before hook is pending / Номер последнего запроса во время ожидания хука before */
  protected requestSequence: number = 0

  /** Identifies whether a delayed toClose completion is pending / Флаг активного таймера отложенного закрытия toClose */
  protected closing: boolean = false

  /** Unmounted flag to prevent post-unmount transitions / Флаг размонтирования для предотвращения переходов после размонтирования */
  protected unmounted: boolean = false

  /** Locks origin recalculation once scale preparation starts / Блокирует пересчёт origin после начала подготовки анимации */
  protected originLocked: boolean = false

  /** Resolver for currently awaited animation frame / Резолвер текущего ожидаемого кадра анимации */
  protected frameResolve?: (active: boolean) => void

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param client function returning client coordinates manager / функция, возвращающая менеджер клиентских координат
   * @param coordinates function returning coordinates manager / функция, возвращающая менеджер координат
   * @param element function returning element manager / функция, возвращающая менеджер элементов
   * @param emit function returning emit manager / функция, возвращающая менеджер событий
   * @param flash function returning flash animation manager / функция, возвращающая менеджер быстрого открытия
   * @param hook function returning hook manager / функция, возвращающая менеджер хуков
   * @param origin function returning origin manager / функция, возвращающая менеджер начальной точки
   * @param position function returning position manager / функция, возвращающая менеджер положения
   * @param status function returning status manager / функция, возвращающая менеджер статусов
   * @param styles function returning styles manager / функция, возвращающая менеджер стилей
   * @param tabIndex function returning tab index manager / функция, возвращающая менеджер табуляции
   * @param isMounted reactive mounted state on client / реактивное состояние монтирования на клиенте
   */
  constructor(
    protected readonly props: Readonly<WindowProps>,
    protected readonly client: () => WindowClient,
    protected readonly coordinates: () => WindowCoordinates,
    protected readonly element: () => WindowElement,
    protected readonly emit: () => WindowEmit,
    protected readonly flash: () => WindowFlash,
    protected readonly hook: () => WindowHook,
    protected readonly origin: () => WindowOrigin,
    protected readonly position: () => WindowPosition,
    protected readonly status: () => WindowStatus,
    protected readonly styles: () => WindowStyles,
    protected readonly tabIndex: () => TabIndexInclude,
    protected readonly isMounted: Ref<boolean>
  ) {
    super()
  }

  /** Reactive state of window open status / Реактивное состояние статуса открытия окна */
  readonly item = ref<boolean>(false)

  /** Reactive state indicating when opening transition has fully ended / Реактивное состояние, указывающее на полное завершение перехода открытия */
  readonly openEnd = ref<boolean>(false)

  /** Reactive state indicating whether the window is in floating menu mode (--MENU--) / Реактивное состояние, указывающее, находится ли окно в режиме всплывающего меню (--MENU--) */
  readonly isMenu = ref<boolean>(false)

  /** Reactive state indicating if the window has been opened at least once / Реактивное состояние, указывающее, открывалось ли окно хотя бы раз */
  protected readonly first = ref<boolean>(false)

  /**
   * Checks whether the element should be kept in the DOM.
   *
   * Проверяет, надо ли элемент оставить в DOM.
   * @returns check result / результат проверки
   */
  get inDom(): boolean {
    return this.item.value
      || Boolean(this.props.staticMode)
      || (
        Boolean(this.props.inDom)
        && this.first.value
      )
  }

  /**
   * Checks if there are active click interactions in progress.
   *
   * Проверяет, происходят ли сейчас активные клики.
   * @returns true if clicks are in progress / true, если происходят клики
   */
  isClicks(): boolean {
    return this.clicks > 0
  }

  /**
   * Requests visibility and invalidates any superseded hook decision.
   *
   * Запрашивает видимость окна и отменяет устаревшее решение хука.
   * @param open the value of the current state / значение текущего состояния
   * @returns promise that resolves when the state is toggled / промис, который разрешается при переключении состояния
   */
  readonly set = async (open?: boolean): Promise<void> => {
    const targetOpen = Boolean(open)
    const isClosing = this.status().isHide() || this.closing

    if (targetOpen && isClosing) {
      await this.runToggle(true)
      return
    }

    if (
      this.item.value !== targetOpen
      && !(!targetOpen && isClosing)
    ) {
      await this.runToggle(targetOpen)
    } else {
      this.requestSequence++
    }
  }

  /**
   * Changes values and triggers events.
   *
   * Изменяет значения и вызывает события.
   * @param open the value of the current state / значение текущего состояния
   * @returns this instance / текущий экземпляр класса
   */
  async setOpen(open: boolean): Promise<this> {
    this.item.value = open

    if (open && !this.first.value) {
      this.first.value = true
    }

    return this
  }

  /**
   * Resets all data to initial values.
   *
   * Сбрасывает все данные к начальным значениям.
   * @returns this instance / текущий экземпляр класса
   */
  reset(): this {
    this.originLocked = false
    this.coordinates().reset()
    this.origin().reset()

    return this
  }

  /**
   * The method resets the number of clicks.
   *
   * Метод сбрасывает количество кликов.
   * @returns this instance / текущий экземпляр класса
   */
  resetClicks(): this {
    this.stopTimeout(TIMEOUT_CLICKS_NAME)
    this.clicks = 0
    return this
  }

  /**
   * Checks if the element is still in the DOM, and if not, closes the window.
   *
   * Проверяет, находится ли элемент все еще в DOM, и если нет, закрывает окно.
   * @returns true if the element is in the DOM, or false if it was closed / true, если элемент в DOM, или false, если окно было закрыто
   */
  async checkInDom(): Promise<boolean> {
    const main = this.element().getMain()

    if (this.item.value) {
      if (
        !main
        || !isDomRuntime()
        || !document.body.contains(main)
      ) {
        this.clearTimer()
        this.item.value = false
        this.openEnd.value = false
        this.isMenu.value = false
        return false
      }
    } else {
      this.clearTimer()
    }

    return true
  }

  /**
   * Closes the window.
   *
   * Закрывает окно.
   * @returns promise that resolves when the window is closed / промис, который разрешается при закрытии окна
   */
  readonly close = async (): Promise<void> => this.set(false)

  /**
   * Close handler on animation end.
   *
   * Обработчик закрытия по окончании анимации.
   * @param event transition end event / событие окончания CSS-перехода
   */
  closeForEvent(event?: Event): void {
    const target = event?.target
    const element = this.element()

    if (
      event
      && target !== element.getMain()
      && target !== element.getBody()
    ) {
      return
    }

    if (this.status().isHide()) {
      this.toClose()
    } else if (!this.status().isOpen()) {
      void this.hook().closing()
    }
  }

  /**
   * Setup lifecycle listeners and watchers on mount.
   *
   * Настройка слушателей жизненного цикла и наблюдателей при монтировании.
   */
  override readonly onMounted = (): void => {
    this.unmounted = false
    this.stopWatch()
    this.registerWatch(watch(() => this.props.open, () => this.set(this.props.open)))

    if (this.props.open) {
      void this.set(this.props.open)
    }
  }

  /**
   * Cleanup lifecycle listeners on unmount.
   *
   * Очистка слушателей жизненного цикла при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.unmounted = true
    this.stopAll()
    this.clearAsync()
  }

  /**
   * Opens the window.
   *
   * Открывает окно.
   * @returns promise that resolves when the window is opened / промис, который разрешается при открытии окна
   */
  readonly open = async (): Promise<void> => this.set(true)

  /**
   * The method increases the number of clicks.
   *
   * Метод увеличивает количество кликов.
   * @returns this instance / текущий экземпляр класса
   */
  pressed(): this {
    this.clicks++
    this.startTimeout(() => {
      this.resetClicks()
    }, DELAY_CLICKS_RESET, TIMEOUT_CLICKS_NAME)
    return this
  }

  /**
   * Switches the state, that is, opens or closes the window, depending on the value of item.
   *
   * Переключает состояние, то есть открывает или закрывает окно, в зависимости от значения item.
   * @returns promise that resolves when toggle is complete / промис, который разрешается по завершении переключения
   */
  readonly toggle = async (): Promise<void> => this.runToggle(
    !this.item.value || this.status().isHide() || this.closing
  )

  /**
   * Executes an open or close transition without prematurely mutating item state before hooks resolve.
   *
   * Выполняет переход открытия или закрытия без преждевременного изменения item до завершения хуков.
   * @param toOpen target open state / целевое состояние открытия
   */
  protected async runToggle(toOpen: boolean): Promise<void> {
    if (this.clicks > 1 || this.unmounted || (toOpen && this.props.hide)) {
      return
    }

    const beforeSequence = this.frameSequence
    const requestSequence = ++this.requestSequence

    if (toOpen) {
      this.tabIndex().updateOldElement()
    }

    if (await this.hook().before(toOpen)) {
      if (
        requestSequence !== this.requestSequence
        || beforeSequence !== this.frameSequence
        || this.unmounted
      ) {
        return
      }

      this.clearAsync()
      const sequence = this.frameSequence

      if (toOpen) {
        this.reset()
        this.status().toDisplay()

        await this.setOpen(toOpen)

        if (!this.isSequenceActive(sequence)) {
          return
        }

        void this.runOpenSequence(sequence)
      } else {
        this.client().reset()

        const isSwitchControl = this.flash().isControl()

        if (
          this.flash().isOpen()
          || !this.status().isOpen()
        ) {
          this.toClose(!isSwitchControl)
        } else {
          void this.runCloseSequence(sequence)
        }
      }
    }
  }

  /**
   * The method updates the current position.
   *
   * Метод обновляет текущее положение.
   * @returns promise that resolves when position watching is complete / промис, который разрешается по завершении обновления положения
   */
  async watchPosition(): Promise<void> {
    const element = this.element().getMain()

    if (
      this.item.value
      && element
      && this.isMounted.value
      && !this.unmounted
    ) {
      this.isMenu.value = this.element().isMenuType(element)
      this.styles().updateType(this.isMenu.value)

      this.position().update()
      this.position().updateBody()
      this.styles().update()

      this.origin().update()
      this.styles().update()

      this.watchCoordinates()
    } else {
      this.reset()
    }
  }

  /**
   * Checks whether the async transition sequence is still active and mounted.
   *
   * Проверяет, активна ли ещё асинхронная последовательность перехода и смонтирован ли компонент.
   * @param sequence frame sequence token / токен последовательности кадров
   * @returns true if sequence is active / true, если последовательность активна
   */
  protected isSequenceActive(sequence: number): boolean {
    return sequence === this.frameSequence
      && this.isMounted.value
      && !this.unmounted
  }

  /**
   * Cancels pending animation frames, timeouts and interval timers.
   *
   * Отменяет ожидающие кадры анимации, таймеры и интервал проверки DOM.
   */
  protected clearAsync(): void {
    this.closing = false
    this.frameSequence++
    this.coordinatesSequence = undefined
    this.frameResolve?.(false)
    this.frameResolve = undefined
    this.clearTimer()
    this.stopTimeout(TIMEOUT_CLOSE_NAME)
    this.stopTimeout(TIMEOUT_HIDE_NAME)
    this.stopAnimationFrame()
  }

  /**
   * Clears DOM presence check interval.
   *
   * Очищает интервал проверки присутствия элемента в DOM.
   */
  protected clearTimer(): void {
    if (this.timer !== undefined) {
      clearInterval(this.timer)
      this.timer = undefined
    }
  }

  /**
   * Executes the frame-delayed closing transition sequence.
   *
   * Выполняет последовательность перехода закрытия с задержкой на кадр.
   * @param sequence frame sequence token / токен последовательности кадров
   */
  protected async runCloseSequence(sequence: number): Promise<void> {
    if (!(await this.waitAnimationFrame(sequence))) {
      return
    }

    this.status().toHide()
    this.resetClicks()

    this.startTimeout(() => {
      if (
        this.isSequenceActive(sequence)
        && this.status().isHide()
      ) {
        this.toClose()
      }
    }, DELAY_HIDE_FALLBACK, TIMEOUT_HIDE_NAME)
  }

  /**
   * Executes the multi-frame opening transition sequence.
   *
   * Выполняет многокадровую последовательность перехода открытия.
   * @param sequence frame sequence token / токен последовательности кадров
   */
  protected async runOpenSequence(sequence: number): Promise<void> {
    if (!(await this.waitAnimationFrame(sequence))) {
      return
    }

    this.status().update()
    await this.hook().preparation()
    if (!this.isSequenceActive(sequence)) {
      return
    }

    await this.watchPosition()
    if (!(await this.waitAnimationFrame(sequence))) {
      return
    }

    this.position().updateScroll()
    this.originLocked = true
    this.status().toPreparation()

    if (!(await this.waitAnimationFrame(sequence))) {
      return
    }

    if (this.flash().isClose()) {
      this.status().toFlash()
    } else {
      this.status().toOpen()
    }

    this.emit().on(this.item.value)

    if (!this.isSequenceActive(sequence)) {
      return
    }

    this.clearTimer()
    this.timer = setInterval(() => this.checkInDom(), INTERVAL_CHECK_DOM)

    if (!(await this.waitAnimationFrame(sequence))) {
      return
    }

    void this.hook().opening()
    this.resetClicks()

    if (!this.props.embedded) {
      this.tabIndex().goTo()
      this.openEnd.value = true
    }
  }

  /**
   * Transition to the closing state.
   *
   * Переход в состояние закрытия.
   * @param returnFocus whether to restore focus to the previously focused element / возвращать ли фокус на ранее сфокусированный элемент
   */
  protected toClose(returnFocus: boolean = true): void {
    const sequence = this.frameSequence
    this.closing = true
    this.stopTimeout(TIMEOUT_HIDE_NAME)

    this.startTimeout(async () => {
      if (!this.isSequenceActive(sequence)) {
        return
      }

      this.closing = false
      await this.setOpen(false)
      if (!this.isSequenceActive(sequence)) {
        return
      }

      await this.hook().closing()
      if (!this.isSequenceActive(sequence)) {
        return
      }

      this.resetClicks()
      this.tabIndex().reset(returnFocus)
      this.openEnd.value = false
      this.isMenu.value = false
      this.emit().on(this.item.value)
    }, DELAY_CLOSE, TIMEOUT_CLOSE_NAME)

    this.status().toClose()
  }

  /**
   * Waits for the next animation frame if the current sequence is still active.
   *
   * Ожидает следующий кадр анимации, если текущая последовательность ещё активна.
   * @param sequence frame sequence token / токен последовательности кадров
   * @returns true if execution can continue / true, если выполнение можно продолжать
   */
  protected waitAnimationFrame(sequence: number): Promise<boolean> {
    return new Promise((resolve) => {
      this.frameResolve = resolve
      this.startAnimationFrame(() => {
        this.frameResolve = undefined
        resolve(this.isSequenceActive(sequence))
      })
    })
  }

  /**
   * Changing the location of the menu window.
   *
   * Изменение расположения окна меню.
   * @returns this instance / текущий экземпляр класса
   */
  protected watchCoordinates(): this {
    const sequence = this.frameSequence

    if (this.coordinatesSequence === sequence) {
      return this
    }

    this.coordinatesSequence = sequence

    frame(
      () => {
        const element = this.element().getMain()

        if (element) {
          const isMenu = this.element().isMenuType(element)

          this.isMenu.value = isMenu
          this.styles().updateType(isMenu)

          this.position().updateBody()

          if (isMenu) {
            if (this.position().update()) {
              this.styles().update()

              if (!this.originLocked) {
                this.origin().update()
                this.styles().update()
              }
            }
          } else if (this.coordinates().updateLocation()) {
            this.styles().update()
          }
        }
      },
      () => this.isSequenceActive(sequence)
        && this.item.value
        && !this.status().isHide(),
      () => {
        if (this.coordinatesSequence === sequence) {
          this.coordinatesSequence = undefined
        }
      }
    )

    return this
  }
}

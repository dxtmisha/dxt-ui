// ai-none

import { nextTick, watch } from 'vue'
import { type ConstrEmit, DesignLifecycleDelayAbstract, EventItem, isDomRuntime } from '@dxtmisha/functional'

import type { TooltipPosition } from './TooltipPosition'
import type { TooltipStatus } from './TooltipStatus'
import type { TooltipStyle } from './TooltipStyle'

import type { TooltipProps } from './props'
import type { TooltipEmits } from './types'

/** Timeout identifier for auto-hiding / Идентификатор таймера автоматического скрытия */
const TIMEOUT_HIDE_NAME = 'hide'
/** Timeout identifier for delayed close / Идентификатор таймера задержки закрытия */
const TIMEOUT_CLOSE_NAME = 'to'
/** Flash transition delay in milliseconds / Задержка быстрого переключения в миллисекундах */
const DELAY_FLASH = 48
/** Normal close delay in milliseconds / Обычная задержка закрытия в миллисекундах */
const DELAY_CLOSE = 384
/** Close transition cleanup delay in milliseconds / Задержка очистки после анимации закрытия в миллисекундах */
const DELAY_CLOSE_CLEANUP = 128

/**
 * Class for managing the status of an open tooltip.
 *
 * Класс для управления статусом открытого тултипа.
 */
export class TooltipOpen extends DesignLifecycleDelayAbstract {
  /**
   * Checks whether tooltip auto-open lifecycle should activate immediately.
   *
   * Проверяет, должен ли жизненный цикл автооткрытия тултипа активироваться немедленно.
   * @param props input properties / входные свойства
   * @returns true if tooltip is configured to open / true, если тултип настроен на открытие
   */
  static is(props?: TooltipProps): boolean {
    return Boolean(props?.open)
  }

  /** Sequence counter to cancel stale async transitions / Счётчик последовательности для отмены устаревших асинхронных переходов */
  protected frameSequence: number = 0
  /** Sequence of the last started opening / Последовательность последнего начатого открытия */
  protected openSequence: number = 0
  /** Whether the tooltip is already visible / Виден ли уже тултип */
  protected shown: boolean = false
  /** Last state sent by the tooltip event / Последнее состояние, отправленное событием tooltip */
  protected emittedOpen: boolean = false
  /** Whether the last requested closing is immediate / Мгновенное ли последнее запрошенное закрытие */
  protected flashClose: boolean = false
  /** Unmounted flag to prevent post-unmount transitions / Флаг размонтирования для предотвращения переходов после размонтирования */
  protected unmounted: boolean = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param position function returning position manager / функция, возвращающая менеджер положения элемента
   * @param status function returning status manager / функция, возвращающая менеджер статусов
   * @param style function returning style manager / функция, возвращающая менеджер стилей
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   */
  constructor(
    protected readonly props: Readonly<TooltipProps>,
    protected readonly position: () => TooltipPosition,
    protected readonly status: () => TooltipStatus,
    protected readonly style: () => TooltipStyle,
    protected readonly emits?: ConstrEmit<TooltipEmits>
  ) {
    super()
  }

  /**
   * Setup lifecycle listeners and watchers on mount.
   *
   * Настройка слушателей жизненного цикла и наблюдателей при монтировании.
   */
  override readonly onMounted = (): void => {
    this.unmounted = false
    this.stopAll()
    this
      .registerEventItem(
        'scroll',
        () => new EventItem(window, ['scroll-sync'], this.onScroll)
      )
      .registerEventItem(
        'body',
        () => new EventItem(document.body, ['mouseleave'], this.onScroll)
      )
      .registerEventItem(
        'keydown',
        () => new EventItem<Window, KeyboardEvent>(window, ['keydown'], this.onKeydown, { capture: true })
      )
      .registerEventItem(
        'pointerdown',
        () => new EventItem<Window, PointerEvent>(window, ['pointerdown'], this.onPointerdown, { capture: true })
      )
      .registerEventItem(
        'scrollNested',
        () => new EventItem(window, ['scroll'], this.onScrollNested, { capture: true, passive: true })
      )

    this.registerWatch(
      watch(() => this.props.open, () => {
        this.toggle(Boolean(this.props.open)).then()
      }),
      watch(() => this.status().isText(), (isText) => {
        if (!isText) {
          this.reset()
        } else if (this.props.open) {
          this.toggle(true).then()
        }
      })
    )

    if (this.props.open) {
      this.toggle(true).then()
    }
  }

  /**
   * Cleanup lifecycle listeners, watchers, and timers on unmount.
   *
   * Очистка слушателей жизненного цикла, наблюдателей и таймеров при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.unmounted = true
    this.clearAsync()
    this.stopAll()
  }

  /**
   * Start listening to the events that close a visible tooltip.
   *
   * Запуск прослушивания событий, закрывающих видимый тултип.
   */
  eventStart(): void {
    if (!this.props.embedded && isDomRuntime()) {
      this.startEventItem()
    }
  }

  /**
   * Stop listening to the events that close a visible tooltip.
   *
   * Остановка прослушивания событий, закрывающих видимый тултип.
   */
  eventStop(): void {
    this.stopEventItem()
  }

  /**
   * Cancel hiding the element.
   *
   * Отмена скрытия элемента.
   */
  noHide(): void {
    this.stopTimeout(TIMEOUT_CLOSE_NAME)
  }

  /**
   * Element display management.
   *
   * Управление отображением элемента.
   * @param open display status / статус отображения
   * @param flash immediate display without delay / мгновенное отображение без задержки
   * @returns promise that resolves after toggle initiation / промис, разрешающийся после инициации переключения
   */
  readonly toggle = async (
    open: boolean,
    flash?: boolean
  ): Promise<void> => {
    if (this.unmounted) {
      return
    }

    if (open) {
      this.noHide()
    }

    const status = this.status()

    if (
      (!open || status.isText())
      && (!status.isMatch(open) || (open && this.isOpenInterrupted()))
    ) {
      if (open) {
        this.clearAsync()
      } else {
        this.clearPending()
      }

      const sequence = this.frameSequence

      if (open) {
        this.openSequence = sequence
        this.shown = false
        status.setOpen(open)
        status.setShow(true)

        await nextTick()
        if (sequence !== this.frameSequence || this.unmounted) {
          return
        }

        this.position().update()
        status.setPreparation(true)

        await nextTick()
        if (sequence !== this.frameSequence || this.unmounted) {
          return
        }

        this.startAnimationFrame(() => {
          if (sequence !== this.frameSequence || this.unmounted) {
            return
          }

          this.style().setPreparation(true)
          this.startTimeout(() => {
            if (sequence !== this.frameSequence || this.unmounted) {
              return
            }

            this.startAnimationFrame(() => {
              if (sequence !== this.frameSequence || this.unmounted) {
                return
              }

              this.style().setShow(true)
              this.shown = true
              this.eventStart()
              this.emitTooltip(true)

              const delayHide = Number(this.props.delayHide)

              if (delayHide > 0) {
                this.startTimeout(() => {
                  this.toggle(false).then()
                }, delayHide, TIMEOUT_HIDE_NAME)
              }
            })
          }, flash ? DELAY_FLASH : (this.props.delay ?? 0))
        })
      } else {
        this.flashClose = Boolean(flash)
        this.startTimeout(() => {
          if (sequence !== this.frameSequence || this.unmounted) {
            return
          }

          this.stopTimeout(TIMEOUT_HIDE_NAME)
          this.position().restoreFocus()
          status.setOpen(open)
          this.style().resetShow()
          this.shown = false
          this.eventStop()

          this.startTimeout(() => {
            if (sequence !== this.frameSequence || this.unmounted) {
              return
            }

            status.setShow(false)
            status.setPreparation(false)
            this.emitTooltip(false)
          }, DELAY_CLOSE_CLEANUP)
        }, flash ? DELAY_FLASH : DELAY_CLOSE, TIMEOUT_CLOSE_NAME)
      }
    }
  }

  /**
   * Checks whether the opening was cancelled before the tooltip became visible.
   *
   * Проверяет, было ли открытие отменено до того, как тултип стал виден.
   * @returns true if the opening has to be started again / true, если открытие нужно запустить заново
   */
  protected isOpenInterrupted(): boolean {
    return !this.shown && this.openSequence !== this.frameSequence
  }

  /**
   * Closes the tooltip immediately when there is nothing left to display.
   *
   * Немедленно закрывает тултип, когда отображать больше нечего.
   */
  protected reset(): void {
    const status = this.status()

    this.clearAsync()
    this.eventStop()
    this.position().restoreFocus()
    this.style().resetShow()
    this.shown = false
    status.setOpen(false)
    status.setShow(false)
    status.setPreparation(false)
    this.emitTooltip(false)
  }

  /**
   * Cancels pending animation frames and timers.
   *
   * Отменяет ожидающие кадры анимации и таймеры.
   */
  protected clearAsync(): void {
    this.frameSequence++
    this.stopTimeoutAll()
    this.stopAnimationFrame()
  }

  /**
   * Cancels the pending opening and closing while keeping the automatic hiding timer.
   *
   * Отменяет ожидающие открытие и закрытие, сохраняя таймер автоматического скрытия.
   */
  protected clearPending(): void {
    this.frameSequence++
    this.stopTimeout()
    this.stopTimeout(TIMEOUT_CLOSE_NAME)
    this.stopAnimationFrame()
  }

  /**
   * Sends the tooltip event only when the reported state changes,
   * so every `false` follows its `true`.
   *
   * Отправляет событие tooltip, только когда меняется сообщённое состояние,
   * поэтому каждому `false` предшествует `true`.
   * @param open visibility state / состояние видимости
   */
  protected emitTooltip(open: boolean): void {
    if (this.emittedOpen !== open) {
      this.emittedOpen = open
      this.emits?.('tooltip', open)
    }
  }

  /**
   * Scroll and mouseleave event handler.
   *
   * Обработчик событий скролла и ухода мыши.
   */
  protected readonly onScroll = (): void => {
    // Every call restarts the delay, so a continuous scroll would keep postponing the closing
    if (!this.flashClose || !this.hasTimeout(TIMEOUT_CLOSE_NAME)) {
      this.toggle(false, true).then()
    }
  }

  /**
   * Closes the tooltip by the Escape key.
   *
   * Закрывает тултип клавишей Escape.
   * @param event keyboard event / событие клавиатуры
   */
  protected readonly onKeydown = (event: KeyboardEvent): void => {
    // A tooltip that is already closing must not take the key from the next one
    if (
      event.key === 'Escape'
      && !event.isComposing
      && !this.hasTimeout(TIMEOUT_CLOSE_NAME)
    ) {
      event.preventDefault()
      event.stopPropagation()

      this.position().restoreFocus()
      this.toggle(false, true).then()
    }
  }

  /**
   * Closes the tooltip by pressing outside of it and its control.
   * A tooltip opened by the open property is left to its owner.
   *
   * Закрывает тултип нажатием вне его и его элемента управления.
   * Тултип, открытый свойством open, остаётся под управлением владельца.
   * @param event pointer event / событие указателя
   */
  protected readonly onPointerdown = (event: PointerEvent): void => {
    if (!this.props.open && !this.position().isOwnElement(event.target)) {
      this.onScroll()
    }
  }

  /**
   * Closes the tooltip when a container of its control is scrolled.
   *
   * Закрывает тултип при прокрутке контейнера его элемента управления.
   * @param event scroll event / событие прокрутки
   */
  protected readonly onScrollNested = (event: Event): void => {
    if (event.target instanceof Element && this.position().isControlInside(event.target)) {
      this.onScroll()
    }
  }
}

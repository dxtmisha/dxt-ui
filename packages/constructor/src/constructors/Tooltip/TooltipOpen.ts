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

    this.registerWatch(
      watch(() => this.props.open, () => {
        this.toggle(Boolean(this.props.open)).then()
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
   * Start listening to scroll and mouseleave events.
   *
   * Запуск прослушивания событий скролла и ухода мыши.
   */
  eventStart(): void {
    if (!this.props.embedded && isDomRuntime()) {
      this.startEventItem()
    }
  }

  /**
   * Stop listening to scroll and mouseleave events.
   *
   * Остановка прослушивания событий скролла и ухода мыши.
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
      && !status.isMatch(open)
    ) {
      this.clearAsync()
      const sequence = this.frameSequence

      if (open) {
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
              this.eventStart()
              this.emits?.('tooltip', true)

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
        this.startTimeout(() => {
          if (sequence !== this.frameSequence || this.unmounted) {
            return
          }

          status.setOpen(open)
          this.style().resetShow()
          this.eventStop()

          this.startTimeout(() => {
            if (sequence !== this.frameSequence || this.unmounted) {
              return
            }

            status.setShow(false)
            status.setPreparation(false)
            this.emits?.('tooltip', false)
          }, DELAY_CLOSE_CLEANUP)
        }, flash ? DELAY_FLASH : DELAY_CLOSE, TIMEOUT_CLOSE_NAME)
      }
    }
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
   * Scroll and mouseleave event handler.
   *
   * Обработчик событий скролла и ухода мыши.
   */
  protected readonly onScroll = (): void => {
    this.toggle(false, true).then()
  }
}

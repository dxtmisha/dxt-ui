// ai-none

import { DesignLifecycleDelayAbstract, isDomRuntime } from '@dxtmisha/functional'

import type { TooltipClassesData } from './TooltipClassesData'
import type { TooltipOpen } from './TooltipOpen'
import type { TooltipStatus } from './TooltipStatus'
import type { TooltipStyle } from './TooltipStyle'

import type { TooltipProps } from './props'

/** Debounce delay in milliseconds after mouseover before click toggling is re-enabled / Задержка в миллисекундах после наведения до повторного разрешения переключения кликом */
const DELAY_MOUSEOVER_RESET = 640

/**
 * Class for working with events.
 *
 * Класс для работы с событиями.
 */
export class TooltipEvent extends DesignLifecycleDelayAbstract {
  /** Next transition indicator / Флаг следующего перехода */
  protected next: boolean = false
  /** Animation frame ID for click handler / Идентификатор кадра анимации для обработчика клика */
  protected frameIdClick?: number
  /** Animation frame ID for mouseover handler / Идентификатор кадра анимации для обработчика наведения */
  protected frameIdMouseover?: number
  /** Sequence counter to cancel stale async handlers / Счётчик последовательности для отмены устаревших асинхронных обработчиков */
  protected frameSequence: number = 0
  /** Unmounted flag to prevent post-unmount event actions / Флаг размонтирования для предотвращения действий после размонтирования */
  protected unmounted: boolean = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param classesData function returning class names manager / функция, возвращающая менеджер имен классов
   * @param open function returning open state manager / функция, возвращающая менеджер открытия
   * @param status function returning status manager / функция, возвращающая менеджер статусов
   * @param style function returning style manager / функция, возвращающая менеджер стилей
   */
  constructor(
    protected readonly props: Readonly<TooltipProps>,
    protected readonly classesData: () => TooltipClassesData,
    protected readonly open: () => TooltipOpen,
    protected readonly status: () => TooltipStatus,
    protected readonly style: () => TooltipStyle
  ) {
    super()
  }

  /**
   * Resets unmounted flag on mount.
   *
   * Сбрасывает флаг размонтирования при монтировании.
   */
  override readonly onMounted = (): void => {
    this.unmounted = false
  }

  /**
   * Cleanup pending animation frames and timers on unmount.
   *
   * Очистка ожидающих кадров анимации и таймеров при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.unmounted = true
    this.clearAsync()
  }

  /**
   * Events on clicking an element in a mobile application.
   *
   * События при клике на элементе в мобильном приложении.
   */
  readonly onClick = (): void => {
    if (this.isNotEmbedded() && !this.unmounted && isDomRuntime()) {
      const sequence = this.frameSequence

      if (this.frameIdClick !== undefined && typeof cancelAnimationFrame !== 'undefined') {
        cancelAnimationFrame(this.frameIdClick)
        this.removeAnimationFrame(this.frameIdClick)
        this.frameIdClick = undefined
      }

      let frameId: number | undefined
      let isCompleted = false
      frameId = requestAnimationFrame(async () => {
        isCompleted = true
        if (frameId !== undefined) {
          this.removeAnimationFrame(frameId)
          frameId = undefined
        }
        this.frameIdClick = undefined
        if (sequence !== this.frameSequence || this.unmounted) {
          return
        }

        if (!this.next) {
          this.stopTimeout()
          await this.open().toggle(!this.status().open.value, true)
          if (sequence === this.frameSequence && !this.unmounted) {
            this.next = false
          }
        }
      })

      if (!isCompleted) {
        this.frameIdClick = frameId
        this.registerAnimationFrame(frameId)
      }
    }
  }

  /**
   * Element management events on losing focus.
   *
   * События управления элементом при потере фокуса.
   * @param event mouse event / событие мыши
   */
  readonly onMouseout = ({ relatedTarget }: MouseEvent): void => {
    if (
      this.isNotEmbedded()
      && !this.unmounted
      && relatedTarget
    ) {
      this.open().toggle(
        Boolean(this.classesData().findControlByTarget(relatedTarget))
      ).then()
    }
  }

  /**
   * Element management events on receiving focus.
   *
   * События управления элементом при получении фокуса.
   * @param event mouse event / событие мыши
   */
  readonly onMouseover = ({ target }: MouseEvent): void => {
    if (this.isNotEmbedded() && !this.unmounted && isDomRuntime()) {
      this.stopTimeout()
      this.next = true

      const sequence = this.frameSequence

      if (this.frameIdMouseover !== undefined && typeof cancelAnimationFrame !== 'undefined') {
        cancelAnimationFrame(this.frameIdMouseover)
        this.removeAnimationFrame(this.frameIdMouseover)
        this.frameIdMouseover = undefined
      }

      let frameId: number | undefined
      let isCompleted = false
      frameId = requestAnimationFrame(async () => {
        isCompleted = true
        if (frameId !== undefined) {
          this.removeAnimationFrame(frameId)
          frameId = undefined
        }
        this.frameIdMouseover = undefined
        if (sequence !== this.frameSequence || this.unmounted) {
          return
        }

        await this.open().toggle(
          Boolean(this.classesData().findControlByTarget(target))
        )

        if (sequence !== this.frameSequence || this.unmounted) {
          return
        }

        this.startTimeout(() => {
          this.next = false
        }, DELAY_MOUSEOVER_RESET)
      })

      if (!isCompleted) {
        this.frameIdMouseover = frameId
        this.registerAnimationFrame(frameId)
      }
    }
  }

  /**
   * Element management events on receiving focus on the tooltip itself.
   *
   * События управления элементом при получении фокуса на самом тултипе.
   */
  readonly onMouseoverTooltip = (): void => {
    if (!this.unmounted) {
      this.open().noHide()
    }
  }

  /**
   * Event of the end of the transition.
   *
   * Событие окончания трансформации.
   * @param event event data / данные события
   */
  readonly onTransitionend = (event: TransitionEvent): void => {
    if (
      !this.unmounted
      && event.propertyName === 'transform'
      && this.status().open.value
    ) {
      this.style().setMove(true)
    }
  }

  /**
   * Checks if the component is not embedded.
   *
   * Проверяет, не встроен ли компонент.
   * @returns true if not embedded / true, если не встроен
   */
  protected isNotEmbedded(): boolean {
    return !this.props.embedded
  }

  /**
   * Cancels all pending animation frames and timeouts.
   *
   * Отменяет все ожидающие кадры анимации и таймауты.
   */
  protected clearAsync(): void {
    this.frameSequence++
    this.next = false
    this.stopTimeout()

    this.stopAnimationFrame()
    this.frameIdClick = undefined
    this.frameIdMouseover = undefined
  }
}

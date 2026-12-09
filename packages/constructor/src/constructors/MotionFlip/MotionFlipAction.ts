// ai-none

import { DesignLifecycleDelayAbstract, isDomRuntime } from '@dxtmisha/functional'

import type { MotionFlipCallback } from './basicTypes'
import type { MotionFlipElement } from './MotionFlipElement'
import type { MotionFlipItems } from './MotionFlipItems'
import type { MotionFlipProps } from './props'

/**
 * Fallback timeout in milliseconds before resetting active FLIP animation.
 *
 * Запасной таймаут в миллисекундах перед сбросом активной FLIP-анимации.
 */
const MOTION_FLIP_RESET_TIMEOUT_MS = 1024

/**
 * Class for managing FLIP animation actions and updates.
 * Coordinates two-frame layout transitions (`freeze` -> `go`), transition-end resets, fallback timeout cleanup, memory release, and unmount disposal.
 *
 * Класс для управления действиями и обновлениями FLIP-анимации.
 * Координирует двухкадровые переходы макета (`freeze` -> `go`), сброс по окончании перехода, запасной таймаут, освобождение памяти и очистку при размонтировании.
 */
export class MotionFlipAction extends DesignLifecycleDelayAbstract {
  /** Flag indicating whether a FLIP animation or update is currently active / Флаг активности FLIP-анимации или обновления */
  protected isAnimating = false

  /** Flag indicating active transition cleanup / Флаг активности завершения перехода */
  protected isTransitioning = false

  /** Counter of currently executing manual update callbacks / Счётчик выполняющихся ручных колбэков в update */
  protected updateCount = 0

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param elementManager element manager getter / геттер менеджера элемента
   * @param items item list controller getter / геттер контроллера списка элементов
   */
  constructor(
    protected readonly props: Readonly<MotionFlipProps>,
    protected readonly elementManager: () => MotionFlipElement,
    protected readonly items: () => MotionFlipItems
  ) {
    super()
  }

  /**
   * Checks if a FLIP animation or update cycle is currently active.
   *
   * Проверяет, активна ли сейчас FLIP-анимация или цикл обновления.
   * @returns true if animation or update is in progress / true, если анимация или обновление выполняется
   */
  isActive(): boolean {
    return this.isAnimating
  }

  /**
   * Checks if element is available and animation is enabled.
   *
   * Проверяет, доступен ли элемент и включена ли анимация.
   * @returns true if animation is enabled and element exists / true, если анимация включена и элемент существует
   */
  isEnable(): boolean {
    return !this.props.disabled && this.elementManager().isEnable()
  }

  /**
   * Checks if a manual update callback is currently running so automatic observers avoid duplicate triggers.
   *
   * Проверяет, выполняется ли сейчас ручной колбэк обновления, чтобы автоматические наблюдатели не запускали дублирующую анимацию.
   * @returns true while update callback is executing / true во время выполнения колбэка update
   */
  isUpdate(): boolean {
    return this.updateCount > 0
  }

  /**
   * FLIP update animation handler.
   *
   * Обработчик обновления FLIP-анимации.
   * @param callback function performing DOM updates / функция, выполняющая обновления DOM
   * @returns promise resolving when update sequence completes / промис, завершающийся при завершении обновления
   */
  readonly update = async (callback: MotionFlipCallback): Promise<void> => {
    if (this.isEnable()) {
      if (this.isAnimating) {
        this.stop()
      }

      this.isAnimating = true
      this.updateCount++
      this.items().init()

      try {
        await callback()
      } catch (error) {
        this.updateCount = Math.max(0, this.updateCount - 1)

        if (
          this.updateCount === 0
          && !this.isAnimationScheduled()
        ) {
          this.isAnimating = false

          if (!this.props.auto) {
            this.items().clear()
          }
        }

        throw error
      }

      this.updateCount = Math.max(0, this.updateCount - 1)

      if (this.isEnable()) {
        this.go()
      } else if (this.updateCount === 0) {
        if (this.isAnimationScheduled()) {
          this.stop()
        } else {
          this.isAnimating = false
        }

        if (!this.props.auto) {
          this.items().clear()
        }
      }

      return
    }

    await callback()
  }

  /**
   * Resets animation state and clears timers.
   *
   * Сбрасывает состояние анимации и очищает таймеры.
   */
  readonly reset = (): void => {
    if (!isDomRuntime()) {
      this.stop()

      if (!this.props.auto) {
        this.items().clear()
      }

      return
    }

    if (!this.isTransitioning) {
      this.isTransitioning = true

      this.startAnimationFrame(() => {
        this.stop()

        if (
          this.props.auto
          && this.isEnable()
        ) {
          this.items().init()
        } else {
          this.items().clear()
        }
      })
    }
  }

  /**
   * Triggers the FLIP animation frame updates when at least one item changed geometry or entered.
   *
   * Запускает обновление кадров FLIP-анимации, если хотя бы один элемент изменил геометрию или появился.
   */
  readonly go = (): void => {
    this.stop()

    if (
      !isDomRuntime()
      || !this.isEnable()
    ) {
      if (!this.props.auto) {
        this.items().clear()
      }

      return
    }

    this.isAnimating = true

    this.startAnimationFrame(() => {
      if (
        this.isEnable()
        && this.items().update()
      ) {
        this.elementManager().addClassFreeze()

        this.startAnimationFrame(() => {
          if (this.isEnable()) {
            this.elementManager().addClassGo()

            this.startTimeout(() => this.reset(), MOTION_FLIP_RESET_TIMEOUT_MS)
          } else {
            this.stop()

            if (!this.props.auto) {
              this.items().clear()
            }
          }
        })
      } else {
        this.isAnimating = false

        if (
          this.props.auto
          && this.isEnable()
        ) {
          this.items().init()
        } else {
          this.items().clear()
        }
      }
    })
  }

  /**
   * Handles transition end event to clear animation state.
   *
   * Обрабатывает событие окончания перехода для сброса состояния анимации.
   * @param event transition event / событие перехода
   */
  readonly onTransition = (event: TransitionEvent): void => {
    if (this.items().resetItem(event)) {
      this.reset()
    }
  }

  /**
   * Cleans up pending animation frames, timers, and tracked item references when component unmounts.
   *
   * Очищает ожидающие кадры анимации, таймеры и отслеживаемые ссылки на элементы при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stop()
    this.items().clear()
  }

  /**
   * Stops active FLIP animation, cancels pending animation frames and fallback timeouts, and resets element and item states.
   *
   * Останавливает активную FLIP-анимацию, отменяет ожидающие кадры анимации и запасные таймеры, а также сбрасывает состояния элемента и дочерних элементов.
   */
  readonly stop = (): void => {
    this.stopAnimationFrame()
    this.stopTimeout()

    this.isAnimating = false
    this.isTransitioning = false
    this.elementManager().resetStatus()
    this.items().reset()
  }

  /**
   * Checks whether an animation frame or fallback reset timeout is currently scheduled.
   *
   * Проверяет, запланирован ли в данный момент кадр анимации или запасной таймаут сброса.
   * @returns true if a frame or timeout is pending / true, если ожидает кадр или таймаут
   */
  protected isAnimationScheduled(): boolean {
    return Boolean(this.animationFrameStops?.length) || this.hasTimeout()
  }
}

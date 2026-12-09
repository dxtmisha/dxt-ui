// ai-none

import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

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
 * Coordinates two-frame layout transitions (`freeze` -> `go`), transition-end resets, fallback timeout cleanup, and unmount disposal.
 *
 * Класс для управления действиями и обновлениями FLIP-анимации.
 * Координирует двухкадровые переходы макета (`freeze` -> `go`), сброс по окончании перехода, запасной таймаут и очистку при размонтировании.
 */
export class MotionFlipAction extends DesignLifecycleDelayAbstract {
  /** Flag indicating whether a FLIP animation or update is currently active / Флаг активности FLIP-анимации или обновления */
  protected isAnimating = false

  /** Flag indicating active transition cleanup / Флаг активности завершения перехода */
  protected isTransitioning = false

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
   * FLIP update animation handler.
   *
   * Обработчик обновления FLIP-анимации.
   * @param callback function performing DOM updates / функция, выполняющая обновления DOM
   * @returns promise resolving when update sequence completes / промис, завершающийся при завершении обновления
   */
  readonly update = async (callback: MotionFlipCallback): Promise<void> => {
    if (this.isEnable()) {
      this.isAnimating = true
      this.items().init()

      try {
        await callback()
      } catch (error) {
        this.isAnimating = false
        throw error
      }

      if (this.isEnable()) {
        this.go()
      } else {
        this.isAnimating = false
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
    if (!this.isTransitioning) {
      this.isTransitioning = true

      this.startAnimationFrame(() => {
        this.stop()

        if (this.props.auto) {
          this.items().init()
        }
      })
    }
  }

  /**
   * Triggers the FLIP animation frame updates.
   *
   * Запускает обновление кадров FLIP-анимации.
   */
  readonly go = (): void => {
    this.stop()
    this.isAnimating = true

    this.startAnimationFrame(() => {
      this.items().update()
      this.elementManager().addClassFreeze()

      this.startAnimationFrame(() => {
        this.elementManager().addClassGo()

        this.startTimeout(() => this.reset(), MOTION_FLIP_RESET_TIMEOUT_MS)
      })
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
   * Cleans up pending animation frames and timers when component unmounts.
   *
   * Очищает ожидающие кадры анимации и таймеры при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stop()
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
}

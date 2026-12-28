// ai-none

import { ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  isDomRuntime,
  ResumableTimer
} from '@dxtmisha/functional'

import type { CarouselSelected } from './CarouselSelected'
import type { CarouselProps } from './props'
import type { CarouselEmits } from './types'

/**
 * Manages automatic slide advancement using `ResumableTimer`, honoring hover/focus/interaction
 * pause rules, document visibility, and `prefers-reduced-motion`.
 *
 * Управляет автоматическим переключением слайдов через `ResumableTimer` с учётом паузы при наведении,
 * фокусе, взаимодействии, видимости вкладки и настройки `prefers-reduced-motion`.
 */
export class CarouselAutoplay extends DesignLifecycleAbstract {
  /**
   * Checks whether autoplay is configured for the given properties.
   *
   * Проверяет, включено ли автовоспроизведение для переданных свойств.
   * @param props component properties / свойства компонента
   * @returns true if autoplay is enabled / true, если автовоспроизведение включено
   */
  static is(props?: Readonly<CarouselProps>): boolean {
    if (props?.autoplayOnHover) {
      return true
    }

    if (!props?.autoplay) {
      return false
    }

    if (typeof props.autoplay === 'number') {
      return Number.isFinite(props.autoplay) && props.autoplay > 0
    }

    return true
  }

  /** Whether autoplay timer is actively running / Активно ли в данный момент автовоспроизведение */
  readonly isPlaying = ref<boolean>(false)
  /** Whether the user explicitly paused autoplay / Поставил ли пользователь автовоспроизведение на паузу */
  readonly isUserPaused = ref<boolean>(false)

  /** Active resumable timer instance / Активный экземпляр ResumableTimer */
  protected timer?: ResumableTimer
  /** Whether pointer is currently hovering the carousel / Находится ли указатель над каруселью */
  protected isHovering: boolean = false
  /** Whether keyboard focus is currently inside the carousel / Находится ли фокус внутри карусели */
  protected isFocused: boolean = false

  /**
   * Constructor for CarouselAutoplay.
   *
   * Конструктор для CarouselAutoplay.
   * @param props component properties / свойства компонента
   * @param selected lazy getter for slide selection manager / ленивый геттер менеджера выбора слайдов
   * @param getMaxIndex callback returning maximum reachable slide index / колбэк максимального достижимого индекса
   * @param emits component event emitter / функция отправки событий компонента
   */
  constructor(
    protected readonly props: Readonly<CarouselProps>,
    protected readonly selected: () => CarouselSelected,
    protected readonly getMaxIndex: () => number,
    protected readonly emits?: ConstrEmit<CarouselEmits>
  ) {
    super()
  }

  /**
   * Starts or resumes automatic playback.
   *
   * Запускает или возобновляет автоматическое воспроизведение.
   */
  readonly play = (): void => {
    if (!CarouselAutoplay.is(this.props) || this.isReducedMotion()) {
      return
    }

    this.isUserPaused.value = false
    this.setPlaying(true)
    this.syncTimer()
  }

  /**
   * Pauses automatic playback.
   *
   * Ставит автоматическое воспроизведение на паузу.
   */
  readonly pause = (): void => {
    this.isUserPaused.value = true
    this.clearTimer()
    this.setPlaying(false)
  }

  /**
   * Toggles automatic playback between playing and paused states.
   *
   * Переключает автоматическое воспроизведение между запуском и паузой.
   */
  readonly toggle = (): void => {
    if (this.isPlaying.value) {
      this.pause()
    } else {
      this.play()
    }
  }

  /**
   * Handles pointer entering the carousel root.
   *
   * Обрабатывает наведение указателя на карусель.
   */
  readonly onMouseenter = (): void => {
    this.isHovering = true

    if (this.props.autoplayOnHover) {
      if (!this.isReducedMotion()) {
        this.isUserPaused.value = false
        this.setPlaying(true)
        this.syncTimer()
      }
      return
    }

    if (this.props.pauseOnHover !== false) {
      this.timer?.pause()
    }
  }

  /**
   * Handles pointer leaving the carousel root.
   *
   * Обрабатывает уход указателя с карусели.
   */
  readonly onMouseleave = (): void => {
    this.isHovering = false

    if (this.props.autoplayOnHover) {
      this.clearTimer()
      this.setPlaying(false)
      return
    }

    this.resumeIfAllowed()
  }

  /**
   * Handles keyboard focus entering the carousel root.
   *
   * Обрабатывает вход фокуса клавиатуры в карусель.
   */
  readonly onFocusin = (): void => {
    this.isFocused = true

    if (this.props.pauseOnFocus !== false) {
      this.timer?.pause()
    }
  }

  /**
   * Handles keyboard focus leaving the carousel root.
   *
   * Обрабатывает выход фокуса клавиатуры из карусели.
   * @param event native focus event / нативное событие фокуса
   */
  readonly onFocusout = (event: FocusEvent): void => {
    const currentTarget = event.currentTarget
    const relatedTarget = event.relatedTarget

    if (
      currentTarget instanceof Node
      && relatedTarget instanceof Node
      && currentTarget.contains(relatedTarget)
    ) {
      return
    }

    this.isFocused = false
    this.resumeIfAllowed()
  }

  /**
   * Responds to manual navigation interactions.
   *
   * Реагирует на ручные действия навигации пользователя.
   */
  readonly onInteraction = (): void => {
    if (!this.isPlaying.value) {
      return
    }

    if (this.props.pauseOnInteraction) {
      this.pause()
      return
    }

    this.restartTimer()
  }

  /**
   * Starts autoplay if enabled and attaches visibility change listeners on mount.
   *
   * Запускает автовоспроизведение при включённом режиме и подключает слушатель видимости вкладки.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()

    if (isDomRuntime() && typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.onVisibilityChange)
    }

    if (!this.props.autoplayOnHover && CarouselAutoplay.is(this.props) && !this.isReducedMotion()) {
      this.isUserPaused.value = false
      this.setPlaying(true)
      this.syncTimer()
    }

    this.registerWatch(
      watch(
        () => [this.props.autoplay, this.props.autoplayDelay, this.props.autoplayOnHover],
        () => {
          const shouldPlay = this.props.autoplayOnHover
            ? this.isHovering
            : CarouselAutoplay.is(this.props)

          if (shouldPlay && !this.isUserPaused.value && !this.isReducedMotion()) {
            this.setPlaying(true)
            this.restartTimer()
          } else {
            this.clearTimer()
            this.setPlaying(false)
          }
        }
      )
    )
  }

  /**
   * Clears active timers and listeners on unmount.
   *
   * Очищает активные таймеры и слушатели при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    if (isDomRuntime() && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityChange)
    }

    this.clearTimer()
    this.setPlaying(false)
  }

  /**
   * Computes the active autoplay interval in milliseconds.
   *
   * Вычисляет активный интервал автовоспроизведения в миллисекундах.
   * @returns delay in milliseconds / задержка в миллисекундах
   */
  protected getDelay(): number {
    if (typeof this.props.autoplay === 'number' && this.props.autoplay > 0) {
      return this.props.autoplay
    }

    const delay = this.props.autoplayDelay ?? 5000
    return delay > 0 ? delay : 5000
  }

  /**
   * Checks whether the user prefers reduced motion.
   *
   * Проверяет, включён ли режим уменьшенной анимации у пользователя.
   * @returns true if reduced motion is preferred / true, если предпочтительна уменьшенная анимация
   */
  protected isReducedMotion(): boolean {
    return (
      isDomRuntime()
      && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  }

  /**
   * Checks whether autoplay is temporarily suspended by hover, focus, or hidden tab.
   *
   * Проверяет, приостановлено ли автовоспроизведение из-за наведения, фокуса или скрытой вкладки.
   * @returns true if temporarily suspended / true, если временно приостановлено
   */
  protected isSuspended(): boolean {
    const hoverSuspended = !this.props.autoplayOnHover && this.isHovering && this.props.pauseOnHover !== false
    const focusSuspended = this.isFocused && this.props.pauseOnFocus !== false
    const hiddenSuspended = isDomRuntime() && typeof document !== 'undefined' && document.hidden

    return hoverSuspended || focusSuspended || hiddenSuspended
  }

  /**
   * Updates playing state and emits `autoplayChange` when it changes.
   *
   * Обновляет состояние воспроизведения и отправляет `autoplayChange` при изменении.
   * @param nextPlaying next playing state / новое состояние воспроизведения
   */
  protected setPlaying(nextPlaying: boolean): void {
    if (this.isPlaying.value !== nextPlaying) {
      this.isPlaying.value = nextPlaying
      this.emits?.('autoplayChange', nextPlaying)
    }
  }

  /**
   * Creates or starts the autoplay timer if allowed.
   *
   * Создаёт и запускает таймер автовоспроизведения при разрешённом состоянии.
   */
  protected syncTimer(): void {
    if (!this.isPlaying.value || this.isUserPaused.value || !CarouselAutoplay.is(this.props)) {
      return
    }

    if (!this.timer) {
      this.timer = new ResumableTimer(
        this.onTick,
        this.getDelay(),
        this.isSuspended()
      )
      return
    }

    if (!this.isSuspended()) {
      this.timer.resume()
    }
  }

  /**
   * Clears and recreates the autoplay timer with a fresh interval.
   *
   * Сбрасывает и пересоздаёт таймер автовоспроизведения с полным интервалом.
   */
  protected restartTimer(): void {
    this.clearTimer()
    this.syncTimer()
  }

  /**
   * Resumes a paused timer if autoplay is enabled and not suspended.
   *
   * Возобновляет таймер, если автовоспроизведение активно и не заблокировано.
   */
  protected resumeIfAllowed(): void {
    if (this.isPlaying.value && !this.isUserPaused.value && !this.isSuspended()) {
      if (this.timer) {
        this.timer.resume()
      } else {
        this.syncTimer()
      }
    }
  }

  /**
   * Clears the active ResumableTimer instance.
   *
   * Очищает активный экземпляр ResumableTimer.
   */
  protected clearTimer(): void {
    this.timer?.clear()
    this.timer = undefined
  }

  /**
   * Advances one slide in the configured direction and schedules the next tick if allowed.
   *
   * Переключает слайд в заданном направлении и планирует следующий шаг, если это возможно.
   */
  protected readonly onTick = (): void => {
    this.timer = undefined

    if (!this.isPlaying.value || this.isUserPaused.value || this.isSuspended() || this.isReducedMotion()) {
      return
    }

    const maxIndex = Math.max(1, this.getMaxIndex())
    const current = this.selected().get()
    const direction = this.props.autoplayDirection ?? 'next'

    if (direction === 'previous') {
      if (current <= 1 && !this.props.loop) {
        this.pause()
        return
      }
      this.selected().previous()
    } else {
      if (current >= maxIndex && !this.props.loop) {
        this.pause()
        return
      }
      this.selected().next()
    }

    this.syncTimer()
  }

  /**
   * Suspends or resumes autoplay when document visibility changes.
   *
   * Приостанавливает или возобновляет автовоспроизведение при смене видимости вкладки.
   */
  protected readonly onVisibilityChange = (): void => {
    if (typeof document !== 'undefined' && document.hidden) {
      this.timer?.pause()
    } else {
      this.resumeIfAllowed()
    }
  }
}

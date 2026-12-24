import { computed, getCurrentScope, onScopeDispose, ref, type ComputedRef } from 'vue'
import { secondToTime } from '@dxtmisha/functional-basic'

/** Default countdown tick interval in milliseconds / Интервал обновления таймера по умолчанию в миллисекундах */
const DEFAULT_TIMER_INTERVAL = 1000

/** Configuration options for `useTimerRef` / Настройки для `useTimerRef` */
export interface UseTimerRefOptions {
  /** Tick interval in milliseconds (default: 1000) / Интервал обновления в миллисекундах (по умолчанию: 1000) */
  interval?: number
  /** Force `HH:MM:SS` format in `format` / Принудительно использовать формат `HH:MM:SS` в `format` */
  hasHour?: boolean
  /** Callback invoked when the countdown reaches zero / Функция, вызываемая по завершении обратного отсчёта */
  onFinish?: () => void
}

/** Return contract for `useTimerRef` / Возвращаемый контракт `useTimerRef` */
export interface UseTimerRefReturn {
  /** Remaining time in milliseconds / Оставшееся время в миллисекундах */
  remaining: ComputedRef<number>
  /** Remaining whole seconds (rounded up) / Оставшиеся целые секунды (с округлением вверх) */
  seconds: ComputedRef<number>
  /** Formatted remaining time (`MM:SS` or `HH:MM:SS`), empty when inactive / Отформатированное время (`MM:SS` или `HH:MM:SS`), пусто при остановке */
  format: ComputedRef<string>
  /** Whether the countdown is currently running / Запущен ли сейчас таймер */
  isActive: ComputedRef<boolean>
  /** Starts or restarts the countdown for the given delay in milliseconds / Запускает или перезапускает таймер на указанное время в мс */
  start(delay: number): void
  /** Stops the countdown and clears remaining time / Останавливает таймер и сбрасывает оставшееся время */
  stop(): void
}

/**
 * Reactive countdown timer composable backed by `secondToTime`, with automatic cleanup on scope dispose.
 *
 * Реактивный composable таймера обратного отсчёта на базе `secondToTime` с автоматической очисткой при уничтожении области видимости.
 * @param options Optional timer configuration / Необязательные настройки таймера
 * @returns Reactive countdown state and start/stop controls / Реактивное состояние таймера и методы управления
 */
export function useTimerRef(options: UseTimerRefOptions = {}): UseTimerRefReturn {
  const {
    interval = DEFAULT_TIMER_INTERVAL,
    hasHour = false,
    onFinish
  } = options

  /** Validated tick interval in milliseconds / Проверенный интервал обновления в миллисекундах */
  const tickInterval = Number.isFinite(interval) && interval > 0
    ? interval
    : DEFAULT_TIMER_INTERVAL

  /** Target timestamp when the countdown finishes / Временная метка окончания отсчёта */
  const endsAt = ref(0)
  /** Current tick timestamp / Текущая временная метка */
  const clock = ref(0)
  /** Active interval handle / Идентификатор активного интервала */
  let handle: ReturnType<typeof setInterval> | undefined

  /** Remaining time in milliseconds / Оставшееся время в миллисекундах */
  const remaining = computed(() => Math.max(0, endsAt.value - clock.value))
  /** Remaining whole seconds / Оставшиеся целые секунды */
  const seconds = computed(() => Math.ceil(remaining.value / 1000))
  /** Formatted remaining time string / Отформатированное оставшееся время */
  const format = computed(() => (seconds.value > 0 ? secondToTime(seconds.value, hasHour) : ''))
  /** Whether the timer is active / Активен ли таймер */
  const isActive = computed(() => remaining.value > 0)

  /**
   * Clears the active interval handle.
   *
   * Очищает активный интервал.
   */
  const clearHandle = (): void => {
    if (handle !== undefined) {
      clearInterval(handle)
      handle = undefined
    }
  }

  /**
   * Stops the countdown and resets remaining time.
   *
   * Останавливает таймер и сбрасывает оставшееся время.
   */
  const stop = (): void => {
    clearHandle()
    endsAt.value = 0
    clock.value = 0
  }

  /**
   * Advances the countdown clock and invokes `onFinish` once expired.
   *
   * Обновляет отсчёт и вызывает `onFinish` по истечении времени.
   */
  const tick = (): void => {
    clock.value = Date.now()

    if (clock.value >= endsAt.value) {
      stop()
      onFinish?.()
    }
  }

  /**
   * Starts or restarts the countdown for the specified duration.
   *
   * Запускает или перезапускает таймер на указанную длительность.
   * @param delay Duration in milliseconds / Длительность в миллисекундах
   */
  const start = (delay: number): void => {
    if (!Number.isFinite(delay) || delay <= 0) {
      stop()
      return
    }

    clearHandle()
    clock.value = Date.now()
    endsAt.value = clock.value + delay
    handle = setInterval(tick, tickInterval)
  }

  if (getCurrentScope()) {
    onScopeDispose(stop)
  }

  return {
    remaining,
    seconds,
    format,
    isActive,
    start,
    stop
  }
}

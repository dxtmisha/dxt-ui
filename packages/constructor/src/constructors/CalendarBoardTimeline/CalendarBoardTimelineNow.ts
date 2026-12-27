import { ref } from 'vue'
import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

import type { CalendarBoardTimelineProps } from './props'

/** Update interval for the current-time indicator line (60 seconds) / Интервал обновления линии текущего времени (60 с) */
const NOW_REFRESH_INTERVAL_MS = 60_000

/**
 * Tracks the current local time-of-day in minutes for the horizontal "now" indicator line.
 * Strictly client-only (undefined during SSR) with automatic timer cleanup via DesignLifecycleDelayAbstract.
 *
 * Отслеживает текущее локальное время суток в минутах для горизонтальной линии текущего времени.
 * Строго клиентский (undefined при SSR) с автоматической очисткой таймера через DesignLifecycleDelayAbstract.
 */
export class CalendarBoardTimelineNow extends DesignLifecycleDelayAbstract {
  /**
   * Checks whether the current-time indicator is enabled.
   *
   * Проверяет, включён ли индикатор текущего времени.
   * @param props component properties / свойства компонента
   * @returns true when showNowIndicator is enabled / true, если индикатор включён
   */
  static is(props?: Readonly<CalendarBoardTimelineProps>): boolean {
    return props?.showNowIndicator !== false
  }

  /** Reactive minutes elapsed since local midnight (undefined during SSR) / Реактивные минуты от полуночи */
  readonly minutes = ref<number | undefined>(undefined)

  /**
   * Constructor for CalendarBoardTimelineNow.
   *
   * Конструктор для CalendarBoardTimelineNow.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<CalendarBoardTimelineProps>
  ) {
    super()
  }

  /**
   * Initializes current local time on client mount and schedules periodic refresh.
   *
   * Инициализирует текущее время на клиенте и запускает периодическое обновление.
   */
  override readonly onMounted = (): void => {
    this.refresh()
    this.scheduleNext()
  }

  /**
   * Stops pending refresh timers on unmount.
   *
   * Останавливает ожидающие таймеры при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopTimeout('now')
  }

  /**
   * Updates minutes to current local clock time.
   *
   * Обновляет минуты по текущему локальному времени.
   */
  refresh(): void {
    const now = new Date()
    this.minutes.value = now.getHours() * 60 + now.getMinutes()
  }

  /**
   * Schedules the next 1-minute refresh tick.
   *
   * Планирует следующее обновление через минуту.
   */
  protected scheduleNext(): void {
    this.startTimeout(() => {
      this.refresh()
      this.scheduleNext()
    }, NOW_REFRESH_INTERVAL_MS, 'now')
  }
}

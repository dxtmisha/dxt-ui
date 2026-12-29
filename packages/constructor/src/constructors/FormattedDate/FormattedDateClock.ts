import { ref, watch } from 'vue'
import { DesignLifecycleAbstract, ResumableTimer } from '@dxtmisha/functional'

import type { FormattedDateProps } from './props'

/** Interval while the difference is under a minute / Интервал, пока разница меньше минуты */
const DELAY_SECONDS = 1000
/** Interval for a bigger difference / Интервал при большей разнице */
const DELAY_MINUTES = 60000

/**
 * Updates relative time while the component is mounted. Does nothing on the server.
 *
 * Обновляет относительное время, пока компонент смонтирован. На сервере ничего не делает.
 */
export class FormattedDateClock extends DesignLifecycleAbstract {
  /** Number of passed updates, read it to follow them / Количество обновлений, чтение подписывает на них */
  readonly tick = ref(0)

  /** Timer of the next update / Таймер следующего обновления */
  protected timer?: ResumableTimer

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param getDate shown date / отображаемая дата
   */
  constructor(
    protected readonly props: Readonly<FormattedDateProps>,
    protected readonly getDate: () => Date | undefined
  ) {
    super()
  }

  /** Starts updating after mounting / Запускает обновление после монтирования */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(watch(() => [this.props.relative, this.props.value], () => this.start()))
    this.start()
  }

  /** Stops updating / Останавливает обновление */
  override readonly onUnmounted = (): void => {
    this.timer?.clear()
    this.stopWatch()
  }

  /**
   * Interval to the next update.
   *
   * Интервал до следующего обновления.
   * @param date shown date / отображаемая дата
   * @returns delay in milliseconds / задержка в миллисекундах
   */
  protected getDelay(date: Date): number {
    return Math.abs(Date.now() - date.getTime()) < DELAY_MINUTES ? DELAY_SECONDS : DELAY_MINUTES
  }

  /** Plans the next update when the time is relative / Планирует следующее обновление для относительного времени */
  protected start(): void {
    this.timer?.clear()
    this.timer = undefined

    const date = this.getDate()

    if (this.props.relative && date) {
      this.timer = new ResumableTimer(this.onTick, this.getDelay(date))
    }
  }

  /** Updates the value and plans the next update / Обновляет значение и планирует следующее обновление */
  protected readonly onTick = (): void => {
    this.tick.value++
    this.start()
  }
}

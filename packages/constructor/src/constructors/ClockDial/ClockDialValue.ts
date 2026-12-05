// ai-none

import { GeoIntl, isNull, toNumber } from '@dxtmisha/functional'

import type { ModelValueInclude } from '../../classes/ModelValueInclude'
import type { ClockDialProps } from './props'

/** Reference year for constructing local time formatting Date / Базовый год для создания локального объекта Date при форматировании времени */
const REFERENCE_YEAR = 1970

/**
 * Class for managing time values (hour, minute, second, selected value) for ClockDial.
 * Provides visibility checks for clock hands and center text, localized time formatting for ARIA, and model value updates.
 *
 * Класс для управления значениями времени (час, минута, секунда, выбранное значение) для ClockDial.
 * Обеспечивает проверки видимости стрелок и центрального текста, локализованное форматирование времени для ARIA и обновление значения модели.
 */
export class ClockDialValue {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component input properties / входные свойства компонента
   * @param model model value helper factory / фабрика помощника значения модели
   */
  constructor(
    protected readonly props: Readonly<ClockDialProps>,
    protected readonly model: () => ModelValueInclude<number>
  ) {}

  /**
   * Current hour value or 0.
   *
   * Текущее значение часа или 0.
   * @returns hour value / значение часа
   */
  get hour(): number {
    return toNumber(this.props.hour)
  }

  /**
   * Current minute value or 0.
   *
   * Текущее значение минуты или 0.
   * @returns minute value / значение минуты
   */
  get minute(): number {
    return toNumber(this.props.minute)
  }

  /**
   * Current second value or 0.
   *
   * Текущее значение секунды или 0.
   * @returns second value / значение секунды
   */
  get second(): number {
    return toNumber(this.props.second)
  }

  /**
   * Formatted time string representation for ARIA and screen readers.
   *
   * Форматированная строка времени для ARIA и программ чтения с экрана.
   * @returns formatted time string / форматированная строка времени
   */
  get text(): string {
    const date = new Date(REFERENCE_YEAR, 0, 1, this.hour, this.minute, this.second)

    return new GeoIntl().date(
      date,
      this.isSecondVisible() ? 'time' : 'hour-minute',
      undefined,
      this.props.type === '24'
    )
  }

  /**
   * Current selected value or 0.
   *
   * Текущее выбранное значение или 0.
   * @returns selected numeric value / выбранное числовое значение
   */
  get value(): number {
    return toNumber(this.model().get())
  }

  /**
   * Whether the selected pointer arrow is visible.
   *
   * Отображается ли стрелка выбранного значения.
   * @returns boolean visibility / флаг видимости
   */
  isArrowSelectVisible(): boolean {
    return this.isSelectVisible() && (this.props.type !== '12' || this.value > 0)
  }

  /**
   * Whether the hour hand is visible.
   *
   * Отображается ли часовая стрелка.
   * @returns boolean visibility / флаг видимости
   */
  isHourVisible(): boolean {
    return !isNull(this.props.hour) && !Number.isNaN(this.props.hour)
  }

  /**
   * Whether the minute hand is visible.
   *
   * Отображается ли минутная стрелка.
   * @returns boolean visibility / флаг видимости
   */
  isMinuteVisible(): boolean {
    return !isNull(this.props.minute) && !Number.isNaN(this.props.minute)
  }

  /**
   * Whether the second hand is visible.
   *
   * Отображается ли секундная стрелка.
   * @returns boolean visibility / флаг видимости
   */
  isSecondVisible(): boolean {
    return !isNull(this.props.second) && !Number.isNaN(this.props.second)
  }

  /**
   * Whether the selection mode is active.
   *
   * Активен ли режим выбора значения.
   * @returns boolean visibility / флаг видимости
   */
  isSelectVisible(): boolean {
    const modelValue = this.model().get()

    return !this.props.clock
      && !isNull(modelValue)
      && !Number.isNaN(modelValue)
  }

  /**
   * Whether the time text should be displayed in the dial center.
   *
   * Отображается ли текст времени в центре циферблата.
   * @returns boolean visibility / флаг видимости
   */
  isTextVisible(): boolean {
    return Boolean(this.props.clock && this.props.showTime)
  }

  /**
   * Sets new numeric value to the model.
   *
   * Устанавливает новое числовое значение в модель.
   * @param value numeric value to set / числовое значение для установки
   */
  set(value?: number): void {
    this.model().set(value)
  }
}

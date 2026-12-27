import { computed } from 'vue'
import { GeoRef } from '@dxtmisha/functional'

import type { TextInclude } from '../../classes/TextInclude'
import type { TimePickerSegment, TimePickerView } from './basicTypes'
import type { TimePickerLimits } from './TimePickerLimits'
import type { TimePickerState } from './TimePickerState'
import { TimePickerValue } from './TimePickerValue'
import type { TimePickerProps } from './props'

/** Text of a unit that is not chosen yet / Текст ещё не выбранной единицы */
const EMPTY_TEXT = '--'

/**
 * Prepares the data shown by the TimePicker: title, unit boxes and dial settings.
 *
 * Готовит данные для отображения TimePicker: заголовок, ячейки единиц и настройки циферблата.
 */
export class TimePickerDisplay {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param limits limits helper getter / геттер помощника ограничений
   * @param state state helper getter / геттер помощника состояния
   * @param text localized text include getter / геттер локализованных текстов
   */
  constructor(
    protected readonly props: Readonly<TimePickerProps>,
    protected readonly limits: () => TimePickerLimits,
    protected readonly state: () => TimePickerState,
    protected readonly text: () => TextInclude
  ) {}

  /** Localized draft time shown in the header / Локализованное черновое время для заголовка */
  readonly formattedValue = computed<string | undefined>(() => {
    const parts = this.state().parts

    return parts
      ? TimePickerValue.format(parts, this.locale, this.is24(), this.props.showSeconds)
      : undefined
  })

  /** Active BCP 47 locale / Активная локаль BCP 47 */
  get locale(): string {
    return this.props.locale || GeoRef.getLocation().value
  }

  /** Orientation of the AM/PM switch / Ориентация переключателя AM/PM */
  get periodOrientation(): 'vertical' | 'horizontal' {
    return this.props.orientation === 'horizontal' ? 'horizontal' : 'vertical'
  }

  /** Header title / Заголовок панели */
  get title(): string {
    const text = this.text()

    return this.props.label
      ?? (this.state().mode === 'input' ? text.enterTime : text.selectTime)
      ?? ''
  }

  /** Dial scale of the edited unit / Шкала циферблата редактируемой единицы */
  get dialType(): '12' | '24' | 'minute' | 'second' {
    const view = this.state().view

    if (view === 'hour') {
      return this.is24() ? '24' : '12'
    }

    return view
  }

  /** Selected dial value of the edited unit / Выбранное значение циферблата для редактируемой единицы */
  get dialValue(): number | undefined {
    return this.getUnitValue(this.state().view)
  }

  /**
   * Checks whether the 24-hour format is used.
   *
   * Проверяет, используется ли 24-часовой формат.
   * @returns true for the 24-hour format / true для 24-часового формата
   */
  is24(): boolean {
    return TimePickerValue.isHour24(this.props.hourFormat, this.locale)
  }

  /**
   * Returns the name of a unit.
   *
   * Возвращает название единицы.
   * @param view time unit / единица времени
   * @returns localized name / локализованное название
   */
  getLabel(view: TimePickerView): string {
    const text = this.text()

    return {
      hour: text.hour,
      minute: text.minute,
      second: text.second
    }[view] ?? ''
  }

  /**
   * Returns the unit boxes of the selector.
   *
   * Возвращает ячейки единиц времени.
   * @returns list of boxes / список ячеек
   */
  getSegments(): TimePickerSegment[] {
    const views: TimePickerView[] = this.props.showSeconds
      ? ['hour', 'minute', 'second']
      : ['hour', 'minute']

    return views.map(view => this.getSegment(view))
  }

  /**
   * Checks whether a dial mark cannot be selected.
   *
   * Проверяет, недоступна ли метка циферблата.
   * @param value value in the visible scale / значение в отображаемой шкале
   * @returns true if disabled / true, если недоступна
   */
  readonly isDisabledDialValue = (value: number): boolean => {
    const state = this.state()
    const limits = this.limits()
    const parts = state.parts

    if (state.view === 'hour') {
      return limits.isDisabledHour(this.is24() ? value : TimePickerValue.toHour24(value, state.period))
    }

    if (state.view === 'minute') {
      return parts ? limits.isDisabledMinute(parts.hour, value) : value % limits.step !== 0
    }

    return parts ? limits.isDisabledSecond({ ...parts, second: value }) : false
  }

  /**
   * Returns the data of one unit box.
   *
   * Возвращает данные одной ячейки.
   * @param view time unit / единица времени
   * @returns box data / данные ячейки
   */
  protected getSegment(view: TimePickerView): TimePickerSegment {
    const state = this.state()
    const isHour12 = view === 'hour' && !this.is24()
    const value = this.getUnitValue(view)
    const isInput = state.mode === 'input'
    const typed = isInput ? state.inputText.value[view] : undefined
    const formatted = value === undefined
      ? (isInput ? '' : EMPTY_TEXT)
      : TimePickerValue.pad(value)

    return {
      view,
      label: this.getLabel(view),
      text: typed ?? formatted,
      value,
      min: isHour12 ? 1 : 0,
      max: view === 'hour' ? (isHour12 ? 12 : 23) : 59,
      isSelected: state.view === view
    }
  }

  /**
   * Returns the draft value of a unit in the visible scale.
   *
   * Возвращает черновое значение единицы в отображаемой шкале.
   * @param view time unit / единица времени
   * @returns value or undefined / значение или undefined
   */
  protected getUnitValue(view: TimePickerView): number | undefined {
    const value = this.state().draft.value[view]

    if (value !== undefined && view === 'hour' && !this.is24()) {
      return TimePickerValue.toHour12(value)
    }

    return value
  }
}

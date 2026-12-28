import { GeoRef } from '@dxtmisha/functional'

import type { TextInclude } from '../../classes/TextInclude'
import type { TimePickerView } from '../TimePicker/basicTypes'
import type { TimePickerLimits } from '../TimePicker/TimePickerLimits'
import { TimePickerValue } from '../TimePicker/TimePickerValue'
import type { ClockInputSegment } from './basicTypes'
import type { ClockInputState } from './ClockInputState'
import type { ClockInputProps } from './props'

/** Text of a unit that is not chosen yet / Текст ещё не выбранной единицы */
const EMPTY_TEXT = '--'

/**
 * Prepares the data shown by ClockInput: the group name and the time units.
 *
 * Готовит данные для отображения ClockInput: название группы и единицы времени.
 */
export class ClockInputDisplay {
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
    protected readonly props: Readonly<ClockInputProps>,
    protected readonly limits: () => TimePickerLimits,
    protected readonly state: () => ClockInputState,
    protected readonly text: () => TextInclude
  ) {}

  /** Active BCP 47 locale / Активная локаль BCP 47 */
  get locale(): string {
    return this.props.locale || GeoRef.getLocation().value
  }

  /** Accessible name of the group / Доступное название группы */
  get label(): string {
    const text = this.text()

    return this.props.label
      ?? (this.isInput() ? text.enterTime : text.selectTime)
      ?? ''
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
   * Checks whether the units are text fields, not buttons.
   *
   * Проверяет, являются ли единицы текстовыми полями, а не кнопками.
   * @returns true for fields / true для полей
   */
  isInput(): boolean {
    return this.props.mode !== 'button'
  }

  /**
   * Checks whether the field of a unit has to be marked as invalid.
   *
   * Проверяет, нужно ли отметить поле единицы как ошибочное.
   * @param view time unit / единица времени
   * @returns true if the text is incorrect or the time is not allowed / true, если текст некорректен или время недопустимо
   */
  isInvalid(view: TimePickerView): boolean {
    const state = this.state()
    const parts = state.parts

    return state.isTextIncorrect(view)
      || Boolean(parts && this.limits().isDisabled(parts))
  }

  /**
   * Checks whether the AM/PM switch is shown.
   *
   * Проверяет, отображается ли переключатель AM/PM.
   * @returns true for the 12-hour format, unless showPeriod is false / true для 12-часового формата, если showPeriod не равен false
   */
  isPeriodVisible(): boolean {
    return this.props.showPeriod !== false && !this.is24()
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
   * Returns the time units to show.
   *
   * Возвращает отображаемые единицы времени.
   * @returns list of units / список единиц
   */
  getSegments(): ClockInputSegment[] {
    const views: TimePickerView[] = this.props.showSeconds
      ? ['hour', 'minute', 'second']
      : ['hour', 'minute']

    return views.map(view => this.getSegment(view))
  }

  /**
   * Returns the data of one unit.
   *
   * Возвращает данные одной единицы.
   * @param view time unit / единица времени
   * @returns unit data / данные единицы
   */
  protected getSegment(view: TimePickerView): ClockInputSegment {
    const state = this.state()
    const isHour12 = view === 'hour' && !this.is24()
    const chosen = state.draft.value[view]
    const value = chosen !== undefined && isHour12 ? TimePickerValue.toHour12(chosen) : chosen
    const isInput = this.isInput()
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
}

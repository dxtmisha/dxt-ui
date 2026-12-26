import { computed } from 'vue'
import { Datetime, GeoRef, isArray } from '@dxtmisha/functional'

import type { TextInclude } from '../../classes/TextInclude'
import { CalendarDate } from '../Calendar'
import type { DatePickerDisplaySegment, DatePickerDisplayView } from './basicTypes'
import type { DatePickerProps } from './props'
import type { DatePickerState } from './DatePickerState'

/**
 * Formats localized, VNode-safe display data for the DatePicker summary header
 * without concatenating raw HTML strings.
 *
 * Форматирует локализованные данные для безопасного рендеринга VNode в заголовке DatePicker
 * без конкатенации сырого HTML.
 */
export class DatePickerDisplay {
  /**
   * Constructor for DatePickerDisplay.
   *
   * Конструктор для DatePickerDisplay.
   * @param props component properties / свойства компонента
   * @param state state helper getter / геттер помощника состояния
   * @param text localized text include getter / геттер локализованных текстов
   */
  constructor(
    protected readonly props: Readonly<DatePickerProps>,
    protected readonly state: () => DatePickerState,
    protected readonly text: () => TextInclude
  ) { }

  /** Active BCP 47 locale / Активная локаль BCP 47 */
  readonly locale = computed<string>(() => {
    return this.props.locale || GeoRef.getLocation().value
  })

  /** Structured header title and formatted date segment(s) / Структурированный заголовок и сегменты даты */
  readonly view = computed<DatePickerDisplayView>(() => {
    const state = this.state()
    const text = this.text()
    const title = this.props.label
      ?? (state.mode.value === 'input'
        ? text.enterDate
        : (this.props.range ? text.selectRange : text.selectDate))
      ?? ''

    const draft = state.draftValue.value

    if (!this.props.range) {
      const normalized = isArray(draft) ? CalendarDate.normalize(draft[0]) : CalendarDate.normalize(draft)

      return {
        title,
        single: this.createSegment(normalized, text.selectDate ?? '')
      }
    }

    const startDate = isArray(draft) ? CalendarDate.normalize(draft[0]) : CalendarDate.normalize(draft)
    const endDate = isArray(draft) ? CalendarDate.normalize(draft[1]) : undefined

    return {
      title,
      start: this.createSegment(startDate, text.startDate ?? ''),
      end: this.createSegment(endDate, text.endDate ?? ''),
      separator: this.props.rangeSeparator ?? ' – '
    }
  })

  /**
   * Formats a single normalized ISO date or falls back to a placeholder segment.
   *
   * Форматирует одиночную дату ISO или возвращает сегмент-заглушку.
   * @param date normalized ISO date / нормализованная дата ISO
   * @param placeholder fallback label / текст-заглушка
   * @returns display segment / сегмент отображения
   */
  protected createSegment(
    date: string | undefined,
    placeholder: string
  ): DatePickerDisplaySegment {
    if (!date) {
      return {
        text: placeholder,
        isPlaceholder: true
      }
    }

    const formatted = new Datetime(date, 'date', this.locale.value)
      .locale('date', 'short')

    return {
      text: formatted,
      isPlaceholder: false
    }
  }
}

import type { Ref } from 'vue'
import { type ConstrEmit, getKey } from '@dxtmisha/functional'

import { ClockPeriodType } from '../ClockPeriod/basicTypes'
import type { TimePickerParts, TimePickerView } from '../TimePicker/basicTypes'
import type { TimePickerLimits } from '../TimePicker/TimePickerLimits'
import { TimePickerValue } from '../TimePicker/TimePickerValue'
import type { ClockInputSegment } from './basicTypes'
import type { ClockInputDisplay } from './ClockInputDisplay'
import type { ClockInputState } from './ClockInputState'
import type { ClockInputEmits } from './types'

/** Pattern of a trailing AM or PM mark / Шаблон завершающей отметки AM или PM */
const PERIOD_PATTERN = /([ap])\.?\s?m\.?\s*$/i

/**
 * Handles typing, keys and focus of the ClockInput units.
 *
 * Обрабатывает набор, клавиши и фокус единиц ClockInput.
 */
export class ClockInputEvent {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param element root element ref / ссылка на корневой элемент
   * @param display display helper getter / геттер помощника отображения
   * @param limits limits helper getter / геттер помощника ограничений
   * @param state state helper getter / геттер помощника состояния
   * @param emits component event emitter / функция отправки событий
   */
  constructor(
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly display: () => ClockInputDisplay,
    protected readonly limits: () => TimePickerLimits,
    protected readonly state: () => ClockInputState,
    protected readonly emits?: ConstrEmit<ClockInputEmits>
  ) {}

  /**
   * Moves focus to a unit.
   *
   * Переводит фокус на единицу.
   * @param view time unit / единица времени
   */
  focus(view: TimePickerView = this.state().view): void {
    this.element.value
      ?.querySelector<HTMLElement>(`[data-view="${view}"]`)
      ?.focus()
  }

  /**
   * Selects the unit of a focused field.
   *
   * Выбирает единицу поля, получившего фокус.
   * @param view time unit / единица времени
   * @param event focus event / событие фокуса
   */
  onFocus(view: TimePickerView, event: FocusEvent): void {
    this.state().setView(view)
    ;(event.target as HTMLInputElement).select()
  }

  /**
   * Keeps digits only. After the second digit moves to the next field, or selects
   * the text when there is nowhere to move, so the field can be typed again.
   *
   * Оставляет только цифры. После второй цифры переходит к следующему полю, а если
   * переходить некуда — выделяет текст, чтобы поле можно было набрать заново.
   * @param view time unit / единица времени
   * @param event input event / событие ввода
   */
  onInput(view: TimePickerView, event: Event): void {
    const input = event.target as HTMLInputElement
    const text = input.value.replace(/\D/g, '').slice(0, 2)

    input.value = text

    const isCorrect = this.state().setText(view, text, this.display().is24())

    if (text.length < 2) {
      return
    }

    const segments = this.display().getSegments()
    const next = segments[segments.findIndex(segment => segment.view === view) + 1]

    if (isCorrect && next) {
      this.focus(next.view)
    } else {
      input.select()
    }
  }

  /**
   * Steps a unit with the arrows, jumps to its edges with Home and End, and reports Enter.
   *
   * Изменяет единицу стрелками, переходит к её краям по Home и End и сообщает о нажатии Enter.
   * @param segment unit data / данные единицы
   * @param event keyboard event / событие клавиатуры
   */
  onKeydown(segment: ClockInputSegment, event: KeyboardEvent): void {
    // Keys pressed during composition belong to the input method
    if (event.isComposing) {
      return
    }

    const state = this.state()
    const key = getKey(event)

    if (key === 'Enter') {
      event.preventDefault()
      state.completeText(segment.view)
      this.emits?.('enter')
      return
    }

    const isStep = key === 'ArrowUp' || key === 'ArrowDown'

    if (!isStep && key !== 'Home' && key !== 'End') {
      return
    }

    event.preventDefault()

    const next = isStep
      ? this.getStepValue(segment, key === 'ArrowUp')
      : this.getEdgeValue(segment, key === 'End')

    state.setText(segment.view, String(next), this.display().is24())
    state.completeText(segment.view)
  }

  /**
   * Selects the text of a pressed field, so typing replaces it. The default action is
   * cancelled, otherwise the browser puts the caret into an already selected text.
   *
   * Выделяет текст нажатого поля, чтобы ввод заменял его. Действие по умолчанию
   * отменяется, иначе браузер ставит курсор в уже выделенный текст.
   * @param event mouse event / событие мыши
   */
  onMouseup(event: MouseEvent): void {
    event.preventDefault()
    ;(event.target as HTMLInputElement).select()
  }

  /**
   * Fills all units from a pasted time such as 12:30 or 1:30:05 PM.
   * Other text is left to the browser.
   *
   * Заполняет все единицы из вставленного времени, например 12:30 или 1:30:05 PM.
   * Другой текст обрабатывает браузер.
   * @param event clipboard event / событие буфера обмена
   */
  onPaste(event: ClipboardEvent): void {
    const parts = this.getPastedParts(event.clipboardData?.getData('text'))

    if (parts) {
      event.preventDefault()
      this.state().setParts(parts)
    }
  }

  /**
   * Returns the value Home or End leads to.
   *
   * Возвращает значение, к которому ведёт Home или End.
   * @param segment unit data / данные единицы
   * @param isEnd whether it is the last value / последнее ли это значение
   * @returns edge value / крайнее значение
   */
  protected getEdgeValue(segment: ClockInputSegment, isEnd: boolean): number {
    const step = this.getStep(segment.view)

    return isEnd ? Math.floor(segment.max / step) * step : segment.min
  }

  /**
   * Reads a pasted time. Without AM or PM, an hour from 1 to 12 stays in the current period
   * of the 12-hour format.
   *
   * Читает вставленное время. Без AM или PM час от 1 до 12 остаётся в текущем периоде
   * 12-часового формата.
   * @param text pasted text / вставленный текст
   * @returns parts with the hour in the 24-hour scale / части с часом в 24-часовой шкале
   */
  protected getPastedParts(text: string = ''): TimePickerParts | undefined {
    const parts = TimePickerValue.parse(text)

    if (!parts || parts.hour < 1 || parts.hour > 12) {
      return parts
    }

    const mark = PERIOD_PATTERN.exec(text)?.[1]?.toLowerCase()

    if (!mark && this.display().is24()) {
      return parts
    }

    const period = mark
      ? (mark === 'p' ? ClockPeriodType.pm : ClockPeriodType.am)
      : this.state().period

    return { ...parts, hour: TimePickerValue.toHour24(parts.hour, period) }
  }

  /**
   * Returns the step of a unit.
   *
   * Возвращает шаг единицы.
   * @param view time unit / единица времени
   * @returns step / шаг
   */
  protected getStep(view: TimePickerView): number {
    return view === 'minute' ? this.limits().step : 1
  }

  /**
   * Returns the value an arrow leads to, wrapping around the unit.
   * Minutes land on the multiples of minuteStep.
   *
   * Возвращает значение, к которому ведёт стрелка, с переходом по кругу.
   * Минуты встают на значения, кратные minuteStep.
   * @param segment unit data / данные единицы
   * @param isUp whether the value grows / увеличивается ли значение
   * @returns next value / следующее значение
   */
  protected getStepValue(segment: ClockInputSegment, isUp: boolean): number {
    const { view, value, min, max } = segment

    if (value === undefined) {
      return min
    }

    const step = this.getStep(view)

    if (isUp) {
      const next = (Math.floor(value / step) + 1) * step

      return next > max ? min : next
    }

    const next = (Math.ceil(value / step) - 1) * step

    return next < min ? Math.floor(max / step) * step : next
  }
}

import type { Ref } from 'vue'
import { type ConstrEmit, getKey } from '@dxtmisha/functional'

import type { TimePickerView } from '../TimePicker/basicTypes'
import type { TimePickerLimits } from '../TimePicker/TimePickerLimits'
import type { ClockInputSegment } from './basicTypes'
import type { ClockInputDisplay } from './ClockInputDisplay'
import type { ClockInputState } from './ClockInputState'
import type { ClockInputEmits } from './types'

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
   * Selects the text of a clicked field, so typing replaces it.
   *
   * Выделяет текст поля по клику, чтобы ввод заменял его.
   * @param event click event / событие клика
   */
  onClick(event: MouseEvent): void {
    ;(event.target as HTMLInputElement).select()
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
   * Steps a unit with the arrows and reports Enter.
   *
   * Изменяет единицу стрелками и сообщает о нажатии Enter.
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

    if (key !== 'ArrowUp' && key !== 'ArrowDown') {
      return
    }

    event.preventDefault()

    const next = this.getStepValue(segment, key === 'ArrowUp')

    state.setText(segment.view, String(next), this.display().is24())
    state.completeText(segment.view)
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

    const step = view === 'minute' ? this.limits().step : 1

    if (isUp) {
      const next = (Math.floor(value / step) + 1) * step

      return next > max ? min : next
    }

    const next = (Math.ceil(value / step) - 1) * step

    return next < min ? Math.floor(max / step) * step : next
  }
}

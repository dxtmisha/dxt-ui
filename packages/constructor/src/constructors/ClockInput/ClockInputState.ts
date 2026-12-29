import { ref, watch } from 'vue'
import { type ConstrEmit, DesignLifecycleAbstract, isString } from '@dxtmisha/functional'

import type { ModelValueInclude } from '../../classes/ModelValueInclude'
import { ClockPeriodType } from '../ClockPeriod/basicTypes'
import type { TimePickerParts, TimePickerView } from '../TimePicker/basicTypes'
import { TimePickerValue } from '../TimePicker/TimePickerValue'
import type { ClockInputValue } from './basicTypes'
import type { ClockInputProps } from './props'
import type { ClockInputEmits } from './types'

/** Time units in display order / Единицы времени в порядке отображения */
const VIEWS: readonly TimePickerView[] = ['hour', 'minute', 'second']

/**
 * Manages the units of ClockInput, the typed text and the edited unit.
 *
 * Управляет единицами ClockInput, набранным текстом и редактируемой единицей.
 */
export class ClockInputState extends DesignLifecycleAbstract {
  /** Chosen units, hours in the 24-hour scale / Заданные единицы, часы в 24-часовой шкале */
  readonly draft = ref<Partial<TimePickerParts>>({})

  /** Text typed and not yet normalized / Набранный и ещё не нормализованный текст */
  readonly inputText = ref<Partial<Record<TimePickerView, string>>>({})

  /** Units whose typed text is not a value of the unit / Единицы, набранный текст которых не является их значением */
  protected readonly incorrect = ref<Partial<Record<TimePickerView, boolean>>>({})

  /** Edited unit, when the view property is not set / Редактируемая единица, если свойство view не задано */
  protected readonly internalView = ref<TimePickerView>('hour')

  /** Period chosen before an hour exists / Период, выбранный до появления часа */
  protected readonly emptyPeriod = ref<ClockPeriodType>()

  /** Last reported correctness of the typed text / Последняя сообщённая корректность текста */
  protected isCorrectReported: boolean = true

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param model model value synchronizer getter / геттер синхронизации модели
   * @param emits component event emitter / функция отправки событий
   */
  constructor(
    protected readonly props: Readonly<ClockInputProps>,
    protected readonly model: () => ModelValueInclude<string>,
    protected readonly emits?: ConstrEmit<ClockInputEmits>
  ) {
    super()
    this.draft.value = this.toDraft(this.props.modelValue ?? this.props.value)
  }

  /** Edited unit, minutes while the seconds are hidden / Редактируемая единица, минуты, пока секунды скрыты */
  get view(): TimePickerView {
    const view = this.props.view ?? this.internalView.value

    return view === 'second' && !this.props.showSeconds ? 'minute' : view
  }

  /** Active period of the 12-hour format / Активный период 12-часового формата */
  get period(): ClockPeriodType {
    const hour = this.draft.value.hour

    if (hour !== undefined) {
      return TimePickerValue.toPeriod(hour)
    }

    if (this.emptyPeriod.value) {
      return this.emptyPeriod.value
    }

    if (this.props.period) {
      return this.props.period
    }

    const min = TimePickerValue.parse(this.props.min)

    return min ? TimePickerValue.toPeriod(min.hour) : ClockPeriodType.am
  }

  /** Full parts, when the hour is chosen / Все части, если выбран час */
  get parts(): TimePickerParts | undefined {
    const { hour, minute = 0, second = 0 } = this.draft.value

    return hour === undefined ? undefined : { hour, minute, second }
  }

  /** Canonical value / Каноническое значение */
  get value(): string | undefined {
    const parts = this.parts

    return parts ? TimePickerValue.serialize(parts, this.props.showSeconds) : undefined
  }

  /**
   * Checks that the typed text of every unit is correct.
   *
   * Проверяет, что набранный текст всех единиц корректен.
   * @returns true if correct / true, если корректен
   */
  isCorrect(): boolean {
    return !Object.values(this.incorrect.value).some(Boolean)
  }

  /**
   * Checks whether the typed text of a unit is incorrect.
   *
   * Проверяет, некорректен ли набранный текст единицы.
   * @param view time unit / единица времени
   * @returns true if incorrect / true, если некорректен
   */
  isTextIncorrect(view: TimePickerView): boolean {
    return Boolean(this.incorrect.value[view])
  }

  /**
   * Synchronizes the units with external props after mount.
   *
   * Синхронизирует единицы с внешними свойствами после монтирования.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      // Compares the units, so a re-created object with the same time keeps the edit
      watch(
        () => this.toKey(this.props.modelValue ?? this.props.value),
        () => this.apply(this.props.modelValue ?? this.props.value)
      ),
      // A new period property replaces the choice made on the switch
      watch(
        () => this.props.period,
        () => {
          this.emptyPeriod.value = undefined
        }
      ),
      watch(
        () => this.props.mode,
        () => this.resetText()
      )
    )
  }

  /**
   * Sets several units at once, for example from a pasted time.
   *
   * Задаёт сразу несколько единиц, например из вставленного времени.
   * @param parts time parts, hours in the 24-hour scale / части времени, часы в 24-часовой шкале
   */
  setParts(parts: TimePickerParts): void {
    if (this.isLocked()) {
      return
    }

    const { second, ...rest } = parts

    this.resetText()
    this.update({
      ...this.draft.value,
      ...rest,
      ...(this.props.showSeconds ? { second } : {})
    })
  }

  /**
   * Switches the period keeping the 12-hour value.
   *
   * Меняет период, сохраняя 12-часовое значение.
   * @param period am or pm / am или pm
   */
  setPeriod(period?: ClockPeriodType): void {
    if (this.isLocked() || !period || period === this.period) {
      return
    }

    this.emptyPeriod.value = period
    const hour = this.draft.value.hour

    if (hour !== undefined) {
      this.update({
        ...this.draft.value,
        hour: TimePickerValue.toHour24(TimePickerValue.toHour12(hour), period)
      })
    }
  }

  /**
   * Handles the typed text of a unit.
   *
   * Обрабатывает набранный текст единицы.
   * @param view time unit / единица времени
   * @param text digits / цифры
   * @param is24 whether the hour uses the 24-hour scale / 24-часовая ли шкала
   * @returns true if the text is a correct value of the unit / true, если значение корректно
   */
  setText(view: TimePickerView, text: string, is24: boolean): boolean {
    if (this.isLocked()) {
      return false
    }

    const number = Number(text)
    const isHour12 = view === 'hour' && !is24
    const max = view === 'hour' ? (is24 ? 23 : 12) : 59
    const isCorrect = text !== '' && number >= (isHour12 ? 1 : 0) && number <= max

    this.inputText.value = { ...this.inputText.value, [view]: text }
    this.incorrect.value = { ...this.incorrect.value, [view]: !isCorrect }
    this.reportCorrectness()

    if (!isCorrect) {
      return false
    }

    this.update({
      ...this.draft.value,
      [view]: isHour12 ? TimePickerValue.toHour24(number, this.period) : number
    })

    if (text.length > 1) {
      this.completeText(view)
    }

    return true
  }

  /**
   * Sets the edited unit.
   *
   * Задаёт редактируемую единицу.
   * @param view time unit / единица времени
   */
  setView(view: TimePickerView): void {
    if (
      view === this.view
      || (view === 'second' && !this.props.showSeconds)
    ) {
      return
    }

    this.internalView.value = view
    this.emits?.('update:view', view)
  }

  /**
   * Drops the typed text and restores the units from the model value.
   *
   * Сбрасывает набранный текст и восстанавливает единицы из значения модели.
   */
  reset(): void {
    this.draft.value = this.toDraft(this.props.modelValue ?? this.props.value)
    this.emptyPeriod.value = undefined
    this.resetText()
  }

  /**
   * Drops the typed text of a correct unit so that its value is shown normalized.
   *
   * Убирает набранный текст корректной единицы, чтобы значение отображалось нормализованно.
   * @param view time unit / единица времени
   */
  completeText(view: TimePickerView): void {
    if (!this.isTextIncorrect(view)) {
      this.dropText(view)
    }
  }

  /**
   * Checks whether editing is forbidden.
   *
   * Проверяет, запрещено ли редактирование.
   * @returns true if disabled or readonly / true, если отключён или только для чтения
   */
  protected isLocked(): boolean {
    return Boolean(this.props.disabled || this.props.readonly)
  }

  /**
   * Stores new units, emits input and updates the model.
   *
   * Сохраняет новые единицы, отправляет input и обновляет модель.
   * @param draft new units / новые единицы
   */
  protected update(draft: Partial<TimePickerParts>): void {
    if (VIEWS.every(view => draft[view] === this.draft.value[view])) {
      return
    }

    const previous = this.value

    this.draft.value = draft
    this.emits?.('input', { ...draft, value: this.value }, this.value)

    if (this.value !== previous) {
      this.model().set(this.value)
    }
  }

  /**
   * Drops all typed texts.
   *
   * Сбрасывает весь набранный текст.
   */
  protected resetText(): void {
    this.inputText.value = {}
    this.incorrect.value = {}
    this.reportCorrectness()
  }

  /**
   * Applies an external value, keeping the typed text of the units it does not change.
   *
   * Применяет внешнее значение, сохраняя набранный текст неизменившихся единиц.
   * @param value external value / внешнее значение
   */
  protected apply(value?: ClockInputValue): void {
    const draft = this.toDraft(value)
    const changed = VIEWS.filter(view => draft[view] !== this.draft.value[view])

    if (changed.length > 0) {
      this.draft.value = draft
      this.emptyPeriod.value = undefined
      changed.forEach(view => this.dropText(view))
      this.reportCorrectness()
    }
  }

  /**
   * Drops the typed text and the error mark of a unit.
   *
   * Убирает набранный текст и отметку ошибки единицы.
   * @param view time unit / единица времени
   */
  protected dropText(view: TimePickerView): void {
    const { [view]: _text, ...inputText } = this.inputText.value
    const { [view]: _incorrect, ...incorrect } = this.incorrect.value

    this.inputText.value = inputText
    this.incorrect.value = incorrect
  }

  /**
   * Emits validity when the correctness of the typed text changes.
   *
   * Отправляет validity, когда меняется корректность набранного текста.
   */
  protected reportCorrectness(): void {
    const isCorrect = this.isCorrect()

    if (isCorrect !== this.isCorrectReported) {
      this.isCorrectReported = isCorrect
      this.emits?.('validity', isCorrect)
    }
  }

  /**
   * Converts a value into units.
   *
   * Преобразует значение в единицы.
   * @param value time string or units / строка времени или единицы
   * @returns units / единицы
   */
  protected toDraft(value?: ClockInputValue): Partial<TimePickerParts> {
    return { ...(isString(value) ? TimePickerValue.parse(value) : value) }
  }

  /**
   * Returns a comparable key of the units of a value.
   *
   * Возвращает сравнимый ключ единиц значения.
   * @param value time string or parts / строка или части времени
   * @returns key / ключ
   */
  protected toKey(value?: ClockInputValue): string {
    const draft = this.toDraft(value)

    return VIEWS.map(view => draft[view]).join(':')
  }
}

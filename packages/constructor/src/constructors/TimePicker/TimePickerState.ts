import { ref, watch } from 'vue'
import { type ConstrEmit, DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { ModelValueInclude } from '../../classes/ModelValueInclude'
import { ClockPeriodType } from '../ClockPeriod/basicTypes'
import type { TimePickerEvent, TimePickerMode, TimePickerParts, TimePickerView } from './basicTypes'
import type { TimePickerLimits } from './TimePickerLimits'
import { TimePickerValue } from './TimePickerValue'
import type { TimePickerProps } from './props'
import type { TimePickerEmits } from './types'

/**
 * Manages the draft time, the edited unit, the dial/input mode and confirm/cancel transitions.
 *
 * Управляет черновым временем, редактируемой единицей, режимом циферблат/ввод и подтверждением/отменой.
 */
export class TimePickerState extends DesignLifecycleAbstract {
  /** Draft time, units are filled as they are chosen / Черновое время, части заполняются по мере выбора */
  readonly draft = ref<Partial<TimePickerParts>>({})

  /** Text typed in input mode and not yet normalized / Набранный в режиме ввода и ещё не нормализованный текст */
  readonly inputText = ref<Partial<Record<TimePickerView, string>>>({})

  /** Units whose typed text is not a value of the unit / Единицы, набранный текст которых не является их значением */
  protected readonly incorrect = ref<Partial<Record<TimePickerView, boolean>>>({})

  /** Internal mode / Внутренний режим */
  protected readonly internalMode = ref<TimePickerMode>('dial')

  /** Edited unit / Редактируемая единица */
  protected readonly internalView = ref<TimePickerView>('hour')

  /** Period chosen before an hour exists / Период, выбранный до появления часа */
  protected readonly emptyPeriod = ref<ClockPeriodType>()

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param limits limits helper getter / геттер помощника ограничений
   * @param model model value synchronizer getter / геттер синхронизации модели
   * @param emits component event emitter / функция отправки событий
   */
  constructor(
    protected readonly props: Readonly<TimePickerProps>,
    protected readonly limits: () => TimePickerLimits,
    protected readonly model: () => ModelValueInclude<string>,
    protected readonly emits?: ConstrEmit<TimePickerEmits>
  ) {
    super()
    this.internalMode.value = this.props.inputMode ? 'input' : 'dial'
    this.draft.value = this.toDraft(this.props.modelValue ?? this.props.value)
  }

  /** Active mode / Активный режим */
  get mode(): TimePickerMode {
    return this.internalMode.value
  }

  /** Edited unit / Редактируемая единица */
  get view(): TimePickerView {
    return this.internalView.value
  }

  /** Active period / Активный период */
  get period(): ClockPeriodType {
    const hour = this.draft.value.hour

    if (hour !== undefined) {
      return TimePickerValue.toPeriod(hour)
    }

    if (this.emptyPeriod.value) {
      return this.emptyPeriod.value
    }

    const min = TimePickerValue.parse(this.props.min)

    return min ? TimePickerValue.toPeriod(min.hour) : ClockPeriodType.am
  }

  /** Draft as full parts, when the hour is chosen / Черновик целиком, если выбран час */
  get parts(): TimePickerParts | undefined {
    const { hour, minute = 0, second = 0 } = this.draft.value

    return hour === undefined ? undefined : { hour, minute, second }
  }

  /** Canonical draft value / Каноническое черновое значение */
  get value(): string | undefined {
    const parts = this.parts

    return parts ? TimePickerValue.serialize(parts, this.props.showSeconds) : undefined
  }

  /**
   * Checks whether the draft can be confirmed.
   *
   * Проверяет, можно ли подтвердить черновик.
   * @returns true if valid / true, если черновик корректен
   */
  isValid(): boolean {
    const parts = this.parts

    return parts !== undefined
      && !Object.values(this.incorrect.value).some(Boolean)
      && !this.limits().isDisabled(parts)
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
   * Synchronizes the draft and mode with external props after mount.
   *
   * Синхронизирует черновик и режим с внешними свойствами после монтирования.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.modelValue ?? this.props.value,
        value => this.reset(value)
      ),
      watch(
        () => this.props.inputMode,
        (isInput) => {
          if (isInput !== undefined) {
            this.internalMode.value = isInput ? 'input' : 'dial'
          }
        }
      )
    )
  }

  /**
   * Sets the draft and committed time.
   *
   * Устанавливает черновое и подтверждённое время.
   * @param value time string / строка времени
   */
  setValue(value?: string): void {
    this.reset(value)
    this.model().set(this.value)
  }

  /**
   * Switches the mode.
   *
   * Переключает режим.
   * @param mode target mode / целевой режим
   */
  setMode(mode: TimePickerMode): void {
    if (
      mode === this.internalMode.value
      || (mode === 'input' && this.props.allowInput === false)
    ) {
      return
    }

    this.internalMode.value = mode
    this.resetText()
    this.emits?.('modeChange', mode)
  }

  /**
   * Toggles between dial and input modes.
   *
   * Переключает между циферблатом и вводом.
   */
  toggleMode(): void {
    this.setMode(this.internalMode.value === 'dial' ? 'input' : 'dial')
  }

  /**
   * Sets the edited unit.
   *
   * Задаёт редактируемую единицу.
   * @param view time unit / единица времени
   */
  setView(view: TimePickerView): void {
    if (
      view === this.internalView.value
      || (view === 'second' && !this.props.showSeconds)
    ) {
      return
    }

    this.internalView.value = view
    this.emits?.('viewChange', view)
  }

  /**
   * Applies a value picked on the dial for the edited unit.
   *
   * Применяет значение, выбранное на циферблате для редактируемой единицы.
   * @param value value in the visible scale / значение в отображаемой шкале
   * @param is24 whether the dial uses the 24-hour scale / 24-часовая ли шкала
   */
  setDialValue(value: number, is24: boolean): void {
    if (this.isLocked()) {
      return
    }

    const hour = this.view === 'hour' && !is24
      ? TimePickerValue.toHour24(value, this.period)
      : value
    const draft = { ...this.draft.value, [this.view]: hour }

    if (draft.hour !== undefined) {
      this.update(this.limits().clamp({
        hour: draft.hour,
        minute: draft.minute ?? 0,
        second: draft.second ?? 0
      }))
    } else {
      this.update(draft)
    }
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
    const parts = this.parts

    if (parts) {
      const next = {
        ...parts,
        hour: TimePickerValue.toHour24(TimePickerValue.toHour12(parts.hour), period)
      }
      const clamped = this.mode === 'dial' ? this.limits().clamp(next) : next

      this.update(TimePickerValue.toPeriod(clamped.hour) === period ? clamped : next)
    }
  }

  /**
   * Handles typed text of a unit in input mode.
   *
   * Обрабатывает набранный текст единицы в режиме ввода.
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
   * Drops the typed text of a correct unit so that the draft value is shown normalized.
   *
   * Убирает набранный текст корректной единицы, чтобы значение черновика отображалось нормализованно.
   * @param view time unit / единица времени
   */
  completeText(view: TimePickerView): void {
    if (!this.isTextIncorrect(view)) {
      const { [view]: _, ...rest } = this.inputText.value

      this.inputText.value = rest
    }
  }

  /**
   * Moves to the next unit.
   *
   * Переходит к следующей единице.
   * @returns false when the current unit is the last one / false, если единица последняя
   */
  nextView(): boolean {
    if (this.view === 'hour') {
      this.setView('minute')
      return true
    }

    if (this.view === 'minute' && this.props.showSeconds) {
      this.setView('second')
      return true
    }

    return false
  }

  /**
   * Clears the draft.
   *
   * Очищает черновик.
   */
  clear(): void {
    this.reset(undefined)
  }

  /**
   * Commits a valid draft and emits change and confirm.
   *
   * Подтверждает корректный черновик и отправляет change и confirm.
   */
  confirm(): void {
    if (this.isLocked() || !this.isValid()) {
      return
    }

    const value = this.value

    this.model().set(value)
    this.setView('hour')
    this.emits?.('change', this.toEvent(), value)
    this.emits?.('confirm', value)
  }

  /**
   * Reverts the draft to the committed time and emits cancel.
   *
   * Возвращает черновик к подтверждённому времени и отправляет cancel.
   */
  cancel(): void {
    this.reset(this.model().get())
    this.setView('hour')
    this.emits?.('cancel')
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
   * Replaces the draft from a time string.
   *
   * Заменяет черновик из строки времени.
   * @param value time string / строка времени
   */
  protected reset(value?: string): void {
    this.draft.value = this.toDraft(value)
    this.resetText()
    this.emptyPeriod.value = undefined
  }

  /**
   * Drops all typed texts.
   *
   * Сбрасывает весь набранный текст.
   */
  protected resetText(): void {
    this.inputText.value = {}
    this.incorrect.value = {}
  }

  /**
   * Stores a new draft and emits input.
   *
   * Сохраняет новый черновик и отправляет input.
   * @param draft new draft / новый черновик
   */
  protected update(draft: Partial<TimePickerParts>): void {
    const previous = this.value

    this.draft.value = draft

    if (this.value !== previous) {
      this.emits?.('input', this.toEvent(), this.value)
    }
  }

  /**
   * Converts a time string into a draft.
   *
   * Преобразует строку времени в черновик.
   * @param value time string / строка времени
   * @returns draft / черновик
   */
  protected toDraft(value?: string): Partial<TimePickerParts> {
    return { ...TimePickerValue.parse(value) }
  }

  /**
   * Builds the event payload from the draft.
   *
   * Формирует данные события из черновика.
   * @returns event payload / данные события
   */
  protected toEvent(): TimePickerEvent {
    return {
      ...this.parts,
      value: this.value
    }
  }
}

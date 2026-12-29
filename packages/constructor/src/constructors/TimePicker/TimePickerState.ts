import { ref, watch } from 'vue'
import { type ConstrEmit, DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { ModelValueInclude } from '../../classes/ModelValueInclude'
import type { ClockInputEventData } from '../ClockInput/basicTypes'
import type { ClockInputInclude } from '../ClockInput/ClockInputInclude'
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

  /** Whether the text typed in ClockInput is correct / Корректен ли набранный в ClockInput текст */
  protected readonly textCorrect = ref(true)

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
   * @param clockInput ClockInput include getter / геттер включения ClockInput
   * @param limits limits helper getter / геттер помощника ограничений
   * @param model model value synchronizer getter / геттер синхронизации модели
   * @param emits component event emitter / функция отправки событий
   */
  constructor(
    protected readonly props: Readonly<TimePickerProps>,
    protected readonly clockInput: () => ClockInputInclude,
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

  /** Edited unit, minutes while the seconds are hidden / Редактируемая единица, минуты, пока секунды скрыты */
  get view(): TimePickerView {
    const view = this.internalView.value

    return view === 'second' && !this.props.showSeconds ? 'minute' : view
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
      && this.textCorrect.value
      && !this.limits().isDisabled(parts)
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
    this.resetInput()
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
   * Applies the units typed in ClockInput.
   *
   * Применяет единицы, набранные в ClockInput.
   * @param data typed units / набранные единицы
   */
  applyInput(data: ClockInputEventData): void {
    if (this.isLocked()) {
      return
    }

    const { value: _value, ...draft } = data

    this.update(draft)
  }

  /**
   * Remembers whether the text typed in ClockInput is correct.
   *
   * Запоминает, корректен ли набранный в ClockInput текст.
   * @param isCorrect correctness of the text / корректность текста
   */
  setTextCorrect(isCorrect: boolean): void {
    this.textCorrect.value = isCorrect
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
   * Clears the draft only. The committed value is cleared with setValue().
   *
   * Очищает только черновик. Подтверждённое значение очищается через setValue().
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
    this.resetInput()
    this.emptyPeriod.value = undefined
  }

  /**
   * Drops the text typed in ClockInput.
   *
   * Сбрасывает набранный в ClockInput текст.
   */
  protected resetInput(): void {
    this.textCorrect.value = true
    this.clockInput().expose.reset()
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

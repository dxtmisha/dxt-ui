import { computed, ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  isArray,
  isFunction
} from '@dxtmisha/functional'

import type { ModelValueInclude } from '../../classes/ModelValueInclude'
import { CalendarDate, type CalendarDayEvent, type CalendarValue } from '../Calendar'
import type { DatePickerMode } from './basicTypes'
import type { DatePickerProps } from './props'
import type { DatePickerEmits } from './types'

/**
 * Manages draft vs committed values, calendar/input mode toggling, manual ISO parsing,
 * range/bounds validation, and confirm/cancel transitions for DatePicker.
 *
 * Управляет черновым и подтверждённым значениями, переключением режимов calendar/input,
 * разбором ручного ввода, валидацией диапазона/границ и действиями подтверждения/отмены.
 */
export class DatePickerState extends DesignLifecycleAbstract {
  /** Draft value being edited before confirmation / Черновое значение до подтверждения */
  readonly draftValue = ref<CalendarValue>(undefined)

  /** Internal mode state / Внутреннее состояние режима */
  protected readonly internalMode = ref<DatePickerMode>('calendar')

  /** Raw text value for single or start date input / Текстовое значение для одиночного или начального поля */
  readonly startInputText = ref<string>('')

  /** Raw text value for end date input in range mode / Текстовое значение для конечного поля */
  readonly endInputText = ref<string>('')

  /**
   * Constructor for DatePickerState.
   *
   * Конструктор для DatePickerState.
   * @param props component properties / свойства компонента
   * @param model model value synchronizer getter / геттер синхронизации модели
   * @param emits component event emitter / функция отправки событий
   */
  constructor(
    protected readonly props: Readonly<DatePickerProps>,
    protected readonly model: () => ModelValueInclude<CalendarValue>,
    protected readonly emits?: ConstrEmit<DatePickerEmits>
  ) {
    super()
    this.internalMode.value = this.props.inputMode ? 'input' : 'calendar'
    const initial = this.props.modelValue ?? this.props.value
    this.draftValue.value = this.cloneValue(initial)
    this.syncInputsFromDraft()
  }

  /** Effective active interaction mode / Итоговый активный режим взаимодействия */
  readonly mode = computed<DatePickerMode>(() => {
    return this.internalMode.value
  })

  /** Whether the current draft value satisfies bounds, disabled dates, and range ordering / Валидно ли текущее черновое значение */
  readonly isValid = computed<boolean>(() => {
    const minDate = CalendarDate.normalize(this.props.min)
    const maxDate = CalendarDate.normalize(this.props.max)
    const value = this.draftValue.value

    if (this.mode.value === 'input') {
      if (this.props.range) {
        if (this.startInputText.value && !CalendarDate.normalize(this.startInputText.value)) {
          return false
        }

        if (this.endInputText.value && !CalendarDate.normalize(this.endInputText.value)) {
          return false
        }
      } else if (this.startInputText.value && !CalendarDate.normalize(this.startInputText.value)) {
        return false
      }
    }

    const dates = this.toDateList(value)

    for (const date of dates) {
      if (minDate && date < minDate) {
        return false
      }

      if (maxDate && date > maxDate) {
        return false
      }

      if (this.isExplicitlyDisabled(date)) {
        return false
      }
    }

    if (this.props.range && dates.length === 2 && dates[0] > dates[1]) {
      return false
    }

    return true
  })

  /**
   * Synchronizes draft value and mode when external props change after mount.
   *
   * Синхронизирует черновик и режим при изменении внешних свойств после монтирования.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.modelValue ?? this.props.value,
        (nextValue) => {
          this.draftValue.value = this.cloneValue(nextValue)
          this.syncInputsFromDraft()
        }
      ),
      watch(
        () => this.props.inputMode,
        (isInput) => {
          if (isInput !== undefined) {
            this.internalMode.value = isInput ? 'input' : 'calendar'
          }
        }
      )
    )
  }

  /**
   * Sets draft and committed value directly.
   *
   * Напрямую устанавливает черновое и подтверждённое значение.
   * @param value target calendar value / целевое значение календаря
   */
  setValue(value?: CalendarValue): void {
    const cloned = this.cloneValue(value)
    this.draftValue.value = cloned
    this.syncInputsFromDraft()
    this.model().set(cloned)
  }

  /**
   * Switches between calendar and input modes.
   *
   * Переключает между режимами calendar и input.
   * @param mode target mode / целевой режим
   */
  setMode(mode: DatePickerMode): void {
    if (mode === 'input' && this.props.allowInput === false) {
      return
    }

    if (mode === this.internalMode.value) {
      return
    }

    this.internalMode.value = mode
    this.syncInputsFromDraft()
    this.emits?.('modeChange', mode)
  }

  /**
   * Toggles between calendar and manual input modes.
   *
   * Переключает между режимами календаря и ручного ввода.
   */
  toggleMode(): void {
    this.setMode(this.internalMode.value === 'calendar' ? 'input' : 'calendar')
  }

  /**
   * Clears the draft value and text input buffers.
   *
   * Очищает черновое значение и текстовые буферы полей ввода.
   */
  clear(): void {
    this.draftValue.value = undefined
    this.startInputText.value = ''
    this.endInputText.value = ''
  }

  /**
   * Commits the draft value when valid and emits change/confirm events.
   *
   * Подтверждает черновое значение при его валидности и отправляет change/confirm.
   */
  confirm(): void {
    if (this.props.disabled || this.props.readonly || !this.isValid.value) {
      return
    }

    const committed = this.cloneValue(this.draftValue.value)
    this.model().set(committed)
    this.emits?.('change', { value: committed }, committed)
    this.emits?.('confirm', committed)
  }

  /**
   * Reverts draft edits back to the committed value and emits cancel.
   *
   * Сбрасывает черновые изменения к подтверждённому значению и отправляет cancel.
   */
  cancel(): void {
    this.draftValue.value = this.cloneValue(this.model().get())
    this.syncInputsFromDraft()
    this.emits?.('cancel')
  }

  /**
   * Handles selection updates emitted from CalendarSelect or CalendarMultiple.
   *
   * Обрабатывает обновления выбора из CalendarSelect или CalendarMultiple.
   * @param event day event payload / данные события дня
   * @param value updated calendar value / обновлённое значение календаря
   */
  readonly onCalendarSelect = (event: CalendarDayEvent, value: CalendarValue): void => {
    this.draftValue.value = this.cloneValue(value)
    this.syncInputsFromDraft()
    this.emits?.('select', event, value)
    this.emits?.('input', event, value)

    if (this.props.autoConfirm && this.isSelectionComplete(value)) {
      this.confirm()
    }
  }

  /**
   * Handles manual text edits in the single or start date input field.
   *
   * Обрабатывает ручной ввод в одиночном поле или поле начальной даты.
   * @param rawValue typed text value / введённый текст
   */
  readonly onStartInput = (rawValue: string): void => {
    this.startInputText.value = rawValue
    this.applyDraftFromInputs()
  }

  /**
   * Handles manual text edits in the end date input field in range mode.
   *
   * Обрабатывает ручной ввод в поле конечной даты в режиме диапазона.
   * @param rawValue typed text value / введённый текст
   */
  readonly onEndInput = (rawValue: string): void => {
    this.endInputText.value = rawValue
    this.applyDraftFromInputs()
  }

  /**
   * Rebuilds draftValue from manual input text buffers when valid ISO dates are entered.
   *
   * Обновляет draftValue из буферов ручного ввода при вводе корректных дат ISO.
   */
  protected applyDraftFromInputs(): void {
    const start = CalendarDate.normalize(this.startInputText.value)

    if (!this.props.range) {
      if (this.startInputText.value === '') {
        this.draftValue.value = undefined
        this.emits?.('input', { value: undefined }, undefined)
      } else if (start) {
        this.draftValue.value = start
        this.emits?.('input', { date: start, value: start }, start)
      }
      return
    }

    const end = CalendarDate.normalize(this.endInputText.value)
    const next: string[] = []

    if (start) {
      next.push(start)
    }

    if (end) {
      next.push(end)
    }

    this.draftValue.value = next.length > 0 ? next : undefined
    this.emits?.('input', { value: this.draftValue.value }, this.draftValue.value)
  }

  /**
   * Synchronizes input text buffers from the active draftValue.
   *
   * Синхронизирует текстовые буферы полей ввода из текущего draftValue.
   */
  protected syncInputsFromDraft(): void {
    const dates = this.toDateList(this.draftValue.value)
    this.startInputText.value = dates[0] ?? ''
    this.endInputText.value = dates[1] ?? ''
  }

  /**
   * Checks whether a selection satisfies completion rules for autoConfirm.
   *
   * Проверяет завершённость выбора для автоматического подтверждения.
   * @param value candidate calendar value / проверяемое значение календаря
   * @returns true if selection is complete / true, если выбор завершён
   */
  protected isSelectionComplete(value: CalendarValue): boolean {
    if (this.props.range) {
      return isArray(value) && value.length === 2
    }

    return typeof value === 'string' && value.length > 0
  }

  /**
   * Checks whether a canonical date is excluded by disabledDates.
   *
   * Проверяет, отключена ли дата через disabledDates.
   * @param date canonical ISO date / каноническая дата ISO
   * @returns true if explicitly disabled / true, если дата явно отключена
   */
  protected isExplicitlyDisabled(date: string): boolean {
    const disabled = this.props.disabledDates

    if (!disabled) {
      return false
    }

    if (isFunction(disabled)) {
      return Boolean(disabled(date))
    }

    return disabled.includes(date)
  }

  /**
   * Converts a CalendarValue into an array of canonical normalized date strings.
   *
   * Преобразует CalendarValue в массив нормализованных строк дат.
   * @param value calendar value / значение календаря
   * @returns list of normalized dates / список нормализованных дат
   */
  protected toDateList(value: CalendarValue): string[] {
    if (!value) {
      return []
    }

    if (isArray(value)) {
      const list: string[] = []

      for (const entry of value) {
        const normalized = CalendarDate.normalize(entry)

        if (normalized) {
          list.push(normalized)
        }
      }

      return list
    }

    const single = CalendarDate.normalize(value)
    return single ? [single] : []
  }

  /**
   * Creates a shallow copy of array values to prevent external mutation.
   *
   * Создаёт поверхностную копию массива, предотвращая внешние мутации.
   * @param value calendar value / значение календаря
   * @returns cloned calendar value / копия значения календаря
   */
  protected cloneValue(value: CalendarValue): CalendarValue {
    return isArray(value) ? [...value] : value
  }
}

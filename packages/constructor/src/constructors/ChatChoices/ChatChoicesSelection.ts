import { computed, ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  isArray,
  isFilled
} from '@dxtmisha/functional'

import type { ModelInclude } from '../../classes/ModelInclude'
import type {
  ChatChoiceOption,
  ChatChoicesMode,
  ChatChoicesValue
} from './basicTypes'
import type { ChatChoicesProps } from './props'
import type { ChatChoicesEmits } from './types'

/**
 * Selection state coordinator for ChatChoices supporting single, multiple, confirm, and resolved flows.
 *
 * Координатор состояния выбора ChatChoices, поддерживающий режимы single, multiple, confirm и resolved.
 */
export class ChatChoicesSelection extends DesignLifecycleAbstract {
  /** Internal reactive list of selected values / Внутренний реактивный список выбранных значений */
  readonly selected = ref<string[]>([])

  /** Selected values for constant-time lookup, rebuilt when the selection changes / Выбранные значения для поиска за постоянное время, пересобираются при изменении выбора */
  protected readonly selectedSet = computed(() => new Set(this.getSelected()))

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param model model synchronizer getter / геттер синхронизации модели
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatChoicesProps>,
    protected readonly model: () => ModelInclude<ChatChoicesValue>,
    protected readonly emits?: ConstrEmit<ChatChoicesEmits>
  ) {
    super()
    this.syncFromProps()
  }

  /**
   * Returns active selection mode.
   *
   * Возвращает активный режим выбора.
   * @returns mode / режим
   */
  get mode(): ChatChoicesMode {
    return this.props.mode ?? 'single'
  }

  /**
   * Checks whether the component is interactive (neither disabled nor resolved).
   *
   * Проверяет, доступен ли компонент для взаимодействия (не отключён и не завершён).
   * @returns true when interactive / true, если доступен для взаимодействия
   */
  isInteractive(): boolean {
    return !this.props.disabled && !this.props.resolved
  }

  /**
   * Checks whether a specific option value is selected.
   *
   * Проверяет, выбрано ли конкретное значение варианта.
   * @param value option value / значение варианта
   * @returns true if selected / true, если выбрано
   */
  isSelected(value: string): boolean {
    return this.selectedSet.value.has(value)
  }

  /**
   * Converts selected array into the emitted value format for the current mode.
   *
   * Преобразует массив выбранных значений в формат события для текущего режима.
   * @param values selected values array / массив выбранных значений
   * @returns normalized value / нормализованное значение
   */
  getPayloadValue(values: string[] = this.getSelected()): ChatChoicesValue {
    if (this.mode === 'multiple') {
      return [...values]
    }

    return values[0]
  }

  /**
   * Returns current selected values, prioritizing controlled modelValue when provided.
   *
   * Возвращает текущие выбранные значения с приоритетом управляемого modelValue.
   * @returns selected value array / массив выбранных значений
   */
  getSelected(): string[] {
    if (this.props.modelValue !== undefined) {
      return this.normalizeValue(this.props.modelValue)
    }

    return [...this.selected.value]
  }

  /**
   * Returns selected option objects matching current selection values.
   *
   * Возвращает объекты вариантов, соответствующие текущему выбору.
   * @returns matching option items / подходящие объекты вариантов
   */
  getSelectedOptions(): ChatChoiceOption[] {
    const currentSet = new Set(this.getSelected())
    const options = this.props.options ?? []

    return options.filter(option => currentSet.has(option.value))
  }

  /**
   * Resets internal selection and emits cleared model value.
   *
   * Сбрасывает внутренний выбор и отправляет пустое значение модели.
   */
  readonly reset = (): void => {
    this.selected.value = []
    this.model().emit(this.mode === 'multiple' ? [] : undefined)
  }

  /**
   * Emits cancel action when interactive.
   *
   * Отправляет событие отмены, если компонент активен.
   */
  readonly cancel = (): void => {
    if (!this.isInteractive()) {
      return
    }

    this.emits?.('cancel')
  }

  /**
   * Checks whether submitting the current selection is allowed.
   *
   * Проверяет, разрешена ли отправка текущего выбора.
   * @returns true if can submit / true, если можно подтвердить
   */
  canSubmit(): boolean {
    if (!this.isInteractive()) {
      return false
    }

    if (this.mode === 'confirm' && (!this.props.options || this.props.options.length === 0)) {
      return true
    }

    return this.getSelected().length > 0
  }

  /**
   * Emits custom answer trigger when interactive.
   *
   * Отправляет событие перехода к собственному ответу, если компонент активен.
   */
  readonly custom = (): void => {
    if (!this.isInteractive()) {
      return
    }

    this.emits?.('custom')
  }

  /**
   * Synchronizes external modelValue/value changes when mounted.
   *
   * Синхронизирует внешние изменения modelValue/value при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => [this.props.modelValue, this.props.value],
        () => {
          this.syncFromProps()
        },
        { deep: true }
      )
    )
  }

  /**
   * Handles selecting or toggling an option.
   *
   * Обрабатывает выбор или переключение варианта.
   * @param option clicked option / выбранный вариант
   */
  readonly selectOption = (option: ChatChoiceOption): void => {
    if (!this.isInteractive() || option.disabled) {
      return
    }

    const current = this.getSelected()
    let next: string[]

    if (this.mode === 'multiple') {
      next = current.includes(option.value)
        ? current.filter(item => item !== option.value)
        : [...current, option.value]
    } else {
      next = [option.value]
    }

    this.selected.value = next
    const payload = this.getPayloadValue(next)

    this.model().emit(payload)
    this.emits?.('select', option, payload)

    if (this.mode === 'single' && this.props.autoSubmit !== false) {
      const nextSet = new Set(next)
      const selectedOptions = (this.props.options ?? []).filter(item => nextSet.has(item.value))
      this.emits?.('submit', payload, selectedOptions)
    }
  }

  /**
   * Submits the current selection.
   *
   * Подтверждает и отправляет текущий выбор.
   */
  readonly submit = (): void => {
    if (!this.canSubmit()) {
      return
    }

    const current = this.getSelected()
    const payload = this.mode === 'confirm' && (!this.props.options || this.props.options.length === 0)
      ? 'confirm'
      : this.getPayloadValue(current)

    this.emits?.('submit', payload, this.getSelectedOptions())
  }

  /**
   * Normalizes single or array input into a deduplicated string array.
   *
   * Нормализует одиночное или списочное значение в дедуплицированный массив строк.
   * @param value incoming value / входное значение
   * @returns string array / массив строк
   */
  protected normalizeValue(value: ChatChoicesValue): string[] {
    if (isArray(value)) {
      return Array.from(new Set(value.filter(item => isFilled(item))))
    }

    if (isFilled(value)) {
      return [value]
    }

    return []
  }

  /**
   * Copies prop value into internal selected ref.
   *
   * Копирует значение из props во внутренний ref выбора.
   */
  protected syncFromProps(): void {
    const incoming = this.props.modelValue !== undefined
      ? this.props.modelValue
      : this.props.value

    this.selected.value = this.normalizeValue(incoming)
  }
}

import { ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  type NumberOrString,
  toNumberOrUndefined
} from '@dxtmisha/functional'

import type { EnabledInclude } from '../../classes/EnabledInclude'
import type { ModelValueInclude } from '../../classes/ModelValueInclude'

import type { QuantityEventData, QuantityInputMode, QuantitySource } from './basicTypes'
import type { QuantityProps } from './props'
import type { QuantityEmits } from './types'

/**
 * Manages the numeric state, decimal precision, bounds, stepping, remove threshold,
 * and editable draft text of Quantity.
 *
 * Управляет числовым состоянием, точностью дробных чисел, границами, шагами,
 * порогом удаления и черновым текстом ручного ввода для Quantity.
 */
export class QuantityState extends DesignLifecycleAbstract {
  /**
   * Parses an external value into a non-negative number or undefined.
   *
   * Преобразует внешнее значение в неотрицательное число или undefined.
   * @param value raw numeric or string value / исходное числовое или строковое значение
   * @returns normalized number or undefined / нормализованное число или undefined
   */
  static toModelValue(value?: NumberOrString): number | undefined {
    const parsed = toNumberOrUndefined(value)

    if (parsed === undefined || !Number.isFinite(parsed)) {
      return undefined
    }

    return Math.max(0, parsed)
  }

  /**
   * Returns the number of decimal places of a finite number.
   *
   * Возвращает количество знаков после запятой конечного числа.
   * @param value finite number / конечное число
   * @returns decimal precision / количество знаков после запятой
   */
  static getPrecision(value: number): number {
    if (!Number.isFinite(value)) {
      return 0
    }

    const text = value.toString().toLowerCase()
    const [base = '', exponentPart] = text.split('e')
    const dotIndex = base.indexOf('.')
    const decimals = dotIndex >= 0 ? base.length - dotIndex - 1 : 0
    const exponent = exponentPart ? Number(exponentPart) : 0

    return Math.max(0, decimals - exponent)
  }

  /**
   * Rounds a floating-point result to the given decimal precision without negative zero.
   *
   * Округляет число с плавающей точкой до заданной точности без отрицательного нуля.
   * @param value value to round / округляемое значение
   * @param precision decimal places / количество знаков после запятой
   * @returns rounded number / округлённое число
   */
  static roundToPrecision(value: number, precision: number): number {
    const safePrecision = Math.min(10, Math.max(0, precision))
    const factor = 10 ** safePrecision
    const rounded = Math.round((value + Number.EPSILON) * factor) / factor

    return Object.is(rounded, -0) ? 0 : rounded
  }

  /** Uncommitted text typed into the editable input / Незафиксированный текст, введённый в поле */
  readonly draft = ref<string | undefined>(undefined)

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param enabled enabled state getter / геттер состояния активности
   * @param model model value synchronizer getter / геттер синхронизации модели
   * @param emits component event emitter / функция отправки событий
   */
  constructor(
    protected readonly props: Readonly<QuantityProps>,
    protected readonly enabled: () => EnabledInclude,
    protected readonly model: () => ModelValueInclude<number>,
    protected readonly emits?: ConstrEmit<QuantityEmits>
  ) {
    super()
  }

  /**
   * Whether the quantity is greater than zero.
   *
   * Больше ли количество нуля.
   * @returns true when active / true, если количество больше нуля
   */
  isActive(): boolean {
    return this.getValue() > 0
  }

  /**
   * Whether the add-to-cart button is disabled.
   *
   * Отключена ли кнопка добавления в корзину.
   * @returns true when disabled / true, если кнопка отключена
   */
  isAddDisabled(): boolean {
    const max = this.getMax()

    return this.isLocked()
      || (max !== undefined && max <= 0)
  }

  /**
   * Whether the next decrement action removes the item to zero.
   *
   * Приведёт ли следующее уменьшение к удалению (сбросу в ноль).
   * @returns true at the remove threshold / true на границе удаления
   */
  isAtRemoveThreshold(): boolean {
    const value = this.getValue()

    if (value <= 0 || !this.isRemovable()) {
      return false
    }

    const min = this.getMin()

    if (min > 0 && value <= min) {
      return true
    }

    return this.roundStep(value - this.getStep(), value) <= 0
  }

  /**
   * Whether the control is collapsed to the single add-to-cart button.
   *
   * Свёрнут ли компонент в одну кнопку добавления в корзину.
   * @returns true when collapsed / true, если свёрнут
   */
  isCollapsed(): boolean {
    return !this.props.alwaysOpen && !this.isActive()
  }

  /**
   * Whether the quantity allows fractional decimal values.
   *
   * Поддерживает ли количество дробные значения.
   * @returns true when decimal digits are allowed / true, если разрешены дробные знаки
   */
  isDecimal(): boolean {
    return this.getFraction() > 0
      || QuantityState.getPrecision(this.getValue()) > 0
  }

  /**
   * Whether the decrement/delete button is disabled.
   *
   * Отключена ли кнопка уменьшения/удаления.
   * @returns true when disabled / true, если кнопка отключена
   */
  isDecrementDisabled(): boolean {
    const value = this.getValue()

    return this.isLocked()
      || value <= 0
      || (!this.isRemovable() && value <= this.getMin())
  }

  /**
   * Whether the increment button is disabled.
   *
   * Отключена ли кнопка увеличения.
   * @returns true when disabled / true, если кнопка отключена
   */
  isIncrementDisabled(): boolean {
    const max = this.getMax()

    return this.isLocked()
      || (max !== undefined && this.getValue() >= max)
  }

  /**
   * Whether the component is disabled or read-only.
   *
   * Отключён ли компонент или находится в режиме только для чтения.
   * @returns true when locked / true, если заблокирован
   */
  isLocked(): boolean {
    return !this.enabled().isEnabled
  }

  /**
   * Whether dropping to zero / removing from cart is allowed.
   *
   * Разрешено ли удаление / сброс количества в ноль.
   * @returns true when removable / true, если удаление разрешено
   */
  isRemovable(): boolean {
    return this.props.removable !== false
  }

  /**
   * Returns the decimal precision derived from step and min.
   *
   * Возвращает количество дробных знаков на основе step и min.
   * @returns fraction digit count / количество знаков после запятой
   */
  getFraction(): number {
    return Math.max(
      QuantityState.getPrecision(this.getStep()),
      QuantityState.getPrecision(this.getMin())
    )
  }

  /**
   * Returns the initial value applied when adding from zero.
   *
   * Возвращает начальное значение при добавлении из нуля.
   * @returns initial positive quantity / начальное положительное количество
   */
  getInitialValue(): number {
    const min = this.getMin()
    const step = this.getStep()
    const max = this.getMax()
    const initial = min > 0 ? min : step

    if (max !== undefined) {
      return Math.max(0, Math.min(initial, max))
    }

    return initial
  }

  /**
   * Returns the virtual keyboard mode for mobile devices.
   *
   * Возвращает режим виртуальной клавиатуры для мобильных устройств.
   * @returns inputmode attribute value / значение атрибута inputmode
   */
  getInputMode(): QuantityInputMode {
    if (this.props.inputMode) {
      return this.props.inputMode
    }

    return this.isDecimal() ? 'decimal' : 'numeric'
  }

  /**
   * Returns the string displayed inside the editable input.
   *
   * Возвращает строку, отображаемую внутри поля ручного ввода.
   * @returns input text / текст поля ввода
   */
  getInputValue(): string {
    if (this.draft.value !== undefined) {
      return this.draft.value
    }

    return String(this.getValue())
  }

  /**
   * Returns the fraction digits count used by the embedded Mask component.
   *
   * Возвращает количество дробных знаков для встроенного компонента Mask.
   * @returns fraction digits count / количество знаков после запятой
   */
  getMaskFraction(): number {
    return Math.max(
      this.getFraction(),
      QuantityState.getPrecision(this.getValue())
    )
  }

  /**
   * Returns the minimum allowed quantity (always >= 0).
   *
   * Возвращает минимально допустимое количество (всегда >= 0).
   * @returns minimum value / минимальное значение
   */
  getMin(): number {
    const parsed = toNumberOrUndefined(this.props.min)

    if (parsed === undefined || !Number.isFinite(parsed)) {
      return 0
    }

    return Math.max(0, parsed)
  }

  /**
   * Returns the maximum allowed quantity or undefined if unbounded.
   *
   * Возвращает максимально допустимое количество или undefined, если не ограничено.
   * @returns maximum value or undefined / максимальное значение или undefined
   */
  getMax(): number | undefined {
    const parsed = toNumberOrUndefined(this.props.max)

    if (parsed === undefined || !Number.isFinite(parsed)) {
      return undefined
    }

    return Math.max(0, parsed)
  }

  /**
   * Returns the positive step size (defaults to 1).
   *
   * Возвращает положительный шаг изменения (по умолчанию 1).
   * @returns step size / размер шага
   */
  getStep(): number {
    const parsed = toNumberOrUndefined(this.props.step)

    if (parsed === undefined || !Number.isFinite(parsed) || parsed <= 0) {
      return 1
    }

    return parsed
  }

  /**
   * Returns the current normalized numeric value.
   *
   * Возвращает текущее нормализованное числовое значение.
   * @returns current value / текущее значение
   */
  getValue(): number {
    const current = this.model().get()

    if (current !== undefined && Number.isFinite(current)) {
      return Math.max(0, current)
    }

    return QuantityState.toModelValue(this.props.modelValue ?? this.props.value) ?? 0
  }

  /**
   * Updates the editable draft text without committing yet.
   *
   * Обновляет черновой текст поля ввода без фиксации.
   * @param text typed text / введённый текст
   */
  setDraft(text: string): void {
    if (this.isLocked()) {
      return
    }

    this.draft.value = text
  }

  /**
   * Clamps and commits a new numeric value, emitting model and domain events.
   *
   * Ограничивает и применяет новое числовое значение, испуская события модели и доменные события.
   * @param rawValue desired value / желаемое значение
   * @param source change source / источник изменения
   * @returns committed value / применённое значение
   */
  setValue(rawValue: number, source: QuantitySource = 'api'): number {
    const previous = this.getValue()

    this.draft.value = undefined

    if (this.isLocked() && source !== 'api') {
      return previous
    }

    if (!Number.isFinite(rawValue)) {
      return previous
    }

    const nextValue = this.clamp(rawValue)

    if (nextValue === previous) {
      return previous
    }

    this.model().set(nextValue)

    const data: QuantityEventData = {
      value: nextValue,
      previous,
      source
    }

    this.emits?.('change', nextValue, data)

    if (previous === 0 && nextValue > 0) {
      this.emits?.('add', nextValue, data)
    } else if (previous > 0 && nextValue === 0 && this.isRemovable()) {
      this.emits?.('remove', nextValue, data)
    }

    if (source === 'increment' && nextValue > previous) {
      this.emits?.('increment', nextValue, data)
    } else if (source === 'decrement' && nextValue < previous) {
      this.emits?.('decrement', nextValue, data)
    }

    return nextValue
  }

  /**
   * Adds the initial quantity when the current value is zero.
   *
   * Добавляет начальное количество при текущем значении ноль.
   * @returns resulting value / итоговое значение
   */
  add(): number {
    if (this.isAddDisabled()) {
      return this.getValue()
    }

    const current = this.getValue()

    if (current > 0) {
      return current
    }

    return this.setValue(this.getInitialValue(), 'add')
  }

  /**
   * Resets the quantity to zero when removal is allowed.
   *
   * Сбрасывает количество в ноль, если удаление разрешено.
   * @returns resulting value / итоговое значение
   */
  remove(): number {
    if (this.isLocked() || !this.isRemovable()) {
      return this.getValue()
    }

    return this.setValue(0, 'remove')
  }

  /**
   * Discards the current editable draft and restores the committed value.
   *
   * Сбрасывает текущий черновой ввод и восстанавливает зафиксированное значение.
   */
  cancelDraft(): void {
    this.draft.value = undefined
  }

  /**
   * Clamps a numeric value to the configured bounds.
   *
   * Ограничивает числовое значение заданными границами.
   * @param value candidate numeric value / проверяемое числовое значение
   * @returns clamped value / ограниченное значение
   */
  clamp(value: number): number {
    const min = this.getMin()
    const max = this.getMax()

    if (value <= 0) {
      if (this.isRemovable()) {
        return 0
      }

      return max !== undefined ? Math.min(min, max) : min
    }

    let result = value

    if (min > 0 && result < min) {
      result = min
    }

    if (max !== undefined && result > max) {
      result = max
    }

    return Math.max(0, result)
  }

  /**
   * Parses and commits the current editable draft text.
   *
   * Разбирает и применяет текущий черновой текст поля ввода.
   * @returns committed value / применённое значение
   */
  commitDraft(): number {
    if (this.draft.value === undefined) {
      return this.getValue()
    }

    const normalized = this.draft.value
      .trim()
      .replace(/[\s\u00A0]+/g, '')
      .replace(',', '.')

    this.draft.value = undefined

    if (normalized === '') {
      return this.setValue(this.isRemovable() ? 0 : this.getMin(), 'input')
    }

    const parsed = Number(normalized)

    if (!Number.isFinite(parsed)) {
      return this.getValue()
    }

    return this.setValue(parsed, 'input')
  }

  /**
   * Decrements the quantity by one step or removes it when at the remove threshold.
   *
   * Уменьшает количество на один шаг или удаляет при достижении порога удаления.
   * @returns resulting value / итоговое значение
   */
  decrement(): number {
    if (this.isDecrementDisabled()) {
      return this.getValue()
    }

    if (this.isAtRemoveThreshold()) {
      return this.setValue(0, 'remove')
    }

    const current = this.getValue()
    const min = this.getMin()
    const rawNext = this.roundStep(current - this.getStep(), current)
    const lowerBound = min > 0 ? min : 0
    const nextValue = Math.max(lowerBound, rawNext)

    return this.setValue(nextValue, 'decrement')
  }

  /**
   * Increments the quantity by one step (or to the initial value when zero).
   *
   * Увеличивает количество на один шаг (или до начального значения при нуле).
   * @returns resulting value / итоговое значение
   */
  increment(): number {
    if (this.isIncrementDisabled()) {
      return this.getValue()
    }

    const current = this.getValue()

    if (current <= 0) {
      return this.setValue(this.getInitialValue(), 'increment')
    }

    const nextValue = this.roundStep(current + this.getStep(), current)

    return this.setValue(nextValue, 'increment')
  }

  /**
   * Synchronizes draft cleanup with external model value changes after mount.
   *
   * Синхронизирует сброс черновика с внешними изменениями модели после монтирования.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.model().value.value,
        () => {
          this.draft.value = undefined
        }
      )
    )
  }

  /**
   * Rounds a stepped arithmetic result using step, min, and current value precisions.
   *
   * Округляет результат шаговой арифметики с учётом точности шага, минимума и текущего значения.
   * @param value computed value / вычисленное значение
   * @param current current value before step / текущее значение до шага
   * @returns rounded number / округлённое число
   */
  protected roundStep(value: number, current: number): number {
    const precision = Math.max(
      QuantityState.getPrecision(this.getStep()),
      QuantityState.getPrecision(this.getMin()),
      QuantityState.getPrecision(current)
    )

    return QuantityState.roundToPrecision(value, precision)
  }
}

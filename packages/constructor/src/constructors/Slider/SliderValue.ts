// ai-none

import { isArray, isString } from '@dxtmisha/functional'

import type { ModelValueInclude } from '../../classes/ModelValueInclude'

import type { SliderFocus } from './SliderFocus'
import type { SliderMarks } from './SliderMarks'
import type { SliderMarksData } from './SliderMarksData'

import { SliderFocusType, type SliderValueProp, type SliderValueType } from './basicTypes'
import type { SliderProps } from './props'

/**
 * Class for calculating slider min and max value bounds.
 *
 * Класс для вычисления минимального и максимального значения слайдера.
 */
export class SliderValue {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input properties / входящие свойства
   * @param focus getter returning focus handle manager / функция, возвращающая менеджер фокуса ползунка
   * @param marks getter returning marks manager / функция, возвращающая менеджер меток
   * @param marksData getter returning marks data manager / функция, возвращающая менеджер данных меток
   * @param model getter returning model value helper / функция, возвращающая помощник значения модели
   */
  constructor(
    protected readonly props: Readonly<SliderProps>,
    protected readonly focus: () => SliderFocus,
    protected readonly marks: () => SliderMarks,
    protected readonly marksData: () => SliderMarksData,
    protected readonly model: () => ModelValueInclude<SliderValueType>
  ) { }

  /**
   * Returns the lower value of the pair kept inside the bounds, or the minimum range bound.
   *
   * Возвращает меньшее значение пары в пределах границ или минимальную границу диапазона.
   * @returns mark min / минимальное значение
   */
  get min(): number {
    const currentValue = this.get()

    if (
      this.props.multiple
      && isArray(currentValue)
    ) {
      const minimum = SliderValue.toNumericValue(currentValue[0])

      if (minimum !== undefined) {
        return this.marksData().toStep(
          Math.min(minimum, SliderValue.toNumericValue(currentValue[1]) ?? minimum)
        )
      }
    }

    return this.marksData().minNumber
  }

  /**
   * Returns the upper value of the pair or the single value, kept inside the bounds.
   *
   * Возвращает большее значение пары или одиночное значение в пределах границ.
   * @returns mark max / максимальное значение
   */
  get max(): number {
    const currentValue = this.get()

    if (isArray(currentValue)) {
      const minimum = SliderValue.toNumericValue(currentValue[0])
      const maximum = SliderValue.toNumericValue(currentValue[1]) ?? minimum

      return maximum === undefined
        ? this.marksData().toStep(this.marksData().maxNumber)
        : this.marksData().toStep(Math.max(maximum, minimum ?? maximum))
    }

    const numericValue = SliderValue.toNumericValue(currentValue)

    if (numericValue !== undefined) {
      return this.marksData().toStep(numericValue)
    }

    if (this.props.multiple) {
      return this.marksData().toStep(this.marksData().maxNumber)
    }

    return this.marksData().minNumber
  }

  /**
   * Checks whether the current model value equals the given one.
   *
   * Проверяет, равно ли текущее значение модели переданному.
   * @param value value or range to compare / значение или диапазон для сравнения
   * @returns true if both are equal / true, если они равны
   */
  isEqual(value: SliderValueType | undefined): boolean {
    const currentValue = this.get()

    if (isArray(currentValue) && isArray(value)) {
      return currentValue[0] === value[0] && currentValue[1] === value[1]
    }

    return currentValue === value
  }

  /**
   * Returns current model value.
   *
   * Возвращает текущее значение модели.
   * @returns current model value / текущее значение модели
   */
  get(): SliderValueType | undefined {
    return this.model().get()
  }

  /**
   * Returns the model value as it is shown: inside the bounds and in ascending order.
   *
   * Возвращает значение модели в отображаемом виде: в пределах границ и по возрастанию.
   * @returns bounded value or undefined without a value / ограниченное значение или undefined без значения
   */
  getBounded(): SliderValueType | undefined {
    const currentValue = this.get()

    if (currentValue === undefined) {
      return undefined
    }

    return isArray(currentValue)
      ? [this.min, this.max]
      : this.max
  }

  /**
   * Sets slider value and updates handle focus.
   *
   * Устанавливает значение слайдера и обновляет фокус ползунка.
   * @param targetValue new slider value / новое значение слайдера
   * @param focusType handle focus / фокус ползунка
   * @returns true if the model value changed / true, если значение модели изменилось
   */
  set(
    targetValue: SliderValueType,
    focusType: SliderFocusType = SliderFocusType.max
  ): boolean {
    this.focus().set(focusType)

    const nextValue = this.toNextValue(targetValue, focusType)

    // An equal range is a new array, which would still send update events
    // Равный диапазон — это новый массив, который всё равно отправил бы события обновления
    if (nextValue === undefined || this.isEqual(nextValue)) {
      return false
    }

    this.model().set(nextValue)
    return true
  }

  /**
   * Converts incoming values to finite numbers and reuses equal ranges to avoid repeated model events.
   *
   * Преобразует входные значения в конечные числа и сохраняет равные диапазоны, чтобы исключить повторные события модели.
   * @param value incoming value or range / входное значение или диапазон
   * @param previous previous normalized value / предыдущее нормализованное значение
   * @returns numeric value or undefined for invalid input / числовое значение или undefined для некорректных данных
   */
  static toModelValue(value?: SliderValueProp, previous?: SliderValueType): SliderValueType | undefined {
    if (!isArray(value)) {
      return this.toNumericValue(value)
    }

    const minimum = this.toNumericValue(value[0])
    const maximum = this.toNumericValue(value[1])

    if (minimum === undefined || maximum === undefined) {
      return undefined
    }

    if (isArray(previous) && previous[0] === minimum && previous[1] === maximum) {
      return previous
    }

    return minimum === value[0] && maximum === value[1]
      ? value as [number, number]
      : [minimum, maximum]
  }

  /**
   * Builds the model value that a new target leads to, respecting bounds, step and distance.
   *
   * Строит значение модели, к которому ведёт новая цель, с учётом границ, шага и расстояния.
   * @param targetValue new slider value / новое значение слайдера
   * @param focusType handle focus / фокус ползунка
   * @returns next value or undefined for unusable input / следующее значение или undefined для непригодных данных
   */
  protected toNextValue(
    targetValue: SliderValueType,
    focusType: SliderFocusType
  ): SliderValueType | undefined {
    if (
      this.props.multiple
      && isArray(targetValue)
    ) {
      const rawMin = SliderValue.toNumericValue(targetValue[0])
      const rawMax = SliderValue.toNumericValue(targetValue[1])

      if (
        rawMin === undefined
        || rawMax === undefined
      ) {
        return undefined
      }

      const marksData = this.marksData()
      const marks = this.marks()
      const minBound = marksData.minNumber
      const maxBound = marksData.maxNumber
      const boundedMax = marks.checkValue(rawMax, minBound, maxBound, SliderFocusType.max)
      const checkedMin = marks.checkValue(rawMin, minBound, boundedMax, SliderFocusType.min)
      const checkedMax = marks.checkValue(rawMax, checkedMin, maxBound, SliderFocusType.max)

      return [checkedMin, checkedMax]
    }

    if (
      typeof targetValue !== 'number'
      || !Number.isFinite(targetValue)
    ) {
      return undefined
    }

    const checkedValue = this.marks().checkValue(targetValue, this.min, this.max, focusType)

    if (this.props.multiple) {
      return focusType === SliderFocusType.min
        ? [checkedValue, this.max]
        : [this.min, checkedValue]
    }

    return checkedValue
  }

  /**
   * Safely parses numeric or numeric-string value into a finite number.
   *
   * Безопасно преобразует числовое или строковое числовое значение в конечное число.
   * @param value candidate value / проверяемое значение
   * @returns finite number or undefined / конечное число или undefined
   */
  protected static toNumericValue(value: unknown): number | undefined {
    if (typeof value === 'number') {
      return Number.isFinite(value) ? value : undefined
    }

    if (
      isString(value)
      && value.trim() !== ''
    ) {
      const parsed = Number(value)
      return Number.isFinite(parsed) ? parsed : undefined
    }

    return undefined
  }
}

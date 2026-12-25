// ai-none

import { computed, type ComputedRef } from 'vue'

import {
  type DesignName,
  isArray,
  isObject,
  isObjectNotArray,
  roundDecimal,
  toNumber,
  toNumberPositive,
  toPercentBy100
} from '@dxtmisha/functional'

import type { SliderMarkItemValue, SliderMarkList } from './basicTypes'
import type { SliderPropsBasic } from './props'

/**
 * Class for computing and managing normalized slider mark items list.
 *
 * Класс для вычисления и управления нормализованным списком элементов меток слайдера.
 */
export class SliderMarksData {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input properties / входящие свойства
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly props: Readonly<SliderPropsBasic>,
    protected readonly naming: DesignName
  ) {
  }

  /** Computed list of normalized mark items / Вычисляемый список нормализованных элементов меток */
  readonly data = computed<SliderMarkList | undefined>(() => {
    if (this.props.marks) {
      const rawList = this.getRawMarks()
      const resultList: SliderMarkList = []

      rawList.forEach((item: unknown) => {
        const mark = this.getItemMark(item)
        const value = this.getItemValue(item, mark)

        resultList.push({
          mark,
          value,
          label: this.getItemLabel(item, value),
          style: {
            [this.naming.getStyle('mark')]: `${this.toPercent(mark)}%`
          }
        })
      })

      if (resultList.length > 0) {
        resultList.sort((itemA, itemB) => itemA.mark - itemB.mark)
        return resultList
      }
    }

    return undefined
  })

  /**
   * Returns minimum numeric value of range.
   *
   * Возвращает минимальное числовое значение диапазона.
   * @returns minimum value / минимальное значение
   */
  get minNumber(): number {
    return toNumber(this.props.min ?? 0)
  }

  /**
   * Returns maximum numeric value of range.
   *
   * Возвращает максимальное числовое значение диапазона.
   * @returns maximum value / максимальное значение
   */
  get maxNumber(): number {
    return toNumber(this.props.max ?? 100)
  }

  /**
   * Returns minimum required distance between handles in multiple mode.
   *
   * Возвращает минимальное допустимое расстояние между ползунками в режиме множественного выбора.
   * @returns minimum distance / минимальное расстояние
   */
  get minimumDistanceNumber(): number {
    return Math.max(0, toNumber(this.props.minimumDistance ?? 1))
  }

  /**
   * Returns step size for value increment.
   *
   * Возвращает размер шага для прироста значения.
   * @returns step size / размер шага
   */
  get stepNumber(): number {
    return toNumberPositive(this.props.step, 1)
  }

  /**
   * Checks if mark items list is present and non-empty.
   *
   * Проверяет, присутствует ли список элементов меток и не пуст ли он.
   * @returns true if marks exist / true, если метки присутствуют
   */
  is(): this is { data: ComputedRef<SliderMarkList> } {
    return Boolean(this.data.value)
  }

  /**
   * Checks whether a mark sits on an end of the rail: on min, max or beyond them.
   *
   * Проверяет, стоит ли метка на краю рельса: на min, max или за ними.
   * @param mark numeric mark value / числовое значение метки
   * @returns true if the mark is on an end / true, если метка на краю
   */
  isEdge(mark: number): boolean {
    return mark <= this.minNumber || mark >= this.maxNumber
  }

  /**
   * Checks whether values snap to marks instead of the step grid.
   *
   * Проверяет, привязаны ли значения к меткам, а не к сетке шага.
   * @returns true if magnet is on and marks exist / true, если включён magnet и есть метки
   */
  isMagnet(): boolean {
    return Boolean(this.props.magnet) && this.is()
  }

  /**
   * Returns list of normalized mark items.
   *
   * Возвращает список нормализованных элементов меток.
   * @returns mark items list or undefined / список элементов меток или undefined
   */
  get(): SliderMarkList | undefined {
    return this.data.value
  }

  /**
   * Rounds numeric value according to the decimal precision of step and min.
   *
   * Округляет числовое значение с учётом точности десятичных знаков шага и минимума.
   * @param value numeric value / числовое значение
   * @returns rounded numeric value / округлённое числовое значение
   */
  roundValue(value: number): number {
    return roundDecimal(value, this.stepNumber, this.minNumber)
  }

  /**
   * Converts a numeric value to percentage relative to min and max.
   *
   * Переводит числовое значение в процент относительно min и max.
   * @param value numeric value / числовое значение
   * @returns calculated percentage / вычисленный процент
   */
  toPercent(value: number): number {
    const min = this.minNumber
    const max = this.maxNumber

    if (
      max <= min
      || value <= min
    ) {
      return 0
    }

    if (value >= max) {
      return 100
    }

    return toPercentBy100(max - min, value - min)
  }

  /**
   * Brings a number inside the bounds and onto the step grid counted from min, like a native range input.
   * With magnet marks only the bounds apply.
   *
   * Приводит число к границам и сетке шага от min, как нативный range.
   * При привязке к меткам действуют только границы.
   * @param value numeric value / числовое значение
   * @param rounding direction of rounding to the grid / направление округления к сетке
   * @returns value the slider can hold / значение, которое может принять слайдер
   */
  toStep(
    value: number,
    rounding: (quotient: number) => number = Math.round
  ): number {
    const min = this.minNumber
    const max = this.maxNumber
    const bounded = Math.max(min, Math.min(max, value))

    if (this.isMagnet()) {
      return bounded
    }

    const step = this.stepNumber
    // Removes the binary tail of a division such as 0.3 / 0.1
    // Убирает двоичный хвост деления вроде 0.3 / 0.1
    const toQuotient = (distance: number): number => Number((distance / step).toFixed(9))
    const quotient = Math.min(
      rounding(toQuotient(bounded - min)),
      Math.floor(toQuotient(max - min))
    )

    return this.roundValue(Math.max(0, quotient) * step + min)
  }

  /**
   * Converts percentage back into a numeric value relative to min, max, and step.
   * With magnet marks only the bounds apply.
   *
   * Переводит процент обратно в числовое значение относительно min, max и step.
   * При привязке к меткам действуют только границы.
   * @param percent percentage value / значение в процентах
   * @returns calculated bounded value / вычисленное ограниченное значение
   */
  toValue(percent: number): number {
    const min = this.minNumber
    const max = this.maxNumber

    if (max <= min) {
      return min
    }

    const rawValue = ((max - min) / 100) * percent + min

    // The step grid would move the pointer away from magnet marks that lie between its lines
    // Сетка шага сдвинула бы указатель от меток магнита, лежащих между её линиями
    if (this.isMagnet()) {
      return Math.max(min, Math.min(max, rawValue))
    }

    const step = this.stepNumber
    const stepValue = this.roundValue(Math.round((rawValue - min) / step) * step + min)

    return Math.max(min, Math.min(max, stepValue))
  }

  /**
   * Returns property key name for text label lookup.
   *
   * Возвращает имя ключа свойства для поиска текста метки.
   * @returns key name / имя ключа
   */
  protected get keyLabel(): string {
    return this.props.keyLabel ?? 'label'
  }

  /**
   * Returns property key name for value lookup.
   *
   * Возвращает имя ключа свойства для поиска значения.
   * @returns key name / имя ключа
   */
  protected get keyValue(): string {
    return this.props.keyValue ?? 'value'
  }

  /**
   * Extracts text label representation from raw item.
   *
   * Извлекает текстовое представление метки из сырого элемента.
   * @param item raw item / сырой элемент
   * @param value computed item value / вычисленное значение элемента
   * @returns text label string / строка текста метки
   */
  protected getItemLabel(item: unknown, value: SliderMarkItemValue): string {
    if (isObjectNotArray(item)) {
      const record = item as Record<string, unknown>
      return String(record[this.keyLabel] ?? record.label ?? value)
    }

    return String(item)
  }

  /**
   * Extracts numeric mark position value from raw item.
   *
   * Извлекает числовое значение позиции метки из сырого элемента.
   * @param item raw item / сырой элемент
   * @returns numeric mark value / числовое значение метки
   */
  protected getItemMark(item: unknown): number {
    if (isObjectNotArray(item)) {
      const record = item as Record<string, unknown>
      return toNumber(record.mark ?? record[this.keyValue] ?? record.value ?? 0)
    }

    return toNumber(item)
  }

  /**
   * Extracts target mark payload value from raw item.
   *
   * Извлекает целевое значение данных метки из сырого элемента.
   * @param item raw item / сырой элемент
   * @param mark computed mark position value / вычисленное значение позиции метки
   * @returns payload value / значение данных
   */
  protected getItemValue(item: unknown, mark: number): SliderMarkItemValue {
    if (isObjectNotArray(item)) {
      const record = item as Record<string, unknown>
      return (record[this.keyValue] ?? record.value ?? mark) as SliderMarkItemValue
    }

    return item as SliderMarkItemValue
  }

  /**
   * Extracts raw list of marks from props.
   *
   * Извлекает сырой список меток из свойств.
   * @returns array of raw mark items / массив сырых элементов меток
   */
  protected getRawMarks(): unknown[] {
    if (isArray(this.props.marks)) {
      return this.props.marks
    }

    if (isObject(this.props.marks)) {
      return Object.values(this.props.marks)
    }

    return []
  }
}

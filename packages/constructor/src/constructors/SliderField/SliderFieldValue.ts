// ai-none

import { isArray, isNull, toNumber } from '@dxtmisha/functional'

import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import type { SliderValueType } from '../Slider'
import type { SliderFieldProps } from './props'

/**
 * Class for calculating minimum and maximum values of SliderField.
 * Resolves single or range values from FieldValueInclude with safe numeric fallbacks.
 *
 * Класс для вычисления минимального и максимального значений SliderField.
 * Определяет одиночные значения или диапазон из FieldValueInclude с безопасными числовыми значениями по умолчанию.
 */
export class SliderFieldValue {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input properties / входящие свойства
   * @param value getter returning field value include instance / функция, возвращающая экземпляр значения поля
   */
  constructor(
    protected readonly props: Readonly<SliderFieldProps>,
    protected readonly value: () => FieldValueInclude<SliderValueType>
  ) { }

  /**
   * Minimum numeric value.
   *
   * Минимальное числовое значение.
   * @returns min value / минимальное значение
   */
  get min(): number {
    const itemValue = this.value().item.value

    if (
      isArray(itemValue)
      && this.isValidNumberValue(itemValue[0])
    ) {
      return toNumber(itemValue[0])
    }

    return toNumber(this.props.min ?? 0)
  }

  /**
   * Maximum numeric value.
   *
   * Максимальное числовое значение.
   * @returns max value / максимальное значение
   */
  get max(): number {
    const itemValue = this.value().item.value

    if (isArray(itemValue)) {
      if (this.isValidNumberValue(itemValue[1])) {
        return toNumber(itemValue[1])
      }

      if (this.isValidNumberValue(itemValue[0])) {
        return toNumber(itemValue[0])
      }
    } else if (this.isValidNumberValue(itemValue)) {
      return toNumber(itemValue)
    }

    if (this.props.multiple) {
      return toNumber(this.props.max ?? 100)
    }

    return toNumber(this.props.min ?? 0)
  }

  /**
   * Sets slider field value.
   *
   * Устанавливает значение поля слайдера.
   * @param value new value / новое значение
   */
  set(value: SliderValueType): void {
    this.value().set(value)
  }

  /**
   * Checks whether a candidate value represents a non-empty, finite numeric input.
   *
   * Проверяет, представляет ли значение непустой конечный числовой ввод.
   * @param value candidate value / проверяемое значение
   * @returns true if value can be safely converted / true, если значение безопасно преобразуемо
   */
  protected isValidNumberValue(value: unknown): boolean {
    if (typeof value === 'number') {
      return Number.isFinite(value)
    }

    return !isNull(value) && String(value).trim() !== ''
  }
}

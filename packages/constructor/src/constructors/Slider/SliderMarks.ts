// ai-none

import type { SliderMarksData } from './SliderMarksData'

import { SliderFocusType, type SliderMarkItem } from './basicTypes'
import type { SliderPropsBasic } from './props'

/** Binary tail that a sum of decimals may carry past a magnet stop / Двоичный хвост, на который сумма дробей может выйти за позицию магнита */
const STOP_TOLERANCE = 1e-9

/**
 * Class for handling slider mark calculations, percentage conversions, and position snapping.
 *
 * Класс для обработки вычислений меток слайдера, конвертации процентов и привязки позиций.
 */
export class SliderMarks {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input properties / входящие свойства
   * @param data getter returning marks data manager / функция, возвращающая менеджер данных меток
   */
  constructor(
    protected readonly props: Readonly<SliderPropsBasic>,
    protected readonly data: () => SliderMarksData
  ) { }

  /**
   * Returns marks data manager instance.
   *
   * Возвращает экземпляр менеджера данных меток.
   * @returns marks data manager / менеджер данных меток
   */
  getData(): SliderMarksData {
    return this.data()
  }

  /**
   * Retrieves mark item object for a given mark or value.
   *
   * Получает объект элемента метки для заданного значения или метки.
   * @param targetValue search target / искомое значение
   * @param searchKey key type to match / тип ключа для поиска
   * @returns mark item / элемент метки
   */
  getItem(
    targetValue: number,
    searchKey: 'mark' | 'value' = 'mark'
  ): SliderMarkItem {
    const marks = this.data().get()

    if (marks) {
      const foundItem = marks.find(item => item[searchKey] === targetValue)

      if (foundItem) {
        return foundItem
      }
    }

    return {
      mark: targetValue,
      value: targetValue,
      label: String(targetValue)
    }
  }

  /**
   * Finds neighbor mark for step navigation.
   *
   * Находит соседнюю метку для шаговой навигации.
   * @param currentValue current thumb value / текущее значение ползунка
   * @param isIncrease true if increasing value / true, если значение увеличивается
   * @returns neighbor mark value / значение соседней метки
   */
  getMarkNeighbor(currentValue: number, isIncrease: boolean): number {
    return isIncrease
      ? this.getNext(currentValue)
      : this.getPrev(currentValue)
  }

  /**
   * Finds nearest stop for magnet snapping: a mark, min or max.
   *
   * Находит ближайшую позицию для притягивания (магнита): метку, min или max.
   * @param targetValue target numeric value / целевое числовое значение
   * @returns nearest stop value / ближайшее значение позиции
   */
  getNearest(targetValue: number): number {
    if (this.data().isMagnet()) {
      return this.getStops().reduce(
        (nearest, stop) => Math.abs(stop - targetValue) < Math.abs(nearest - targetValue)
          ? stop
          : nearest
      )
    }

    return targetValue
  }

  /**
   * Validates target value against min/max limits and minimum distance constraints.
   * With magnet marks a limited value lands on the nearest stop that respects them.
   *
   * Проверяет целевое значение на соответствие ограничениям min/max и минимального расстояния.
   * При привязке к меткам ограниченное значение встаёт на ближайшую позицию, которая их соблюдает.
   * @param targetValue desired value / желаемое значение
   * @param minCurrent current min thumb value / текущее значение минимального ползунка
   * @param maxCurrent current max thumb value / текущее значение максимального ползунка
   * @param focusType handle focus type / тип фокуса ползунка
   * @returns valid bounded value / валидное ограниченное значение
   */
  checkValue(
    targetValue: number,
    minCurrent: number,
    maxCurrent: number,
    focusType: SliderFocusType
  ): number {
    const data = this.data()
    const minimumDistance = data.minimumDistanceNumber
    let minLimit = data.minNumber
    let maxLimit = data.maxNumber

    if (this.props.multiple) {
      if (focusType === SliderFocusType.min) {
        maxLimit = Math.max(minLimit, data.toStep(maxCurrent - minimumDistance, Math.floor))
      } else {
        minLimit = Math.min(maxLimit, data.toStep(minCurrent + minimumDistance, Math.ceil))
      }
    }

    const value = data.toStep(targetValue)
    const boundedValue = Math.max(minLimit, Math.min(maxLimit, value))

    // A magnet thumb stopped by a limit moves back to the nearest allowed stop
    // Ползунок с магнитом, упёршийся в границу, возвращается на ближайшую разрешённую позицию
    if (
      data.isMagnet()
      && boundedValue !== value
    ) {
      const stops = this.getStops().filter(
        stop => stop >= minLimit - STOP_TOLERANCE && stop <= maxLimit + STOP_TOLERANCE
      )

      return (boundedValue < value ? stops.pop() : stops.shift()) ?? boundedValue
    }

    return boundedValue
  }

  /**
   * Converts percentage back into a mark/value using step or magnet snapping.
   *
   * Переводит процент обратно в значение с учётом шага или притягивания к метке.
   * @param percent percentage value / значение в процентах
   * @returns calculated value or mark / вычисленное значение или метка
   */
  toMark(percent: number): number {
    return this.getNearest(this.data().toValue(percent))
  }

  /**
   * Returns next mark or value by step for increasing value.
   *
   * Возвращает следующее значение метки или шага для увеличения значения.
   * @param currentValue current thumb value / текущее значение ползунка
   * @returns next value / следующее значение
   */
  protected getNext(currentValue: number): number {
    const data = this.data()

    if (data.isMagnet()) {
      return this.getStops().find(stop => stop > currentValue) ?? currentValue
    }

    return data.roundValue(currentValue + data.stepNumber)
  }

  /**
   * Returns previous mark or value by step for decreasing value.
   *
   * Возвращает предыдущее значение метки или шага для уменьшения значения.
   * @param currentValue current thumb value / текущее значение ползунка
   * @returns previous value / предыдущее значение
   */
  protected getPrev(currentValue: number): number {
    const data = this.data()

    if (data.isMagnet()) {
      return this.getStops().filter(stop => stop < currentValue).pop() ?? currentValue
    }

    return data.roundValue(currentValue - data.stepNumber)
  }

  /**
   * Returns magnet stops in ascending order: min, the marks between the bounds, max.
   *
   * Возвращает позиции притягивания по возрастанию: min, метки между границами, max.
   * @returns stop values / значения позиций
   */
  protected getStops(): number[] {
    const data = this.data()
    const min = data.minNumber
    const max = data.maxNumber
    const marks = data.get()
      ?.map(item => item.mark)
      .filter(mark => mark > min && mark < max) ?? []

    return [min, ...marks, max]
  }
}

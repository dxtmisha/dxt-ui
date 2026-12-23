import { roundDecimal, toNumberOrUndefined, toNumberPositive } from '@dxtmisha/functional'

import type { FieldTypeInclude } from './FieldTypeInclude'
import type { FieldValueInclude } from './FieldValueInclude'

import type { FieldAllProps, FieldArrowProps } from '../../types/fieldTypes'

/**
 * Class for working with input arrow controls (stepper and carousel).
 * Resolves the effective arrow mode (`auto`, `stepper`, `carousel`, `none`), tracks `min`/`max`
 * disabled states, and increments or decrements numeric field values by the configured step.
 *
 * Класс для работы со стрелками управления вводом (stepper и carousel).
 * Вычисляет фактический режим стрелок (`auto`, `stepper`, `carousel`, `none`), отслеживает
 * граничные состояния `min`/`max` и увеличивает или уменьшает числовое значение поля с заданным шагом.
 */
export class FieldArrowInclude {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param value function returning object for working with values / функция, возвращающая объект для работы со значениями
   * @param type function returning object for working with input type / функция, возвращающая объект для работы с типом ввода
   */
  constructor(
    protected readonly props: Readonly<FieldAllProps>,
    protected readonly value: () => FieldValueInclude,
    protected readonly type?: () => FieldTypeInclude | undefined
  ) {
  }

  /**
   * Indicates if arrows are enabled.
   *
   * Указывает, включены ли стрелки.
   * @returns true if arrows are enabled / true, если стрелки включены
   */
  get is(): boolean {
    const arrow = this.get()
    return arrow === 'carousel' || arrow === 'stepper'
  }

  /**
   * Indicates if the previous button is disabled.
   *
   * Указывает, отключена ли кнопка предыдущего.
   * @returns true if previous is disabled / true, если кнопка предыдущего отключена
   */
  get disabledPrevious(): boolean {
    return !this.isPrevious(this.value().number)
  }

  /**
   * Indicates if the next button is disabled.
   *
   * Указывает, отключена ли кнопка следующего.
   * @returns true if next is disabled / true, если кнопка следующего отключена
   */
  get disabledNext(): boolean {
    return !this.isNext(this.value().number)
  }

  /**
   * Checks if the arrow type is carousel.
   *
   * Проверяет, является ли тип стрелок carousel.
   * @returns true if carousel type / true, если тип carousel
   */
  isCarousel(): boolean {
    return this.get() === 'carousel'
  }

  /**
   * Checks if the arrow type is stepper.
   *
   * Проверяет, является ли тип стрелок stepper.
   * @returns true if stepper type / true, если тип stepper
   */
  isStepper(): boolean {
    return this.get() === 'stepper'
  }

  /**
   * Checks if it is possible to decrease the value.
   *
   * Проверяет, можно ли уменьшить значение.
   * @param value values for checking / значения для проверки
   * @returns true if decrease is possible / true, если уменьшение возможно
   */
  isPrevious(value: number): boolean {
    const min = this.min
    return min === undefined || value > min
  }

  /**
   * Checks if it is possible to increase the value.
   *
   * Проверяет, можно ли увеличить значение.
   * @param value values for checking / значения для проверки
   * @returns true if increase is possible / true, если увеличение возможно
   */
  isNext(value: number): boolean {
    const max = this.max
    return max === undefined || value < max
  }

  /**
   * Returns arrow type.
   *
   * Возвращает тип стрелок.
   * @returns arrow type / тип стрелок
   */
  get(): FieldArrowProps['arrow'] | undefined {
    switch (this.props.arrow) {
      case 'auto': {
        const type = this.type?.()?.item

        if (
          type === 'number'
          || type === 'number-format'
        ) {
          return 'stepper'
        }

        break
      }
    }

    return this.props.arrow
  }

  /**
   * Returns arrow alignment.
   *
   * Возвращает выравнивание стрелок.
   * @returns alignment string or undefined / строка выравнивания или undefined
   */
  align(): FieldArrowProps['arrowAlign'] {
    return this.props.arrowAlign
  }

  /**
   * Decreases the value.
   *
   * Уменьшает значение.
   * @returns current instance / текущий экземпляр
   */
  previous(): this {
    return this.stepBy(-1)
  }

  /**
   * Increases the value.
   *
   * Увеличивает значение.
   * @returns current instance / текущий экземпляр
   */
  next(): this {
    return this.stepBy(1)
  }

  /**
   * Decreases to the minimum value.
   *
   * Уменьшает до минимального значения.
   * @returns current instance / текущий экземпляр
   */
  toMin(): this {
    return this.setLimit(this.min, this.disabledPrevious)
  }

  /**
   * Increases to the maximum value.
   *
   * Увеличивает до максимального значения.
   * @returns current instance / текущий экземпляр
   */
  toMax(): this {
    return this.setLimit(this.max, this.disabledNext)
  }

  /** Change step / Шаг изменения */
  protected get step(): number {
    return toNumberPositive(this.props.arrowStep)
      || toNumberPositive(this.props.step, 1)
  }

  /** Minimum value / Минимальное значение */
  protected get min(): number | undefined {
    return toNumberOrUndefined(this.props.min)
  }

  /** Maximum value / Максимальное значение */
  protected get max(): number | undefined {
    return toNumberOrUndefined(this.props.max)
  }

  /**
   * Sets the value to the specified bound if the boundary action is not disabled.
   *
   * Устанавливает значение в указанную границу, если граничное действие не отключено.
   * @param limit boundary value / граничное значение
   * @param disabled whether the boundary transition is disabled / отключён ли переход к границе
   * @returns current instance / текущий экземпляр
   */
  protected setLimit(
    limit: number | undefined,
    disabled: boolean
  ): this {
    if (
      !disabled
      && limit !== undefined
    ) {
      this.value().set(limit.toString())
      this.value().setFull(true)
    }

    return this
  }

  /**
   * Adjusts the current numeric value by one step in the given direction, clamping to min/max bounds.
   *
   * Изменяет текущее числовое значение на один шаг в указанном направлении с ограничением по min/max.
   * @param direction step direction (-1 for previous, 1 for next) / направление шага (-1 для уменьшения, 1 для увеличения)
   * @returns current instance / текущий экземпляр
   */
  protected stepBy(direction: -1 | 1): this {
    const current = this.value().number
    const step = this.step
    const value = roundDecimal(current + step * direction, current, step)

    if (direction < 0 ? this.isPrevious(value) : this.isNext(value)) {
      // A value outside of the range (an empty field with a positive minimum) returns to the range
      const limited = Math.min(Math.max(value, this.min ?? value), this.max ?? value)

      this.value().set(limited.toString())
      this.value().setFull(true)
    } else if (direction < 0) {
      this.toMin()
    } else {
      this.toMax()
    }

    return this
  }
}

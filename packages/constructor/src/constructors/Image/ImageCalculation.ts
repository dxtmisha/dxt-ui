// ai-none

import { ref } from 'vue'

import { type ImageSize } from './basicTypes'

/**
 * Initial maximum offset threshold (8K resolution boundary) for calculating minimum dimensions in a group.
 *
 * Начальное максимальное пороговое значение (граница 8K разрешения) для расчета минимальных размеров в группе.
 */
export const MAX_IMAGE_OFFSET = 7680

/**
 * A class for storing data for adaptive computation of image scaling for a specific group.
 * It manages physical sizes and multipliers to ensure consistent scaling across related images.
 *
 * Класс для хранения данных для адаптивного вычисления масштабирования изображения для конкретной группы.
 * Управляет физическими размерами и множителями для обеспечения согласованного масштабирования связанных изображений.
 */
export class ImageCalculation {
  /** Maximum physical dimensions in the group / Максимальные физические размеры в группе */
  protected size: ImageSize = {
    width: 0,
    height: 0
  }

  /** Minimum actual sizes (offset) in the group / Минимальные фактические размеры (offset) в группе */
  protected offset: ImageSize = {
    width: MAX_IMAGE_OFFSET,
    height: MAX_IMAGE_OFFSET
  }

  /**
   * Constructor for initializing image calculation values for a group.
   *
   * Конструктор для инициализации значений вычисления изображения для группы.
   * @param name group name / название группы
   */
  constructor(
    protected readonly name: string
  ) {
  }

  /** Reactive maximum scaling multiplier / Реактивный максимальный множитель масштабирования */
  protected readonly factorMaxState = ref<number>(1)

  /**
   * Returns the reactive maximum scaling multiplier for the group.
   *
   * Возвращает реактивный максимальный множитель масштабирования группы.
   * @returns maximum scaling multiplier / максимальный множитель масштабирования
   */
  get factorMax(): number {
    return this.factorMaxState.value
  }

  /**
   * Returns the maximum physical width.
   *
   * Возвращает максимальную физическую ширину.
   * @returns maximum physical width / максимальная физическая ширина
   */
  get width(): number {
    return this.size.width
  }

  /**
   * Returns the maximum physical height.
   *
   * Возвращает максимальную физическую высоту.
   * @returns maximum physical height / максимальная физическая высота
   */
  get height(): number {
    return this.size.height
  }

  /**
   * Returns the actual width.
   *
   * Возвращает фактическую ширину.
   * @returns actual offset width / фактическая ширина
   */
  get offsetWidth(): number {
    return this.offset.width
  }

  /**
   * Returns the actual height.
   *
   * Возвращает фактическую высоту.
   * @returns actual offset height / фактическая высота
   */
  get offsetHeight(): number {
    return this.offset.height
  }

  /**
   * Updates the maximum scaling multiplier and invalidates dependent backgrounds.
   *
   * Обновляет максимальный множитель масштабирования и сбрасывает зависимые вычисления фона.
   * @param value scaling multiplier / множитель масштабирования
   */
  set factorMax(value: number) {
    this.factorMaxState.value = value
  }

  /**
   * Checks whether the element belongs to the current group.
   *
   * Проверяет, принадлежит ли элемент к текущей группе.
   * @param name name of the checked group / название проверяемой группы
   * @returns true if group name matches / true, если название группы совпадает
   */
  is(name: string): boolean {
    return this.name === name
  }

  /**
   * Checks whether this calculation still belongs to a registered group.
   *
   * Проверяет, осталась ли группа расчёта среди зарегистрированных.
   * @param groups registered group names / имена зарегистрированных групп
   * @returns whether the group is registered / зарегистрирована ли группа
   */
  isIn(groups: ReadonlySet<string>): boolean {
    return groups.has(this.name)
  }

  /**
   * Checks if the group has elements with sizes. It is used to check if there is data for work.
   *
   * Проверяет, есть ли у группы элементы с размерами. Используется для проверки, есть ли данные для работы.
   * @returns true if sizes are present / true, если размеры присутствуют
   */
  isSize(): boolean {
    return Boolean(this.size.width || this.size.height)
  }

  /**
   * Restoring the value to its original state.
   *
   * Восстановление значения в изначальное состояние.
   * @returns instance of this class / экземпляр этого класса
   */
  reset(): this {
    this.factorMax = 1

    this.size = {
      width: 0,
      height: 0
    }

    this.offset = {
      width: MAX_IMAGE_OFFSET,
      height: MAX_IMAGE_OFFSET
    }

    return this
  }

  /**
   * Updates the multiplier value if the passed value is less than the current one.
   *
   * Обновляет значение множителя, если переданное значение меньше текущего.
   * @param value value for verification / значение для проверки
   * @returns instance of this class / экземпляр этого класса
   */
  makeFactorMax(value: number): this {
    if (value < this.factorMax) {
      this.factorMax = value
    }

    return this
  }

  /**
   * Updates offset.width if the passed width is less than the current one.
   *
   * Обновляет offset.width, если переданная ширина меньше текущей.
   * @param width value of the selected width / значение выбранной ширины
   * @returns instance of this class / экземпляр этого класса
   */
  makeOffsetWidth(width: number): this {
    if (width < this.offset.width) {
      this.offset.width = width
    }

    return this
  }

  /**
   * Updates offset.height if the passed height is less than the current one.
   *
   * Обновляет offset.height, если переданная высота меньше текущей.
   * @param height value of the selected height / значение выбранной высоты
   * @returns instance of this class / экземпляр этого класса
   */
  makeOffsetHeight(height: number): this {
    if (height < this.offset.height) {
      this.offset.height = height
    }

    return this
  }

  /**
   * Updates size.width if the passed width is greater than the current one.
   *
   * Обновляет size.width, если переданная ширина больше текущей.
   * @param width value of the selected width / значение выбранной ширины
   * @returns instance of this class / экземпляр этого класса
   */
  makeWidth(width: number): this {
    if (width > this.size.width) {
      this.size.width = width
    }

    return this
  }

  /**
   * Updates size.height if the passed height is greater than the current one.
   *
   * Обновляет size.height, если переданная высота больше текущей.
   * @param height value of the selected height / значение выбранной высоты
   * @returns instance of this class / экземпляр этого класса
   */
  makeHeight(height: number): this {
    if (height > this.size.height) {
      this.size.height = height
    }

    return this
  }
}

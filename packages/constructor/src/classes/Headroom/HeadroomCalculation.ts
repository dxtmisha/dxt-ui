import { computed, ref } from 'vue'
import type { HeadroomElement } from './HeadroomElement'
import type { HeadroomEventItem, HeadroomPropsInclude } from '../../types/headroomTypes'

/** Extra offset buffer in pixels when hiding element in disappears mode / Дополнительный буфер смещения в пикселях при скрытии элемента в режиме disappears */
const DISAPPEARS_OFFSET_BUFFER = 64

/**
 * Class for reactive Headroom scroll calculations, sticky state, transformation ratios,
 * and disappears offset computation.
 *
 * Класс для реактивных вычислений прокрутки Headroom, состояния прилипания, коэффициентов трансформации
 * и расчета смещения в режиме disappears.
 */
export class HeadroomCalculation {
  /**
   * Constructor for HeadroomCalculation.
   *
   * Конструктор для HeadroomCalculation.
   * @param props input headroom properties / входные свойства headroom
   * @param element headroom element helper / помощник работы с элементами headroom
   */
  constructor(
    protected readonly props: Readonly<HeadroomPropsInclude>,
    protected readonly element: HeadroomElement
  ) {
  }

  /** Current scroll position in pixels / Текущая позиция прокрутки в пикселях */
  readonly value = ref<number>(0)

  /** Disappears top offset in pixels / Верхнее смещение скрытия в пикселях */
  readonly disappearsValue = ref<number>(0)

  /** Reactive state indicating whether scroll position is greater than zero / Реактивное состояние, указывающее, превышает ли прокрутка ноль */
  readonly isSticky = computed<boolean>(() => this.value.value > 0)

  /** Transformation offset in pixels capped between 0 and transform threshold / Смещение трансформации в пикселях, ограниченное диапазоном от 0 до порога */
  readonly transformValue = computed<number>(() => (
    this.isSticky.value
      ? Math.min(this.value.value, this.transformThreshold)
      : 0
  ))

  /** Transformation percentage ratio from 0 to 1 / Процентное соотношение трансформации от 0 до 1 */
  readonly transformPercent = computed<number>(() => (
    this.transformThreshold > 0
      ? this.transformValue.value / this.transformThreshold
      : 0
  ))

  /** Saved previous scroll position in pixels / Сохраненное предыдущее значение прокрутки в пикселях */
  protected readonly valuePrevious = ref<number>(0)

  /** Difference between previous and current scroll positions in pixels / Разница между предыдущей и текущей позицией прокрутки в пикселях */
  protected readonly valueDifference = computed<number>(() => (
    this.valuePrevious.value - this.value.value
  ))

  /**
   * Returns current headroom event data.
   *
   * Возвращает текущие данные события headroom.
   * @returns object with headroom event metrics / объект с данными события headroom
   */
  get eventItem(): HeadroomEventItem {
    return {
      value: this.value.value,
      disappearsValue: this.disappearsValue.value,
      isSticky: this.isSticky.value,
      transformThreshold: this.transformThreshold,
      transformValue: this.transformValue.value,
      transformPercent: this.transformPercent.value,
      valueDifference: this.valueDifference.value
    }
  }

  /**
   * Returns normalized non-negative transform threshold value in pixels.
   *
   * Возвращает нормализованное неотрицательное пороговое значение трансформации в пикселях.
   * @returns transform threshold in pixels / значение порога трансформации в пикселях
   */
  get transformThreshold(): number {
    const threshold = this.props.transformThreshold ?? 0

    return Number.isFinite(threshold) && threshold > 0 ? threshold : 0
  }

  /**
   * Recalculates scroll position and disappears offset values.
   *
   * Пересчитывает позицию прокрутки и значения смещения disappears.
   * @returns this instance / текущий экземпляр
   */
  update(): this {
    return this.updateValue()
      .updateDisappears()
  }

  /**
   * Updates disappears top offset value based on current scroll and element geometry.
   *
   * Обновляет значение верхнего смещения disappears на основе текущей прокрутки и геометрии элемента.
   * @returns this instance / текущий экземпляр
   */
  updateDisappears(): this {
    if (
      this.element.get()
      && this.props.disappears
    ) {
      this.disappearsValue.value = this.getDisappearsOffset()
    } else {
      this.disappearsValue.value = 0
    }

    return this
  }

  /**
   * Updates previous and current scroll position values.
   *
   * Обновляет значения предыдущей и текущей позиции прокрутки.
   * @returns this instance / текущий экземпляр
   */
  updateValue(): this {
    this.valuePrevious.value = this.value.value
    this.value.value = this.element.getScroll()

    return this
  }

  /**
   * Resets all reactive scroll and offset values to zero.
   *
   * Сбрасывает все реактивные значения прокрутки и смещения к нулю.
   * @returns this instance / текущий экземпляр
   */
  reset(): this {
    this.value.value = 0
    this.valuePrevious.value = 0
    this.disappearsValue.value = 0

    return this
  }

  /**
   * Calculates top offset for disappears scroll mode.
   *
   * Вычисляет верхнее смещение для режима прокрутки disappears.
   * @returns calculated move offset in pixels / вычисленное значение смещения в пикселях
   */
  protected getDisappearsOffset(): number {
    const mainElement = this.element.get()
    const transformThreshold = this.transformThreshold

    if (
      !mainElement
      || !this.isSticky.value
      || (transformThreshold > 0 && transformThreshold !== this.transformValue.value)
    ) {
      return 0
    }

    const { height, top } = this.element.getPosition()
    const elementHeightOffset = (height + DISAPPEARS_OFFSET_BUFFER) * -1
    const moveOffset = top + this.valueDifference.value

    if (moveOffset >= 0) {
      return 0
    }

    return Math.max(moveOffset, this.value.value * -1, elementHeightOffset)
  }
}

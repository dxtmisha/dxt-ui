import { ref, type Ref } from 'vue'
import {
  type ConstrEmit,
  roundDecimal,
  setRefChanged,
  toNumber
} from '@dxtmisha/functional'

import type { GalleryProps } from './props'
import type { GalleryEmits } from './types'

/** Precision reference of the stored scale / Опорная точность сохраняемого масштаба */
const SCALE_PRECISION = 0.001

/**
 * Scale of the selected image of the gallery, shared by the toolbar, keyboard, and gestures.
 *
 * Масштаб выбранного изображения галереи, общий для панели, клавиатуры и жестов.
 */
export class GalleryZoom {
  /** Scale of the selected image, where 1 fits the viewport / Масштаб выбранного изображения, где 1 — вписано в область */
  readonly item: Ref<number> = ref<number>(1)

  /**
   * Constructor for GalleryZoom.
   *
   * Конструктор для GalleryZoom.
   * @param props component properties / свойства компонента
   * @param isFile checks whether the selected item is a file / проверяет, является ли выбранный элемент файлом
   * @param emits component event emitter / функция отправки событий компонента
   */
  constructor(
    protected readonly props: Readonly<GalleryProps>,
    protected readonly isFile: () => boolean,
    protected readonly emits?: ConstrEmit<GalleryEmits>
  ) {}

  /**
   * Checks whether the maximum scale is reached.
   *
   * Проверяет, достигнут ли максимальный масштаб.
   * @returns true if the maximum is reached / true, если достигнут максимум
   */
  isMax(): boolean {
    return this.item.value >= this.getMax()
  }

  /**
   * Checks whether the image is zoomed.
   *
   * Проверяет, увеличено ли изображение.
   * @returns true if zoomed / true, если увеличено
   */
  isZoomed(): boolean {
    return this.item.value > 1
  }

  /**
   * Returns the current scale.
   *
   * Возвращает текущий масштаб.
   * @returns current scale / текущий масштаб
   */
  get(): number {
    return this.item.value
  }

  /**
   * Returns the maximum scale. `imageZoomAttrs.maxZoom` wins over `maxZoom`, as it does for the image itself.
   * A file is not scaled, and nothing is scaled when zooming is turned off.
   *
   * Возвращает максимальный масштаб. `imageZoomAttrs.maxZoom` важнее `maxZoom`, как и для самого изображения.
   * Файл не масштабируется, а при отключённом масштабировании не масштабируется ничего.
   * @returns maximum scale / максимальный масштаб
   */
  getMax(): number {
    if (this.isFile() || this.props.showZoomControls === false) {
      return 1
    }

    return Math.max(1, toNumber(this.props.imageZoomAttrs?.maxZoom ?? this.props.maxZoom ?? 4))
  }

  /**
   * Sets the scale within the limits.
   *
   * Устанавливает масштаб в пределах ограничений.
   * @param zoom target scale / целевой масштаб
   */
  readonly set = (zoom: number): void => {
    const value = Math.min(this.getMax(), Math.max(1, toNumber(zoom)))

    if (setRefChanged(this.item, roundDecimal(value, SCALE_PRECISION))) {
      this.emits?.('zoom', this.item.value)
    }
  }

  /**
   * Increases the scale by one step.
   *
   * Увеличивает масштаб на один шаг.
   */
  readonly zoomIn = (): void => {
    this.set(this.item.value + this.getStep())
  }

  /**
   * Decreases the scale by one step.
   *
   * Уменьшает масштаб на один шаг.
   */
  readonly zoomOut = (): void => {
    this.set(this.item.value - this.getStep())
  }

  /**
   * Restores the initial scale.
   *
   * Восстанавливает начальный масштаб.
   */
  readonly reset = (): void => {
    this.set(1)
  }

  /**
   * Returns the scale change of one step.
   *
   * Возвращает изменение масштаба за один шаг.
   * @returns zoom step / шаг масштаба
   */
  protected getStep(): number {
    const step = toNumber(this.props.imageZoomAttrs?.zoomStep ?? this.props.zoomStep ?? 0.5)
    return step > 0 ? step : 0.5
  }
}

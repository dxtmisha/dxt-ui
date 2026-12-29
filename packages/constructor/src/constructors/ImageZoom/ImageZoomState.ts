import { ref, type Ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  isString,
  roundDecimal,
  setRefChanged,
  toNumber
} from '@dxtmisha/functional'

import type { ModelInclude } from '../../classes/ModelInclude'

import type { ImageZoomDetail, ImageZoomPoint } from './basicTypes'
import type { ImageZoomProps } from './props'
import type { ImageZoomEmits } from './types'

/** Scale difference treated as equal to the minimum / Разница масштаба, считающаяся равной минимуму */
const SCALE_TOLERANCE = 0.001

/** Precision reference of the stored scale / Опорная точность сохраняемого масштаба */
const SCALE_PRECISION = 0.001

/**
 * Manages the scale and offset of the zoomable image: limits, focal point zooming,
 * panning bounds, and synchronization with external props.
 *
 * Управляет масштабом и смещением увеличиваемого изображения: ограничениями,
 * масштабированием относительно точки, границами перемещения и синхронизацией с внешними свойствами.
 */
export class ImageZoomState extends DesignLifecycleAbstract {
  /** Current scale, where 1 fits the viewport / Текущий масштаб, где 1 — изображение вписано в область */
  readonly scale: Ref<number> = ref<number>(1)

  /** Offset of the content from the viewport center / Смещение содержимого от центра области */
  readonly offset: Ref<ImageZoomPoint> = ref<ImageZoomPoint>({ x: 0, y: 0 })

  /**
   * Constructor for ImageZoomState.
   *
   * Конструктор для ImageZoomState.
   * @param props component properties / свойства компонента
   * @param viewport ref to the visible area element / ссылка на элемент видимой области
   * @param model lazy getter of the v-model synchronization / ленивый геттер синхронизации v-model
   * @param emits component event emitter / функция отправки событий компонента
   */
  constructor(
    protected readonly props: Readonly<ImageZoomProps>,
    protected readonly viewport: Ref<HTMLDivElement | undefined>,
    protected readonly model: () => ModelInclude<number>,
    protected readonly emits?: ConstrEmit<ImageZoomEmits>
  ) {
    super()

    this.scale.value = this.toScale(this.props.modelZoom ?? this.props.zoom ?? this.getMin())
  }

  /**
   * Checks whether the scale reached the maximum.
   *
   * Проверяет, достигнут ли максимальный масштаб.
   * @returns true if the maximum is reached / true, если достигнут максимум
   */
  isMax(): boolean {
    return this.getMax() - this.scale.value <= SCALE_TOLERANCE
  }

  /**
   * Checks whether the content is larger than the viewport and can be moved.
   * With a minimum above 1 it is true at the minimum too.
   *
   * Проверяет, больше ли содержимое видимой области и можно ли его перемещать.
   * При минимуме больше 1 это верно и на самом минимуме.
   * @returns true if the content can be moved / true, если содержимое можно перемещать
   */
  isPannable(): boolean {
    return this.scale.value - 1 > SCALE_TOLERANCE
  }

  /**
   * Checks whether the image is scaled above the minimum.
   *
   * Проверяет, увеличено ли изображение больше минимума.
   * @returns true if zoomed / true, если увеличено
   */
  isZoomed(): boolean {
    return this.scale.value - this.getMin() > SCALE_TOLERANCE
  }

  /**
   * Returns the current scale.
   *
   * Возвращает текущий масштаб.
   * @returns current scale / текущий масштаб
   */
  get(): number {
    return this.scale.value
  }

  /**
   * Returns the minimum scale.
   *
   * Возвращает минимальный масштаб.
   * @returns minimum scale / минимальный масштаб
   */
  getMin(): number {
    const minimum = toNumber(this.props.minZoom ?? 1)
    return minimum > 0 ? minimum : 1
  }

  /**
   * Returns the maximum scale, never below the minimum.
   *
   * Возвращает максимальный масштаб, не меньше минимального.
   * @returns maximum scale / максимальный масштаб
   */
  getMax(): number {
    return Math.max(this.getMin(), toNumber(this.props.maxZoom ?? 4))
  }

  /**
   * Returns the current state for slots and events.
   *
   * Возвращает текущее состояние для слотов и событий.
   * @returns zoom detail / данные масштаба
   */
  getDetail(): ImageZoomDetail {
    return {
      zoom: this.scale.value,
      minZoom: this.getMin(),
      maxZoom: this.getMax(),
      zoomed: this.isZoomed()
    }
  }

  /**
   * Changes the scale keeping the given point of the viewport in place.
   *
   * Изменяет масштаб, сохраняя указанную точку области на месте.
   * @param scale target scale / целевой масштаб
   * @param point point relative to the viewport center / точка относительно центра области
   */
  readonly set = (
    scale: number,
    point: ImageZoomPoint = { x: 0, y: 0 }
  ): void => {
    if (this.apply(scale, point)) {
      this.emits?.('zoom', this.getDetail())
      this.model().emit(this.scale.value)
    }
  }

  /**
   * Increases the scale by one step.
   *
   * Увеличивает масштаб на один шаг.
   */
  readonly zoomIn = (): void => {
    this.set(this.scale.value + this.getStep())
  }

  /**
   * Decreases the scale by one step.
   *
   * Уменьшает масштаб на один шаг.
   */
  readonly zoomOut = (): void => {
    this.set(this.scale.value - this.getStep())
  }

  /**
   * Restores the minimum scale and centers the image.
   *
   * Восстанавливает минимальный масштаб и центрирует изображение.
   */
  readonly reset = (): void => {
    this.set(this.getMin())
    this.offset.value = { x: 0, y: 0 }
  }

  /**
   * Switches between the minimum scale and the double-click scale.
   *
   * Переключает между минимальным масштабом и масштабом двойного клика.
   * @param point point relative to the viewport center / точка относительно центра области
   */
  readonly toggle = (point?: ImageZoomPoint): void => {
    if (this.isZoomed()) {
      this.reset()
      return
    }

    this.set(toNumber(this.props.doubleClickZoom ?? 2), point)
  }

  /**
   * Moves the zoomed image within its bounds.
   *
   * Перемещает увеличенное изображение в пределах его границ.
   * @param delta offset change in pixels / изменение смещения в пикселях
   */
  readonly pan = (delta: ImageZoomPoint): void => {
    const { x, y } = this.offset.value

    this.setOffset({
      x: x + delta.x,
      y: y + delta.y
    })
  }

  /**
   * Recalculates the offset after the size of the viewport changes.
   *
   * Пересчитывает смещение после изменения размеров области.
   */
  readonly update = (): void => {
    this.setOffset(this.offset.value)
  }

  /**
   * Watches external scale, limit, and image changes after mount.
   *
   * Отслеживает внешние изменения масштаба, ограничений и изображения после монтирования.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.modelZoom ?? this.props.zoom,
        (scale) => {
          if (scale !== undefined) {
            this.apply(scale)
          }
        }
      ),
      watch(
        () => [this.getMin(), this.getMax()],
        () => {
          this.set(this.scale.value)
        }
      ),
      watch(
        () => this.getSource(),
        () => {
          this.reset()
        }
      )
    )
  }

  /**
   * Returns the image source. The `image` object may be recreated on every render of the parent,
   * so only a change of the source itself resets the zoom.
   *
   * Возвращает источник изображения. Объект `image` может пересоздаваться при каждом рендере родителя,
   * поэтому масштаб сбрасывается только при смене самого источника.
   * @returns image source / источник изображения
   */
  protected getSource(): unknown {
    const image = this.props.image
    return isString(image) ? image : image?.value
  }

  /**
   * Returns the scale change of one step.
   *
   * Возвращает изменение масштаба за один шаг.
   * @returns zoom step / шаг масштаба
   */
  protected getStep(): number {
    const step = toNumber(this.props.zoomStep ?? 0.5)
    return step > 0 ? step : 0.5
  }

  /**
   * Returns the largest allowed offset for the current scale.
   * An image is measured by its contain-fitted size, other content by the viewport size.
   *
   * Возвращает наибольшее допустимое смещение для текущего масштаба.
   * Изображение измеряется по вписанному размеру, прочее содержимое — по размеру области.
   * @returns maximum offset / максимальное смещение
   */
  protected getBounds(): ImageZoomPoint {
    const viewport = this.viewport.value
    const scale = this.scale.value

    if (!viewport) {
      return { x: 0, y: 0 }
    }

    const width = viewport.clientWidth
    const height = viewport.clientHeight
    const image = viewport.querySelector('img')
    let contentWidth = width
    let contentHeight = height

    if (image?.naturalWidth && image.naturalHeight) {
      const ratio = Math.min(width / image.naturalWidth, height / image.naturalHeight)

      contentWidth = image.naturalWidth * ratio
      contentHeight = image.naturalHeight * ratio
    }

    return {
      x: Math.max(0, (contentWidth * scale - width) / 2),
      y: Math.max(0, (contentHeight * scale - height) / 2)
    }
  }

  /**
   * Stores the offset limited by the current bounds.
   *
   * Сохраняет смещение, ограниченное текущими границами.
   * @param offset requested offset / запрошенное смещение
   */
  protected setOffset(offset: ImageZoomPoint): void {
    const bounds = this.getBounds()
    const x = this.toBetween(offset.x, bounds.x)
    const y = this.toBetween(offset.y, bounds.y)

    if (x !== this.offset.value.x || y !== this.offset.value.y) {
      this.offset.value = { x, y }
    }
  }

  /**
   * Applies a scale around a point without emitting events.
   *
   * Применяет масштаб относительно точки без отправки событий.
   * @param scale target scale / целевой масштаб
   * @param point point relative to the viewport center / точка относительно центра области
   * @returns true if the scale changed / true, если масштаб изменился
   */
  protected apply(
    scale: number,
    point: ImageZoomPoint = { x: 0, y: 0 }
  ): boolean {
    const previous = this.scale.value
    const next = this.toScale(scale)

    if (!setRefChanged(this.scale, next)) {
      return false
    }

    const { x, y } = this.offset.value
    const ratio = next / previous

    this.setOffset({
      x: point.x - (point.x - x) * ratio,
      y: point.y - (point.y - y) * ratio
    })

    return true
  }

  /**
   * Limits an offset to the symmetric range around zero.
   *
   * Ограничивает смещение симметричным диапазоном вокруг нуля.
   * @param value offset value / значение смещения
   * @param limit largest allowed distance from zero / наибольшее допустимое расстояние от нуля
   * @returns limited offset / ограниченное смещение
   */
  protected toBetween(value: number, limit: number): number {
    return Math.min(limit, Math.max(-limit, value)) || 0
  }

  /**
   * Converts a value to a scale within the limits.
   *
   * Преобразует значение в масштаб в пределах ограничений.
   * @param scale raw scale / исходный масштаб
   * @returns limited scale / ограниченный масштаб
   */
  protected toScale(scale: number): number {
    const value = Math.min(this.getMax(), Math.max(this.getMin(), toNumber(scale)))
    return roundDecimal(value, SCALE_PRECISION)
  }
}

import type { ConstrBind } from '@dxtmisha/functional'
import type { ImageZoomPropsBasic } from './props'

/** Point or offset in CSS pixels / Точка или смещение в CSS-пикселях */
export type ImageZoomPoint = {
  /** Horizontal coordinate / Горизонтальная координата */
  x: number
  /** Vertical coordinate / Вертикальная координата */
  y: number
}

/** Current zoom state passed to slots and events / Текущее состояние масштаба для слотов и событий */
export type ImageZoomDetail = {
  /** Current scale, where 1 fits the viewport / Текущий масштаб, где 1 — изображение вписано в область */
  zoom: number
  /** Minimum scale / Минимальный масштаб */
  minZoom: number
  /** Maximum scale / Максимальный масштаб */
  maxZoom: number
  /** Whether the image is scaled above the minimum / Увеличено ли изображение больше минимума */
  zoomed: boolean
}

/** Data passed to the ImageZoom slots / Данные, передаваемые в слоты ImageZoom */
export type ImageZoomSlotData = ImageZoomDetail & {
  /** Increases the scale by one step / Увеличивает масштаб на один шаг */
  zoomIn(): void
  /** Decreases the scale by one step / Уменьшает масштаб на один шаг */
  zoomOut(): void
  /** Restores the initial scale and position / Восстанавливает начальный масштаб и положение */
  reset(): void
}

/** Requirement for embedding the ImageZoom component / Требования для встраивания компонента ImageZoom */
export type ImageZoomComponentInclude = {
  /** ImageZoom component configuration / Конфигурация компонента ImageZoom */
  imageZoom?: object
}

/**
 * Properties for embedding the ImageZoom component inside another component.
 *
 * Свойства для встраивания компонента ImageZoom внутри другого компонента.
 */
export type ImageZoomPropsInclude<
  ImageZoom extends ImageZoomPropsBasic = ImageZoomPropsBasic
> = {
  /** Additional attributes passed to ImageZoom / Дополнительные атрибуты для ImageZoom */
  imageZoomAttrs?: ConstrBind<ImageZoom>
}

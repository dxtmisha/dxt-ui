import type { MapCoordinates } from '@dxtmisha/maps'

import type { MapOverlayType } from '../../types/mapTypes'

/** MapOverlay design token properties / Свойства дизайн-токенов MapOverlay */
type MapOverlayPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the MapOverlay component.
 *
 * Базовые свойства компонента MapOverlay.
 */
export type MapOverlayPropsBasic = {
  /** Stable identifier of the overlay / Постоянный идентификатор слоя */
  id?: string
  /** Overlay geometry type ('polyline', 'polygon', or 'circle') / Тип геометрического слоя */
  type?: MapOverlayType
  /** Ordered vertex coordinates for polyline or polygon / Упорядоченные координаты вершин для линии или многоугольника */
  points?: readonly MapCoordinates[]
  /** Center coordinates for circle overlay / Координаты центра для кругового слоя */
  center?: MapCoordinates
  /** Radius in meters for circle overlay / Радиус в метрах для кругового слоя */
  radius?: number
  /** Polyline stroke color / Цвет полилинии */
  color?: string
  /** Polyline stroke width in pixels / Толщина полилинии в пикселях */
  weight?: number
  /** Polyline stroke opacity (0 to 1) / Прозрачность полилинии (от 0 до 1) */
  opacity?: number
  /** Draw polyline as dashed / Рисовать полилинию пунктиром */
  dashed?: boolean
  /** Polygon or circle border stroke color / Цвет границы многоугольника или круга */
  strokeColor?: string
  /** Polygon or circle border stroke width in pixels / Толщина границы в пикселях */
  strokeWeight?: number
  /** Polygon or circle border opacity (0 to 1) / Прозрачность границы (от 0 до 1) */
  strokeOpacity?: number
  /** Polygon or circle fill color / Цвет заливки */
  fillColor?: string
  /** Polygon or circle fill opacity (0 to 1) / Прозрачность заливки (от 0 до 1) */
  fillOpacity?: number
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MapOverlayProps = MapOverlayPropsBasic & MapOverlayPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMapOverlay = {
  type: 'polyline',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}

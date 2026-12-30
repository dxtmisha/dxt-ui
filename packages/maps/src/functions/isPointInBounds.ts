import type { MapBounds, MapCoordinates } from '../types/mapsTypes'

/**
 * Checks whether a point lies inside a rectangular bounding box, including boxes crossing the antimeridian.
 *
 * Проверяет, находится ли точка внутри прямоугольной области, включая пересечение антимеридиана.
 * @param point point to check / проверяемая точка
 * @param bounds bounding box / прямоугольная область
 * @returns true if inside or on the boundary / true, если внутри или на границе
 */
export function isPointInBounds(point: MapCoordinates, bounds: MapBounds): boolean {
  const insideLatitude = point.latitude >= bounds.southwest.latitude
    && point.latitude <= bounds.northeast.latitude

  if (!insideLatitude) {
    return false
  }

  if (bounds.southwest.longitude <= bounds.northeast.longitude) {
    return point.longitude >= bounds.southwest.longitude
      && point.longitude <= bounds.northeast.longitude
  }

  return point.longitude >= bounds.southwest.longitude
    || point.longitude <= bounds.northeast.longitude
}

import type { MapBounds, MapCoordinates } from '../types/mapsTypes'

/**
 * Returns the midpoint center of a bounding box.
 *
 * Возвращает центральную точку прямоугольной области.
 * @param bounds bounding box / прямоугольная область
 * @returns center coordinates / координаты центра
 */
export function getBoundsCenter(bounds: MapBounds): MapCoordinates {
  const latitude = (bounds.northeast.latitude + bounds.southwest.latitude) / 2
  const crossesAntimeridian = bounds.southwest.longitude > bounds.northeast.longitude

  if (!crossesAntimeridian) {
    return {
      latitude,
      longitude: (bounds.northeast.longitude + bounds.southwest.longitude) / 2
    }
  }

  const normalizedEast = bounds.northeast.longitude + 360
  let longitude = (normalizedEast + bounds.southwest.longitude) / 2

  if (longitude > 180) {
    longitude -= 360
  }

  return { latitude, longitude }
}

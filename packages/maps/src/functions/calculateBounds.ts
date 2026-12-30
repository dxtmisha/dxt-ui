import type { MapBounds, MapCoordinates } from '../types/mapsTypes'

/**
 * Calculates the minimal bounding box enclosing all provided coordinates.
 *
 * Вычисляет минимальную прямоугольную область, охватывающую все переданные координаты.
 * @param points list of coordinates / список координат
 * @returns bounding box or undefined if the list is empty / область границ или undefined для пустого списка
 */
export function calculateBounds(points: readonly MapCoordinates[]): MapBounds | undefined {
  const count = points.length

  if (count === 0) {
    return undefined
  }

  let minLatitude = points[0].latitude
  let maxLatitude = points[0].latitude
  let minLongitude = points[0].longitude
  let maxLongitude = points[0].longitude

  for (let index = 1; index < count; index++) {
    const point = points[index]

    if (point.latitude < minLatitude) {
      minLatitude = point.latitude
    }

    if (point.latitude > maxLatitude) {
      maxLatitude = point.latitude
    }

    if (point.longitude < minLongitude) {
      minLongitude = point.longitude
    }

    if (point.longitude > maxLongitude) {
      maxLongitude = point.longitude
    }
  }

  return {
    northeast: { latitude: maxLatitude, longitude: maxLongitude },
    southwest: { latitude: minLatitude, longitude: minLongitude }
  }
}

import type { MapCoordinates } from '../types/mapsTypes'

/** Mean radius of Earth in meters / Средний радиус Земли в метрах */
const EARTH_RADIUS_METERS = 6_371_000

/**
 * Generates a closed polygon ring approximating a circle on Earth's surface.
 *
 * Генерирует замкнутый многоугольник, аппроксимирующий окружность на поверхности Земли.
 * @param center circle center / центр круга
 * @param radiusMeters circle radius in meters / радиус круга в метрах
 * @param steps number of polygon segments / количество сегментов многоугольника
 * @returns ordered ring of coordinates / упорядоченный список координат вершин
 */
export function createCirclePolygon(
  center: MapCoordinates,
  radiusMeters: number,
  steps = 64
): MapCoordinates[] {
  const safeSteps = Math.max(8, Math.trunc(steps))
  const angularDistance = Math.max(0, radiusMeters) / EARTH_RADIUS_METERS
  const centerLatitude = (center.latitude * Math.PI) / 180
  const centerLongitude = (center.longitude * Math.PI) / 180
  const coordinates: MapCoordinates[] = []

  for (let index = 0; index <= safeSteps; index++) {
    const bearing = (2 * Math.PI * index) / safeSteps
    const latitude = Math.asin(
      Math.sin(centerLatitude) * Math.cos(angularDistance)
      + Math.cos(centerLatitude) * Math.sin(angularDistance) * Math.cos(bearing)
    )
    const longitude = centerLongitude + Math.atan2(
      Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(centerLatitude),
      Math.cos(angularDistance) - Math.sin(centerLatitude) * Math.sin(latitude)
    )

    coordinates.push({
      latitude: (latitude * 180) / Math.PI,
      longitude: (longitude * 180) / Math.PI
    })
  }

  return coordinates
}

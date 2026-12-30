import type { MapCoordinates } from '../types/mapsTypes'

/** Mean radius of Earth in meters / Средний радиус Земли в метрах */
const EARTH_RADIUS_METERS = 6_371_000

/** Default number of polygon segments / Количество сегментов круга по умолчанию */
const DEFAULT_CIRCLE_STEPS = 64

/** Minimum number of polygon segments / Минимальное количество сегментов */
const MIN_CIRCLE_STEPS = 8

/** Normalizes longitude in degrees into [-180, 180] / Нормализует долготу в диапазон [-180, 180] */
function normalizeLongitude(longitude: number): number {
  const wrapped = ((longitude + 540) % 360) - 180
  return wrapped === -180 && longitude > 0 ? 180 : wrapped
}

/**
 * Generates a closed polygon ring approximating a circle on Earth's surface.
 *
 * Генерирует замкнутый многоугольник, аппроксимирующий окружность на поверхности Земли.
 * @param center circle center / центр круга
 * @param radiusMeters circle radius in meters / радиус круга в метрах
 * @param steps number of polygon segments / количество сегментов многоугольника
 * @returns ordered closed ring of coordinates / упорядоченный замкнутый список вершин
 */
export function createCirclePolygon(
  center: MapCoordinates,
  radiusMeters: number,
  steps = DEFAULT_CIRCLE_STEPS
): MapCoordinates[] {
  const safeSteps = Number.isFinite(steps)
    ? Math.max(MIN_CIRCLE_STEPS, Math.trunc(steps))
    : DEFAULT_CIRCLE_STEPS
  const safeRadius = Number.isFinite(radiusMeters) ? Math.max(0, radiusMeters) : 0
  const angularDistance = safeRadius / EARTH_RADIUS_METERS

  const centerLatitude = (center.latitude * Math.PI) / 180
  const centerLongitude = (center.longitude * Math.PI) / 180
  const sinCenterLatitude = Math.sin(centerLatitude)
  const cosCenterLatitude = Math.cos(centerLatitude)
  const sinAngular = Math.sin(angularDistance)
  const cosAngular = Math.cos(angularDistance)
  const coordinates: MapCoordinates[] = []

  for (let index = 0; index < safeSteps; index++) {
    const bearing = (2 * Math.PI * index) / safeSteps
    const sinLatitude = Math.min(
      1,
      Math.max(-1, sinCenterLatitude * cosAngular + cosCenterLatitude * sinAngular * Math.cos(bearing))
    )
    const latitude = Math.asin(sinLatitude)
    const longitude = centerLongitude + Math.atan2(
      Math.sin(bearing) * sinAngular * cosCenterLatitude,
      cosAngular - sinCenterLatitude * sinLatitude
    )

    coordinates.push({
      latitude: (latitude * 180) / Math.PI,
      longitude: normalizeLongitude((longitude * 180) / Math.PI)
    })
  }

  // Strictly repeat the first vertex to guarantee a closed GeoJSON ring
  if (coordinates.length > 0) {
    coordinates.push({
      latitude: coordinates[0].latitude,
      longitude: coordinates[0].longitude
    })
  }

  return coordinates
}

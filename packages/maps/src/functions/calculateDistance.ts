import type { MapCoordinates } from '../types/mapsTypes'

/** Mean radius of Earth in meters / Средний радиус Земли в метрах */
const EARTH_RADIUS_METERS = 6_371_000

/** Converts degrees to radians / Преобразует градусы в радианы */
function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180
}

/**
 * Calculates the great-circle distance between two coordinates using the Haversine formula.
 *
 * Вычисляет расстояние по дуге большого круга между двумя точками по формуле гаверсинусов.
 * @param from starting coordinates / начальная точка
 * @param to ending coordinates / конечная точка
 * @returns distance in meters / расстояние в метрах
 */
export function calculateDistance(from: MapCoordinates, to: MapCoordinates): number {
  const latitudeDelta = toRadians(to.latitude - from.latitude)
  const longitudeDelta = toRadians(to.longitude - from.longitude)
  const fromLatitude = toRadians(from.latitude)
  const toLatitude = toRadians(to.latitude)

  const sinLatitude = Math.sin(latitudeDelta / 2)
  const sinLongitude = Math.sin(longitudeDelta / 2)
  const rawHaversine = sinLatitude * sinLatitude
    + Math.cos(fromLatitude) * Math.cos(toLatitude) * sinLongitude * sinLongitude
  const clampedHaversine = Math.min(1, Math.max(0, rawHaversine))

  const centralAngle = 2 * Math.atan2(Math.sqrt(clampedHaversine), Math.sqrt(1 - clampedHaversine))
  return EARTH_RADIUS_METERS * centralAngle
}

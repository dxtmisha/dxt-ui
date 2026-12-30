import type { MapCoordinates } from '../types/mapsTypes'

/**
 * Formats coordinates as a comma-separated string with fixed decimal precision.
 *
 * Форматирует координаты в строку через запятую с заданной точностью.
 * @param coordinates geographic coordinates / географические координаты
 * @param precision number of decimal digits / количество знаков после запятой
 * @returns formatted coordinate string / отформатированная строка координат
 */
export function formatCoordinates(coordinates: MapCoordinates, precision = 6): string {
  const safePrecision = Math.max(0, Math.min(12, Math.trunc(precision)))
  return `${coordinates.latitude.toFixed(safePrecision)}, ${coordinates.longitude.toFixed(safePrecision)}`
}

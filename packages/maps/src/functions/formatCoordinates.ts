import type { MapCoordinates } from '../types/mapsTypes'

/** Default decimal precision for formatted coordinates / Точность форматирования по умолчанию */
const DEFAULT_PRECISION = 6

/**
 * Formats coordinates as a comma-separated string with fixed decimal precision.
 * Returns an empty string when coordinates are not finite numbers.
 *
 * Форматирует координаты в строку через запятую с заданной точностью.
 * Возвращает пустую строку, если координаты не являются конечными числами.
 * @param coordinates geographic coordinates / географические координаты
 * @param precision number of decimal digits / количество знаков после запятой
 * @returns formatted coordinate string / отформатированная строка координат
 */
export function formatCoordinates(coordinates: MapCoordinates, precision = DEFAULT_PRECISION): string {
  if (!Number.isFinite(coordinates.latitude) || !Number.isFinite(coordinates.longitude)) {
    return ''
  }

  const safePrecision = Number.isFinite(precision)
    ? Math.max(0, Math.min(12, Math.trunc(precision)))
    : DEFAULT_PRECISION

  return `${coordinates.latitude.toFixed(safePrecision)}, ${coordinates.longitude.toFixed(safePrecision)}`
}

import { isObjectNotArray } from '@dxtmisha/functional-basic'

import type { MapCoordinates } from '../types/mapsTypes'

/**
 * Type guard verifying that a value holds finite latitude (-90..90) and longitude (-180..180) numbers.
 *
 * Проверка типа, что значение содержит конечные широту (-90..90) и долготу (-180..180).
 * @param value value to check / проверяемое значение
 * @returns true if valid coordinates / true, если координаты корректны
 */
export function isValidCoordinates(value: unknown): value is MapCoordinates {
  if (!isObjectNotArray(value)) {
    return false
  }

  const candidate = value as Record<string, unknown>
  const latitude = candidate.latitude
  const longitude = candidate.longitude

  return typeof latitude === 'number'
    && typeof longitude === 'number'
    && Number.isFinite(latitude)
    && Number.isFinite(longitude)
    && latitude >= -90
    && latitude <= 90
    && longitude >= -180
    && longitude <= 180
}

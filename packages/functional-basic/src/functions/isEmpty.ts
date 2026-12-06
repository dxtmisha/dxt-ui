import { isNull } from './isNull'
import { type Undefined } from '../types/basicTypes'

/**
 * Checks whether a value is `null`, `undefined`, or an empty string (`''`).
 *
 * Проверяет, является ли значение `null`, `undefined` или пустой строкой (`''`).
 * @param value input value / входное значение
 * @returns true if null, undefined, or empty string / true, если значение null, undefined или пустая строка
 */
export function isEmpty(
  value?: unknown
): value is Undefined | '' {
  return isNull(value) || value === ''
}

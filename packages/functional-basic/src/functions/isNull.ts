import { type Undefined } from '../types/basicTypes'

/**
 * Is the variable equal to null or undefined.
 *
 * Является ли переменная равной null или undefined.
 * @param value input value / входное значение
 * @returns true if null or undefined / true, если null или undefined
 */
export function isNull<T = Undefined>(value?: T): value is Extract<Undefined, T | undefined> {
  return value === null || value === undefined
}

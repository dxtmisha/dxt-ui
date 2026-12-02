import { isNull } from './isNull'
import { isString } from './isString'
import { toNumber } from './toNumber'

/** Matches strings containing at least one digit / Проверяет наличие хотя бы одной цифры в строке */
const REGEXP_DIGIT = /\d/

/**
 * Converts a value to a finite number, or returns `undefined` if the value is empty or not numeric.
 * Unlike `toNumber()`, preserves the distinction between numeric `0` and missing/invalid values (`undefined`),
 * making it suitable for optional numeric boundaries such as `min` and `max`.
 * Safe for use in SSR (Server-Side Rendering) environments.
 *
 * Преобразует значение в конечное число или возвращает `undefined`, если значение пустое или не является числом.
 * В отличие от `toNumber()`, сохраняет различие между числом `0` и отсутствующим/невалидным значением (`undefined`),
 * что делает функцию удобной для опциональных числовых границ (`min`, `max`).
 * Безопасно для использования в SSR (Server-Side Rendering) средах.
 *
 * @param value input value to convert / входное значение для преобразования
 * @returns finite number or undefined / конечное число или undefined
 *
 * @example
 * toNumberOrUndefined(0) // 0
 * toNumberOrUndefined('0') // 0
 * toNumberOrUndefined('1 234,56') // 1234.56
 * toNumberOrUndefined('') // undefined
 * toNumberOrUndefined('   ') // undefined
 * toNumberOrUndefined('abc') // undefined
 * toNumberOrUndefined(NaN) // undefined
 */
export function toNumberOrUndefined(value?: unknown): number | undefined {
  if (isNull(value)) {
    return undefined
  }

  if (typeof value === 'number') {
    return Number.isFinite(value)
      ? (value || 0)
      : undefined
  }

  if (typeof value === 'bigint') {
    const converted = Number(value)

    return Number.isFinite(converted)
      ? converted
      : undefined
  }

  if (isString(value)) {
    if (!REGEXP_DIGIT.test(value)) {
      return undefined
    }

    const parsed = toNumber(value)

    if (
      !Number.isFinite(parsed)
      || (parsed === 0 && !value.includes('0'))
    ) {
      return undefined
    }

    return parsed
  }

  return undefined
}

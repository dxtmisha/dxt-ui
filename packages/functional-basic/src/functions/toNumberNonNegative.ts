import { toNumberOrUndefined } from './toNumberOrUndefined'

/**
 * Converts a value to a non-negative finite number (`>= 0`), or returns `defaultValue` (`0`) if invalid or negative.
 * Preserves numeric `0` while falling back for negative, empty, non-numeric, `NaN`, or infinite inputs.
 * Safe for use in SSR (Server-Side Rendering) environments.
 *
 * Преобразует значение в конечное неотрицательное число (`>= 0`) или возвращает `defaultValue` (`0`), если значение некорректно или отрицательно.
 * Сохраняет число `0`, возвращая значение по умолчанию для отрицательных, пустых, нечисловых значений, `NaN` и бесконечности.
 * Безопасно для использования в SSR (Server-Side Rendering) средах.
 *
 * @param value input value to convert / входное значение для преобразования
 * @param defaultValue default fallback value if invalid or negative / значение по умолчанию, если некорректно или отрицательно
 * @returns parsed non-negative finite number or defaultValue / распарсенное неотрицательное конечное число или defaultValue
 *
 * @example
 * toNumberNonNegative(15) // 15
 * toNumberNonNegative(0) // 0
 * toNumberNonNegative('0') // 0
 * toNumberNonNegative(-5, 640) // 640
 * toNumberNonNegative('invalid', 640) // 640
 */
export function toNumberNonNegative(
  value?: unknown,
  defaultValue: number = 0
): number {
  const parsed = toNumberOrUndefined(value)

  return parsed !== undefined && parsed >= 0
    ? parsed
    : defaultValue
}

/** Maximum decimal places preserved during floating-point rounding / Максимальное число знаков после запятой при округлении */
const MAX_DECIMAL_PRECISION = 15

/**
 * Returns the count of fractional decimal places in a finite number, including scientific notation.
 *
 * Возвращает количество знаков после запятой в конечном числе, включая научную нотацию.
 * @param value numeric value / числовое значение
 * @returns number of decimal places / количество знаков после запятой
 */
function getDecimalPlaces(value: number): number {
  if (
    !Number.isFinite(value)
    || Number.isInteger(value)
  ) {
    return 0
  }

  const text = value.toString().toLowerCase()
  const [mantissa = '', exponentPart] = text.split('e')
  const fractionLength = mantissa.split('.')[1]?.length ?? 0
  const exponent = exponentPart ? Number(exponentPart) : 0

  return Math.max(0, fractionLength - exponent)
}

/**
 * Rounds a floating-point number according to the maximum decimal precision of reference values
 * to eliminate IEEE-754 arithmetic drift (e.g., `0.1 + 0.2 === 0.30000000000000004`).
 * Safe for use in SSR (Server-Side Rendering) environments.
 *
 * Округляет число с плавающей запятой по максимальной десятичной точности опорных значений,
 * устраняя погрешность арифметики IEEE-754 (например, `0.1 + 0.2 === 0.30000000000000004`).
 * Безопасно для использования в SSR (Server-Side Rendering) средах.
 *
 * @param value numeric value to round / числовое значение для округления
 * @param referenceValues reference operands defining target decimal precision / опорные операнды, задающие целевую десятичную точность
 * @returns rounded finite number (with `-0` normalized to `0`) or original non-finite value / округлённое конечное число (с нормализацией `-0` в `0`) или исходное нечисловое значение
 *
 * @example
 * roundDecimal(0.1 + 0.2, 0.1, 0.2) // 0.3
 * roundDecimal(0.3 - 0.1, 0.3, 0.1) // 0.2
 * roundDecimal(0.1 - 0.1, 0.1, 0.1) // 0
 * roundDecimal(1.005 + 0.01, 1.005, 0.01) // 1.015
 */
export function roundDecimal(
  value: number,
  ...referenceValues: readonly (number | undefined)[]
): number {
  const length = referenceValues.length

  if (
    !Number.isFinite(value)
    || length === 0
  ) {
    return value === 0 ? 0 : value
  }

  let precision = 0

  for (let index = 0; index < length; index++) {
    const referenceValue = referenceValues[index]

    if (referenceValue !== undefined) {
      const decimals = getDecimalPlaces(referenceValue)

      if (decimals >= MAX_DECIMAL_PRECISION) {
        precision = MAX_DECIMAL_PRECISION
        break
      }

      if (decimals > precision) {
        precision = decimals
      }
    }
  }

  if (precision === 0) {
    return value || 0
  }

  return Number(value.toFixed(precision)) || 0
}

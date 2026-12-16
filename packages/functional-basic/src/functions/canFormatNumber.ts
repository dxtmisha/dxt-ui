import { isFilled } from './isFilled'
import { isNumber } from './isNumber'
import { isString } from './isString'

import type { NumberOrString } from '../types/basicTypes'

/**
 * Checks whether formatting is enabled and the formatter can receive the value.
 * Trims strings only for the check, preserving zero and the original input.
 *
 * Проверяет, включено ли форматирование и можно ли передать значение форматтеру.
 * Убирает пробелы только для проверки, сохраняя ноль и исходную строку.
 * @param value input value / входное значение
 * @param formatting formatting flag / флаг форматирования
 * @returns whether to apply formatting / нужно ли применить форматирование
 */
export function canFormatNumber(value: NumberOrString, formatting?: boolean): boolean {
  if (formatting === false) {
    return false
  }

  return isString(value)
    ? isFilled(value.trim(), true)
    : isNumber(value)
}

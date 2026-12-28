import { isArray } from './isArray'

/**
 * Extracts a single candidate value (taking the first element if an array is passed)
 * and returns it when present in the allowed list, or `undefined` otherwise.
 *
 * Извлекает одно значение-кандидат (берёт первый элемент, если передан массив)
 * и возвращает его при наличии в списке допустимых значений, иначе `undefined`.
 * @param value raw selection value or array of values / исходное выбранное значение или массив значений
 * @param list allowed values list / список допустимых значений
 * @returns matching value from `list` or `undefined` / подходящее значение из `list` или `undefined`
 */
export function getSelectedByList<T>(
  value: unknown,
  list: readonly T[]
): T | undefined {
  const candidate = isArray(value) ? value[0] : value

  if (list.includes(candidate as T)) {
    return candidate as T
  }

  return undefined
}

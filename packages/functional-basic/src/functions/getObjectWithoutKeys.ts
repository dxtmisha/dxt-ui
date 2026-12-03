import { isArray } from './isArray'
import { isObjectNotArray } from './isObjectNotArray'
import { isPrototypeKey } from './isPrototypeKey'
import { toCamelCase } from './toCamelCase'
import { toKebabCase } from './toKebabCase'

/**
 * Returns a new shallow object excluding properties whose keys match `keys` in `camelCase` or `kebab-case`.
 * Returns a shallow copy `{ ...data }` when `keys` is empty or omitted, and excludes prototype pollution keys during filtering.
 *
 * Возвращает новый неглубокий объект без свойств, ключи которых совпадают с `keys` в форматах `camelCase` или `kebab-case`.
 * Возвращает поверхностную копию `{ ...data }`, если `keys` пуст или не передан, и исключает ключи загрязнения прототипа при фильтрации.
 * @template T Source object type / Тип исходного объекта
 * @param data Source object / Исходный объект
 * @param keys List of keys to exclude / Список ключей для исключения
 * @returns New shallow object without excluded keys / Новый неглубокий объект без исключённых ключей
 */
export function getObjectWithoutKeys<
  T extends object = Record<string, unknown>
>(
  data?: (T extends readonly unknown[] ? never : T) | null,
  keys?: readonly (string | number)[] | null
): Partial<T> {
  if (!isObjectNotArray(data)) {
    return {}
  }

  if (
    !isArray(keys)
    || keys.length === 0
  ) {
    return { ...data }
  }

  const returnData: Record<string, unknown> = {}
  const excludedKeys = new Set(
    keys.flatMap((key) => {
      const keyString = String(key)

      return [
        toCamelCase(keyString),
        toKebabCase(keyString)
      ]
    })
  )

  for (const [key, value] of Object.entries(data)) {
    if (
      !isPrototypeKey(key)
      && !excludedKeys.has(key)
    ) {
      returnData[key] = value
    }
  }

  return returnData as Partial<T>
}

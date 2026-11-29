import { anyToString } from './anyToString'
import { executeFunction } from './executeFunction'
import { getElement } from './getElement'
import { isNull } from './isNull'
import { isPrototypeKey } from './isPrototypeKey'
import { toCamelCase } from './toCamelCase'

import {
  type ElementOrString,
  type ElementOrWindow
} from '../types/basicTypes'

/**
 * Sets, updates, or removes a specific `dataset` entry (`data-*` attribute) on an element,
 * skipping DOM writes when the value has not changed.
 *
 * Устанавливает, изменяет или удаляет конкретный ключ `dataset` (`data-*` атрибут) элемента,
 * пропуская запись в DOM, если значение не изменилось.
 * @template E element or Window type / тип элемента или Window
 * @param element target element or selector / целевой элемент или селектор
 * @param key dataset key in camelCase or kebab-case / ключ dataset в camelCase или kebab-case
 * @param value dataset value or factory function (`null`/`undefined` removes the key) / значение или функция-фабрика (`null`/`undefined` удаляет ключ)
 */
export function setElementItemDataset<
  E extends ElementOrWindow = HTMLElement
>(
  element?: ElementOrString<E> | null,
  key?: string | null,
  value?: unknown
): void {
  if (
    !key
    || isPrototypeKey(key)
  ) {
    return
  }

  const targetElement = getElement(element) as HTMLElement | undefined
  const dataset = targetElement?.dataset

  if (!dataset) {
    return
  }

  const datasetKey = toCamelCase(key)

  if (
    !datasetKey
    || isPrototypeKey(datasetKey)
  ) {
    return
  }

  const computedValue = executeFunction(value)

  if (isNull(computedValue)) {
    if (dataset[datasetKey] !== undefined) {
      delete dataset[datasetKey]
    }

    return
  }

  const nextValue = anyToString(computedValue, {
    isBooleanString: true,
    trim: false
  })

  if (dataset[datasetKey] !== nextValue) {
    dataset[datasetKey] = nextValue
  }
}

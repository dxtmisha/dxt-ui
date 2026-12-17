import { computed } from 'vue'
import { isArray, isNumber, isSelected, toNumber } from '@dxtmisha/functional-basic'

import { executeFunctionRef } from '../../functions/ref/executeFunctionRef'
import type { ListSelectedItem, ListSelectedList } from '../../types/listTypes'
import type { RefOrNormalOrFunction } from '../../types/refTypes'

/**
 * Indexes reactive selections for repeated membership checks with numeric equivalence.
 *
 * Индексирует реактивный выбор для повторных проверок с учётом числовой эквивалентности.
 */
export class ListSelectedRef {
  /**
   * Creates a lazy selection index.
   *
   * Создаёт ленивый индекс выбранных значений.
   * @param selected selection source / источник выбранных значений
   */
  constructor(
    protected readonly selected: RefOrNormalOrFunction<ListSelectedList | undefined>
  ) {}

  /** Scalar selection or cached keys / Одиночное значение или кэш ключей */
  protected readonly index = computed(() => {
    const selected = executeFunctionRef(this.selected)
    if (!isArray(selected)) {
      return selected
    }

    const keys = new Set<ListSelectedItem>()
    for (const item of selected) {
      keys.add(this.getKey(item))
    }

    return keys
  })

  /**
   * Checks membership using the same comparison rules as isSelected.
   *
   * Проверяет наличие значения по правилам isSelected.
   * @param value item identifier / идентификатор элемента
   * @returns whether the item is selected / выбран ли элемент
   */
  has(value: ListSelectedItem): boolean {
    const index = this.index.value
    return index instanceof Set
      ? index.has(this.getKey(value))
      : isSelected(value, index)
  }

  /**
   * Normalizes numeric strings without coercing booleans or labels.
   *
   * Нормализует числовые строки, сохраняя логические значения и текст.
   * @param value item identifier / идентификатор элемента
   * @returns comparison key / ключ сравнения
   */
  protected getKey(value: ListSelectedItem): ListSelectedItem {
    return isNumber(value) ? toNumber(value) : value
  }
}

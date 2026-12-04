import { type Ref } from 'vue'

/**
 * Sets a new value for the reactive reference if it differs from the current value
 * and returns whether the value was changed.
 *
 * Устанавливает новое значение для реактивной переменной, если оно отличается от текущего значения,
 * и возвращает признак того, что значение изменилось.
 * @param item reactive element / реактивный элемент
 * @param value value for replacement / значение для замены
 * @returns true if the value was changed / true, если значение изменилось
 */
export function setRefChanged<T>(item: Ref<T>, value: T): boolean {
  if (item.value !== value) {
    item.value = value
    return true
  }

  return false
}

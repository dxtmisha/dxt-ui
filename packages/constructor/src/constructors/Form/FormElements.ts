// ai-none

import { shallowRef, triggerRef, type ShallowRef } from 'vue'
import { isFunction } from '@dxtmisha/functional-basic'

import type { FormElementItem } from './basicTypes'

/**
 * Class for managing the registry of custom child elements in the Form component.
 * Stores child field descriptors, handles registration and unregistration, looks up elements by id, and checks validation error states.
 *
 * Класс для управления реестром кастомных дочерних элементов в компоненте Form.
 * Хранит дескрипторы дочерних полей, выполняет их регистрацию и удаление, поиск по идентификатору и проверку наличия ошибок валидации.
 */
export class FormElements {
  /** Reactive list of registered child elements / Реактивный список зарегистрированных дочерних элементов */
  readonly item = shallowRef<FormElementItem[]>([])

  /**
   * Checks if any registered form element has a validation error.
   *
   * Проверяет, есть ли ошибка валидации в каком-либо зарегистрированном элементе формы.
   * @returns true if any element has an error / true, если есть ошибка в элементе
   */
  isError(): boolean {
    return this.item.value.some((element) => {
      return (isFunction(element.checkValidity) && !element.checkValidity())
        || element.data?.status === false
    })
  }

  /**
   * Returns reactive list of registered elements.
   *
   * Возвращает реактивный список зарегистрированных элементов.
   * @returns reactive list of elements / реактивный список элементов
   */
  get(): ShallowRef<FormElementItem[]> {
    return this.item
  }

  /**
   * Returns a registered form child element by its identifier.
   *
   * Возвращает зарегистрированный дочерний элемент формы по его идентификатору.
   * @param id element identifier / идентификатор элемента
   * @returns matching element item or undefined / найденный элемент формы или undefined
   */
  getById(id: string): FormElementItem | undefined {
    return this.item.value.find(element => element.id === id)
  }

  /**
   * Registers a form child element, deduplicating by reference or non-undefined identifier.
   * If a new descriptor with an already registered identifier is passed, replaces the previous entry.
   *
   * Регистрирует дочерний элемент формы с дедупликацией по ссылке или заданному идентификатору.
   * Если передан новый дескриптор с уже зарегистрированным идентификатором, заменяет предыдущую запись.
   * @param element element registration object / объект регистрации элемента
   */
  readonly register = (element: FormElementItem): void => {
    const items = this.item.value
    const existingIndex = items.findIndex(item =>
      item === element
      || (element.id !== undefined && item.id === element.id))

    if (existingIndex === -1) {
      this.item.value = [...items, element]
    } else if (items[existingIndex] !== element) {
      const nextItems = [...items]
      nextItems[existingIndex] = element
      this.item.value = nextItems
    }
  }

  /**
   * Triggers reactive dependents watching the shallow elements list after in-place item data changes.
   *
   * Уведомляет реактивных подписчиков поверхностного списка элементов после изменения данных элемента на месте.
   * @returns current instance / текущий экземпляр
   */
  trigger(): this {
    triggerRef(this.item)
    return this
  }

  /**
   * Unregisters a form child element by its identifier.
   *
   * Удаляет регистрацию дочернего элемента формы по его идентификатору.
   * @param id element identifier / идентификатор элемента
   */
  readonly unregister = (id: string): void => {
    if (this.item.value.length === 0) {
      return
    }

    const nextItems = this.item.value.filter(element => element.id !== id)

    if (nextItems.length !== this.item.value.length) {
      this.item.value = nextItems
    }
  }
}

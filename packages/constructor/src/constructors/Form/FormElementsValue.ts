// ai-none

import { isFunction, isNull } from '@dxtmisha/functional-basic'

import type { FieldValidationItem } from '../../types/fieldTypes'
import type { FormElements } from './FormElements'
import type {
  FormElementItem,
  FormElementsData,
  FormElementsValues
} from './basicTypes'

/**
 * Class for managing values and validation data of registered custom child elements of the Form component.
 * Collects values and validation records, performs targeted and bulk value updates, clears sibling fields, and resets element states.
 *
 * Класс для управления значениями и данными валидации зарегистрированных кастомных дочерних элементов компонента Form.
 * Собирает значения и данные валидации, выполняет точечные и массовые обновления значений, очищает соседние поля и сбрасывает состояния элементов.
 */
export class FormElementsValue {
  /**
   * Constructor for FormElementsValue.
   *
   * Конструктор для FormElementsValue.
   * @param elements lazy getter for custom child elements registry / ленивый геттер реестра кастомных дочерних элементов
   */
  constructor(
    protected readonly elements: () => FormElements
  ) { }

  /**
   * Returns an object of form element validation data keyed by element name.
   * If element data is missing, falls back to an object containing only the element value.
   * Preserves populated data when multiple elements share the same name (such as radio groups).
   *
   * Возвращает объект с данными валидации элементов формы, где ключами являются имена элементов.
   * Если данные элемента отсутствуют, возвращает объект, содержащий только значение элемента.
   * Сохраняет заполненные данные при совпадении имён элементов (например, для групп радиокнопок).
   * @returns object with name to validation data mapping / объект сопоставления имени и данных валидации
   */
  getData(): FormElementsData {
    const data: FormElementsData = {}

    for (const element of this.elements().get().value) {
      const value = this.getElementValue(element)
      const hasPopulatedData = element.data !== undefined
        && (element.data.value !== undefined || element.data.status === false)

      if (
        hasPopulatedData
        || !isNull(value)
        || !Object.hasOwn(data, element.name)
      ) {
        const nextData = element.data
          ? (hasPopulatedData ? element.data : { ...element.data, value })
          : { value }

        this.setRecordValue(data, element.name, nextData)
      }
    }

    return data
  }

  /**
   * Returns the value of a registered child element by name.
   * When multiple elements share a name, returns the first non-nullish value.
   *
   * Возвращает значение зарегистрированного дочернего элемента по имени.
   * При наличии нескольких элементов с одинаковым именем возвращает первое непустое значение.
   * @param name element name / имя элемента
   * @returns element value or undefined / значение элемента или undefined
   */
  readonly getValue = (name: string): unknown => {
    for (const element of this.elements().get().value) {
      if (element.name === name) {
        const value = this.getElementValue(element)

        if (!isNull(value)) {
          return value
        }
      }
    }

    return undefined
  }

  /**
   * Returns an object of form element values keyed by element name.
   *
   * Возвращает объект со значениями элементов формы, где ключами являются имена элементов.
   * @returns object with name to value mapping / объект сопоставления имени и значения
   */
  getValues(): FormElementsValues {
    const values: FormElementsValues = {}

    for (const element of this.elements().get().value) {
      const value = this.getElementValue(element)

      if (!isNull(value)) {
        this.setRecordValue(values, element.name, value)
      }
    }

    return values
  }

  /**
   * Sets the value of all registered child elements matching the given name.
   *
   * Устанавливает значение для всех зарегистрированных дочерних элементов с указанным именем.
   * @param name element name / имя элемента
   * @param value new value / новое значение
   * @returns current instance / текущий экземпляр
   */
  set(name: string, value: unknown): this {
    let changed = false

    for (const element of this.elements().get().value) {
      if (element.name === name) {
        this.setElementValue(element, value)
        changed = true
      }
    }

    if (changed) {
      this.elements().trigger()
    }

    return this
  }

  /**
   * Sets values for registered child elements by name without altering omitted fields.
   *
   * Устанавливает значения для зарегистрированных дочерних элементов по имени без изменения неуказанных полей.
   * @param values object of element values keyed by name / объект значений элементов по имени
   * @returns current instance / текущий экземпляр
   */
  setValues(values: FormElementsValues): this {
    let changed = false

    for (const element of this.elements().get().value) {
      if (Object.hasOwn(values, element.name)) {
        this.setElementValue(element, values[element.name])
        changed = true
      }
    }

    if (changed) {
      this.elements().trigger()
    }

    return this
  }

  /**
   * Sets values for all registered child elements.
   * If a value is not provided for an element, clears or resets it.
   *
   * Устанавливает значения для всех зарегистрированных дочерних элементов.
   * Если значение для элемента не передано, очищает или сбрасывает его.
   * @param values object of element values keyed by name / объект значений элементов по имени
   * @returns current instance / текущий экземпляр
   */
  setValuesAll(values: FormElementsValues): this {
    let changed = false

    for (const element of this.elements().get().value) {
      const value = Object.hasOwn(values, element.name)
        ? values[element.name]
        : undefined
      const currentValue = isFunction(element.getValue)
        ? element.getValue()
        : undefined

      if (value !== currentValue) {
        if (value !== undefined) {
          this.setElementValue(element, value)
        } else if (isFunction(element.clear)) {
          element.data = undefined
          element.clear()
        } else {
          this.setElementValue(element, undefined)
        }

        changed = true
      } else if (value === undefined && element.data !== undefined) {
        element.data = undefined
        changed = true
      }
    }

    if (changed) {
      this.elements().trigger()
    }

    return this
  }

  /**
   * Updates validation data of a registered form child element and clears sibling elements with the same name.
   *
   * Обновляет данные валидации зарегистрированного дочернего элемента формы и очищает соседние элементы с тем же именем.
   * @param id element identifier / идентификатор элемента
   * @param data element validation and input data / данные валидации и ввода элемента
   */
  readonly updateData = (id: string, data?: FieldValidationItem): void => {
    const item = this.elements().getById(id)

    if (item) {
      this.clearByName(item.name, item.id)
      item.data = data
      this.elements().trigger()
    }
  }

  /**
   * Resets registered child elements.
   * Restores initial cached values if provided, or clears all elements.
   *
   * Сбрасывает зарегистрированные дочерние элементы.
   * Восстанавливает исходные закешированные значения, если они переданы, или очищает все элементы.
   * @param initialValues optional initial values to restore / опциональные исходные значения для восстановления
   * @returns current instance / текущий экземпляр
   */
  readonly reset = (initialValues?: FormElementsValues): this => {
    return this.setValuesAll(initialValues ?? {})
  }

  /**
   * Clears values and data of registered elements by name, optionally excluding one element by identifier.
   *
   * Очищает значения и данные зарегистрированных элементов по имени с опциональным исключением одного элемента по идентификатору.
   * @param name element name / имя элемента
   * @param id optional element identifier to exclude / опциональный идентификатор элемента для исключения
   * @returns current instance / текущий экземпляр
   */
  clearByName(name: string, id?: string): this {
    let changed = false

    for (const element of this.elements().get().value) {
      if (
        element.name === name
        && (id === undefined || element.id !== id)
      ) {
        this.setElementValue(element, undefined)
        changed = true
      }
    }

    if (changed) {
      this.elements().trigger()
    }

    return this
  }

  /**
   * Returns the resolved value of a form element item.
   *
   * Возвращает вычисленное значение элемента формы.
   * @param element form element item / объект элемента формы
   * @returns element value or undefined / значение элемента или undefined
   */
  protected getElementValue(element?: FormElementItem): unknown {
    if (!element) {
      return undefined
    }

    if (element.data !== undefined && element.data.value !== undefined) {
      return element.data.value
    }

    return isFunction(element.getValue)
      ? element.getValue()
      : undefined
  }

  /**
   * Sets the value of a form element item via its setter or reactive ref.
   *
   * Устанавливает значение элемента формы через его сеттер или реактивную ссылку.
   * @param element form element item / объект элемента формы
   * @param value value to set / устанавливаемое значение
   * @returns current instance / текущий экземпляр
   */
  protected setElementValue(element: FormElementItem, value: unknown): this {
    element.data = undefined

    if (isFunction(element.setValue)) {
      element.setValue(value)
    } else if (element.value) {
      element.value.value = value
    }

    return this
  }

  /**
   * Assigns a key-value pair onto a plain result object while guarding against `'__proto__'` prototype mutation.
   *
   * Записывает пару ключ-значение в результирующий объект с защитой от мутации прототипа при ключе `'__proto__'`.
   * @param record target plain object / целевой объект
   * @param name property name / имя свойства
   * @param value value to assign / записываемое значение
   */
  protected setRecordValue<T extends Record<string, unknown>>(
    record: T,
    name: string,
    value: T[string]
  ): void {
    if (name === '__proto__') {
      Object.defineProperty(record, name, {
        value,
        enumerable: true,
        writable: true,
        configurable: true
      })
    } else {
      (record as Record<string, unknown>)[name] = value
    }
  }
}

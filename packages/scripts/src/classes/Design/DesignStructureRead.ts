// export:none

import { forEach, isFilled, isObjectNotArray, toCamelCase, uniqueArray } from '@dxtmisha/functional-basic'

import { DesignStructureItemAbstract } from './DesignStructureItemAbstract'

import {
  type PropertyItem,
  PropertyKey,
  PropertyType
} from '../../types/propertyTypes'
import type {
  DesignStructureItem,
  DesignStructureItemSub,
  DesignStructureList,
  DesignStructureStateList
} from '../../types/designTypes'

import { UI_PROPERTY_FOR_PROPS } from '../../config'

/**
 * Engine for parsing and resolving component property dependencies and states.
 * It processes the raw property metadata to identify interactive states, link classes, and compile all possible values for code generation.
 *
 * Движок для парсинга и разрешения зависимостей свойств и состояний компонента.
 * Обрабатывает сырые метаданные свойств для идентификации интерактивных состояний, связанных классов и компиляции всех возможных значений для генерации кода.
 */
export class DesignStructureRead extends DesignStructureItemAbstract<DesignStructureList> {
  /** List of resolved structure states / Список разрешенных состояний структуры */
  protected states: DesignStructureStateList

  /** Resolved structure dictionary / Словарь разрешенных элементов структуры */
  protected data: DesignStructureList = {}

  /**
   * Constructor for DesignStructureRead.
   *
   * Конструктор для DesignStructureRead.
   * @param component component name whose properties are being resolved / имя компонента, свойства которого разрешаются
   */
  constructor(
    component: string
  ) {
    super(component)
    this.states = this.makeState(this.items?.value)

    this.makeMain()
    this.makeValue()
    this.makeValueAll()
    this.makeValueUnique()
    // this.makeValueState()
  }

  /**
   * Getting all dependencies of the component.
   *
   * Получение всех зависимостей у компонента.
   * @returns resolved state list / список разрешенных состояний
   */
  getStates(): DesignStructureStateList {
    return this.states
  }

  /**
   * Checks if the property is available for addition to props.
   *
   * Проверяет, доступно ли свойство для добавления в props.
   * @param item object for checking / объект для проверки
   * @returns true if property can be exposed as prop / true, если свойство может быть использовано как prop
   */
  protected isProps(item: PropertyItem): boolean {
    const is = item?.[PropertyKey.prop]

    return is !== false && (
      isFilled(is)
      || item?.[PropertyKey.variable] === PropertyType.state
      || UI_PROPERTY_FOR_PROPS.indexOf(item?.[PropertyKey.name] as string) !== -1
    )
  }

  /**
   * Checks whether the property is a reference to a class.
   *
   * Проверяет, является ли свойство ссылкой на класс.
   * @param item object for checking / объект для проверки
   * @returns true if property links to class / true, если свойство ссылается на класс
   */
  protected isLinkClass(item: PropertyItem): boolean {
    return typeof item.value === 'string'
      && item?.[PropertyKey.variable] === PropertyType.linkClass
  }

  /**
   * Transformations to a class name.
   *
   * Преобразование в имя класса.
   * @param value values of properties from the value field / значения свойств из поля value
   * @returns formatted CSS class name / отформатированное имя CSS-класса
   */
  protected getClass(value: string): string {
    return this.properties.get()
      .getKeys(value)
      .join('.')
      .replace('.', '-')
      .replace(/\./g, '--')
  }

  /**
   * Returns all properties of a component by its reference.
   *
   * Возвращает все свойства компонента по его reference.
   * @param index link to a property / ссылка на свойство
   * @returns property item or undefined / элемент свойства или undefined
   */
  protected getClassState(index: string): PropertyItem | undefined {
    return this.properties.get().getItem(index)
  }

  /**
   * Returns records that meet state conditions.
   *
   * Возвращает записи, удовлетворяющие условиям состояния.
   * @param properties input data / входные данные
   * @returns list of structure states / список состояний структуры
   */
  protected makeState(properties?: PropertyItem['value']): DesignStructureStateList {
    const state: DesignStructureStateList = []

    if (
      isFilled(properties)
      && isObjectNotArray(properties)
    ) {
      forEach(properties, (item, index) => {
        if (this.isProps(item)) {
          state.push({
            index,
            type: PropertyType.property,
            item,
            className: undefined,
            state: this.makeState(item.value)
          })
        }

        if (this.isLinkClass(item)) {
          const value = item?.[PropertyKey.css] || item.value

          if (typeof value === 'string') {
            const link = this.getClassState(value)

            if (link) {
              state.push({
                index,
                type: PropertyType.linkClass,
                item: link,
                className: this.getClass(value),
                state: this.makeState(link.value)
              })
            }
          }
        }
      })
    }

    return state
  }

  /**
   * Retrieves all properties for preparing data filling.
   *
   * Получает все свойства для подготовки заполнения данными.
   * @returns current instance / текущий экземпляр
   */
  protected makeMain(): this {
    this.states?.forEach(({
      index,
      type,
      item,
      className
    }) => {
      this.data[index] = {
        name: this.toName(item, index),
        index,
        type,
        className,
        classBinding: item[PropertyKey.classBinding],
        value: [],
        valueAll: [],
        state: [],
        style: Boolean(item?.[PropertyKey.style]),
        default: item?.[PropertyKey.default],
        category: item?.[PropertyKey.category]
      }
    })

    return this
  }

  /**
   * Receives the default values.
   *
   * Получает базовые значения.
   * @returns current instance / текущий экземпляр
   */
  protected makeValue(): this {
    this.states?.forEach(({
      index,
      item
    }) => {
      this.data?.[index]?.value.push(...this.toValue(item?.value))
    })

    return this
  }

  /**
   * Gets all possible values.
   *
   * Получает всех возможных значения.
   * @param state basic values / базовые значения
   * @returns current instance / текущий экземпляр
   */
  protected makeValueAll(state = this.states): this {
    state?.forEach(({
      index,
      item,
      state
    }) => {
      if (index in this.data) {
        const value = this.toValue(item?.value)
        this.data?.[index]?.valueAll.push(...value)

        if (state && value.indexOf(true) !== -1) {
          this.makeValueAll(state)
        }
      }
    })

    return this
  }

  /**
   * Updates values by removing duplicates and updating the style property value.
   *
   * Обновляет значения, удаляя все повторы и обновляя значения свойства style.
   * @returns current instance / текущий экземпляр
   */
  protected makeValueUnique(): this {
    forEach(this.data, (property) => {
      property.valueAll = uniqueArray(property.valueAll)

      if (!isFilled(property.value)) {
        property.value = [true]
      }

      if (!isFilled(property.valueAll)) {
        property.valueAll = [true]
      }
    })

    return this
  }

  /**
   * Updates values in a map.
   *
   * Обновляет значения в карте.
   * @param states basic values / базовые значения
   * @param parent parent state items list / родительский список элементов состояния
   * @returns current instance / текущий экземпляр
   */
  protected makeValueState(
    states = this.states,
    parent?: DesignStructureItem['state']
  ): this {
    states?.forEach(({
      index,
      item,
      state
    }) => {
      const structure = this.data[index]

      if (structure) {
        if (parent) {
          const value: DesignStructureItemSub = {
            name: structure.name,
            classBinding: item[PropertyKey.classBinding],
            index,
            value: this.toValue(item.value),
            state: []
          }

          parent.push(value)
          this.makeValueState(state, value.state)

          if (
            value.state.length > 0
            && value.value.length === 0
          ) {
            value.value.push(true)
          }
        } else {
          this.makeValueState(state, this.data[index]?.state)
        }
      }
    })

    return this
  }

  /**
   * Returns a formatted string with the property name.
   *
   * Возвращает отформатированную строку с названием свойства.
   * @param item object for checking / объект для проверки
   * @param index property identifier / идентификатор свойства
   * @returns camelCase property name / имя свойства в camelCase
   */
  protected toName(item: PropertyItem, index: string): string {
    const prop = item?.[PropertyKey.prop]

    return toCamelCase(
      (typeof prop === 'string' && prop)
      || item?.[PropertyKey.rename]
      || item?.[PropertyKey.index]
      || index
    )
  }

  /**
   * Returns all available values.
   *
   * Возвращает все доступные значения.
   * @param properties array with all property records / массив со всеми записями свойств
   * @returns array of resolved property values / массив разрешенных значений свойства
   */
  protected toValue(properties?: PropertyItem['value']): DesignStructureItem['value'] {
    if (
      isFilled(properties)
      && isObjectNotArray(properties)
    ) {
      const value: DesignStructureItem['value'] = []
      let isTrue = false

      forEach(properties, (item, name) => {
        if (
          !(name in this.data)
          || item?.[PropertyKey.prop]
        ) {
          if (item?.[PropertyKey.variable] === PropertyType.state) {
            value.push(name)
          } else {
            isTrue = true
          }
        }
      })

      if (isTrue) {
        value.push(true)
      }

      return value
    }

    return [true]
  }
}

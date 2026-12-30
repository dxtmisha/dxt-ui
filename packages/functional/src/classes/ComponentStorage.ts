import type { Component, VNode } from 'vue'
import type { ItemList } from '@dxtmisha/functional-basic'

import { ComponentStorageInstance } from './ComponentStorageInstance'

import type {
  RawChildren,
  RawSlots
} from '../types/refTypes'
import type {
  ComponentStorageComponent,
  ComponentStorageList,
  ComponentStorageReturn
} from '../types/componentStorageTypes'

/**
 * Static facade for storing and resolving Vue components with default properties.
 * Uses a single shared `ComponentStorageInstance` across the entire runtime (including SSR).
 *
 * Статический фасад для хранения и получения Vue компонентов со свойствами по умолчанию.
 * Использует единый общий экземпляр `ComponentStorageInstance` для всего процесса (включая SSR).
 */
export class ComponentStorage {
  /** Shared component storage instance across the runtime / Общий экземпляр хранилища компонентов для всего процесса */
  protected static item?: ComponentStorageInstance

  /**
   * Checks if a component with the specified name is registered in the storage.
   *
   * Проверяет, зарегистрирован ли в хранилище компонент с указанным именем.
   * @param name component name / название компонента
   * @returns true if the component exists / true, если компонент существует
   */
  static has(name: string): boolean {
    return this.getItem().has(name)
  }

  /**
   * Retrieves a registered component by name and merges its default properties with the passed properties.
   *
   * Получает зарегистрированный компонент по имени и объединяет его свойства по умолчанию с переданными свойствами.
   * @param name component name / название компонента
   * @param props additional properties to merge with defaults / дополнительные свойства для объединения со свойствами по умолчанию
   * @returns component with merged properties or undefined if not found / компонент с объединёнными свойствами или undefined, если не найден
   */
  static get<
    C extends Component = Component,
    P extends ItemList = ItemList
  >(
    name: string,
    props?: P
  ): ComponentStorageReturn<C, P> | undefined {
    return this.getItem().get<C, P>(name, props)
  }

  /**
   * Retrieves only the resolved Vue component registered under the given name.
   *
   * Возвращает только разрешённый Vue компонент, зарегистрированный под указанным именем.
   * @param name component name / название компонента
   * @returns resolved Vue component or undefined if not found / разрешённый Vue компонент или undefined, если не найден
   */
  static getComponent<
    C extends Component = Component
  >(
    name: string
  ): C | undefined {
    return this.getItem().getComponent<C>(name)
  }

  /**
   * Returns the shared `ComponentStorageInstance` instance.
   *
   * Возвращает общий экземпляр `ComponentStorageInstance`.
   * @returns shared ComponentStorageInstance / общий экземпляр ComponentStorageInstance
   */
  static getItem(): ComponentStorageInstance {
    if (!this.item) {
      this.item = new ComponentStorageInstance()
    }

    return this.item
  }

  /**
   * Registers a Vue component or lazy resolver function with optional default properties in the storage.
   *
   * Регистрирует Vue компонент или функцию ленивого получения с необязательными свойствами по умолчанию в хранилище.
   * @param name component name / название компонента
   * @param component Vue component or lazy resolver function / Vue компонент или функция ленивого получения компонента
   * @param props default properties for the component / свойства по умолчанию для компонента
   */
  static add<
    C extends Component = Component,
    P extends ItemList = ItemList
  >(
    name: string,
    component: ComponentStorageComponent<C>,
    props?: P
  ): void {
    this.getItem().add(name, component, props)
  }

  /**
   * Registers a list of Vue components with their default properties in the storage.
   *
   * Регистрирует список Vue компонентов с их свойствами по умолчанию в хранилище.
   * @param list list of component registration items / список элементов регистрации компонентов
   */
  static addList(list: ComponentStorageList): void {
    this.getItem().addList(list)
  }

  /**
   * Returns a render function that renders the registered component by name with merged properties and children.
   *
   * Возвращает функцию рендеринга, которая рендерит зарегистрированный компонент по имени с объединёнными свойствами и дочерними элементами.
   * @param name component name / название компонента
   * @param props additional properties to merge with defaults / дополнительные свойства для объединения со свойствами по умолчанию
   * @param children child content or slots / дочернее содержимое или слоты
   * @param index external identifier used for the automatic key / внешний идентификатор для автоматического ключа
   * @returns render function returning VNode or undefined if not found / функция рендеринга, возвращающая VNode или undefined, если компонент не найден
   */
  static render<
    C extends Component = Component,
    P extends ItemList = ItemList
  >(
    name: string,
    props?: P,
    children?: RawChildren | RawSlots,
    index?: string
  ): () => VNode | undefined {
    return this.getItem().render<C, P>(name, props, children, index)
  }
}

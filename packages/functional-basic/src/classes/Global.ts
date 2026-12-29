import { forOwn } from '../functions/forOwn'
import { getObjectNull } from '../functions/getObjectNull'

import { ServerStorage } from './ServerStorage'

/**
 * Static utility class for storing and retrieving application-wide global data.
 *
 * Статический служебный класс для хранения и получения глобальных данных приложения.
 */
export class Global {
  /**
   * Returns the value by its name, or `defaultValue` when the key is missing or `undefined`.
   *
   * Возвращает значение по его имени или `defaultValue`, если ключ отсутствует или равен `undefined`.
   * @param name property name / название свойства
   * @param defaultValue fallback value when the property is not set / значение по умолчанию, если свойство не задано
   * @returns property value or `defaultValue` / значение свойства или `defaultValue`
   */
  static get<R = unknown>(name: string): R | undefined
  static get<R = unknown, D = R>(
    name: string,
    defaultValue: D
  ): [D] extends [undefined] ? R | undefined : unknown extends R ? D : R
  static get<R = unknown, D = undefined>(
    name: string,
    defaultValue?: D
  ): [D] extends [undefined] ? R | undefined : unknown extends R ? D : R {
    const item = this.getItem()

    if (Object.hasOwn(item, name) && item[name] !== undefined) {
      return item[name] as [D] extends [undefined] ? R | undefined : unknown extends R ? D : R
    }

    return defaultValue as [D] extends [undefined] ? R | undefined : unknown extends R ? D : R
  }

  /**
   * Stores the first non-empty set of own, safe properties.
   *
   * Сохраняет первый непустой набор собственных безопасных свойств.
   * @param data global data / глобальные данные
   * @returns void / ничего не возвращает
   */
  static add(data: Record<string, unknown>): void {
    const dataStorage = this.getItem()

    if (Object.keys(dataStorage).length > 0) {
      return
    }

    const initialData = getObjectNull()

    forOwn(data, (value, name) => {
      initialData[name] = value
    })

    // A getter may initialize or reset storage while the data is copied. / Геттер может инициализировать или сбросить хранилище во время копирования данных.
    const currentStorage = this.getItem()

    if (Object.keys(currentStorage).length === 0) {
      Object.assign(currentStorage, initialData)
    }
  }

  /**
   * Returns the global data storage for the current context.
   *
   * Возвращает хранилище глобальных данных текущего контекста.
   * @returns global data storage / хранилище глобальных данных
   */
  protected static getItem(): Record<string, unknown> {
    return ServerStorage.get('__ui:global-instance__', getObjectNull)
  }
}

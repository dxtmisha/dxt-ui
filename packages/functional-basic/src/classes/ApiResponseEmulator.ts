import { hasKey } from '../functions/hasKey'
import { toArray } from '../functions/toArray'

import {
  API_RESPONSE_EMULATOR_DEFAULT,
  type ApiResponseEmulatorItem,
  type ApiResponseEmulatorList,
  type ApiResponseItem
} from '../types/apiTypes'

/**
 * Static registry of API response emulators used exclusively for testing.
 * Intentionally shared across SSR requests without per-request isolation.
 *
 * Статический реестр эмуляторов ответов API, используемый исключительно для тестирования.
 * Намеренно является общим для всех SSR-запросов без изоляции на уровне запроса.
 */
export class ApiResponseEmulator {
  /** Storage of registered API response emulators keyed by unique identifier / Хранилище зарегистрированных эмуляторов ответов API по уникальному идентификатору */
  protected static items: Map<string, ApiResponseEmulatorItem> = /* #__PURE__ */ new Map()

  /** Active response codes keyed by emulator identifier / Активные коды ответов по идентификатору эмулятора */
  protected static active: Map<string, string> = /* #__PURE__ */ new Map()

  /**
   * Checks whether at least one emulator is registered in the registry.
   *
   * Проверяет, зарегистрирован ли хотя бы один эмулятор в реестре.
   * @returns true if at least one emulator is registered / true, если зарегистрирован хотя бы один эмулятор
   */
  static isActive(): boolean {
    return this.items.size > 0
  }

  /**
   * Checks whether an emulator with the given identifier exists in the registry.
   *
   * Проверяет, существует ли эмулятор с указанным идентификатором в реестре.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @returns true if emulator exists / true, если эмулятор существует
   */
  static has(id: string): boolean {
    return this.items.has(id)
  }

  /**
   * Returns an emulator item by its unique identifier.
   *
   * Возвращает элемент эмулятора по его уникальному идентификатору.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @returns emulator item or undefined / элемент эмулятора или undefined
   */
  static get(id: string): ApiResponseEmulatorItem | undefined {
    return this.items.get(id)
  }

  /**
   * Returns a list of all registered emulator items.
   *
   * Возвращает список всех зарегистрированных элементов эмуляторов.
   * @returns list of emulator items / список элементов эмуляторов
   */
  static getList(): ApiResponseEmulatorList {
    return Array.from(this.items.values())
  }

  /**
   * Returns the active API response item for the given emulator identifier,
   * using the default response key when no active code is set.
   *
   * Возвращает активный элемент ответа API для указанного идентификатора эмулятора,
   * используя ключ ответа по умолчанию, если активный код не задан.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @returns active API response item or undefined / активный элемент ответа API или undefined
   */
  static getResponse(id: string): ApiResponseItem | undefined {
    const item = this.items.get(id)
    const code = this.getResponseCode(id)

    if (
      item
      && hasKey(item.responses, code)
    ) {
      return {
        ...item.emulator,
        response: item.responses[code]
      }
    }

    return undefined
  }

  /**
   * Returns the list of all currently active API response items,
   * including emulators with a default response configured.
   *
   * Возвращает список всех текущих активных элементов ответов API,
   * включая эмуляторы с заданным ответом по умолчанию.
   * @returns list of active API response items / список активных элементов ответов API
   */
  static getResponseList(): ApiResponseItem[] {
    const list: ApiResponseItem[] = []

    this.items.forEach((_, id) => {
      const responseItem = this.getResponse(id)

      if (responseItem) {
        list.push(responseItem)
      }
    })

    return list
  }

  /**
   * Selects the active response by emulator identifier and response code.
   * Passing undefined clears the active response override for the given identifier.
   *
   * Выбирает активный ответ по идентификатору эмулятора и коду ответа.
   * Передача undefined сбрасывает переопределение активного ответа для указанного идентификатора.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @param code response key from responses map / ключ ответа из словаря responses
   * @returns void / ничего не возвращает
   */
  static setResponse(id: string, code?: string): void {
    if (code === undefined) {
      this.active.delete(id)
    } else {
      this.active.set(id, code)
    }
  }

  /**
   * Adds one or more API response emulators to the registry.
   * If an emulator with the same identifier already exists, it is replaced.
   *
   * Добавляет один или несколько эмуляторов ответов API в реестр.
   * Если эмулятор с таким же идентификатором уже существует, он заменяется.
   * @param item emulator item or list of emulator items / элемент эмулятора или список элементов эмуляторов
   * @returns void / ничего не возвращает
   */
  static add(
    item: ApiResponseEmulatorItem | ApiResponseEmulatorList
  ): void {
    toArray(item).forEach((emulatorItem) => {
      this.items.set(emulatorItem.id, emulatorItem)
    })
  }

  /**
   * Removes an emulator and its active response selection from the registry by its unique identifier.
   *
   * Удаляет эмулятор и его выбранный активный ответ из реестра по уникальному идентификатору.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @returns void / ничего не возвращает
   */
  static remove(id: string): void {
    this.items.delete(id)
    this.active.delete(id)
  }

  /**
   * Clears all registered emulators and active response selections from the registry.
   *
   * Очищает все зарегистрированные эмуляторы и выбранные активные ответы из реестра.
   * @returns void / ничего не возвращает
   */
  static reset(): void {
    this.items.clear()
    this.active.clear()
  }

  /**
   * Returns the selected response code for the given emulator identifier,
   * or API_RESPONSE_EMULATOR_DEFAULT if no code is set.
   *
   * Возвращает выбранный код ответа для указанного идентификатора эмулятора
   * или API_RESPONSE_EMULATOR_DEFAULT, если код не задан.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @protected
   * @returns response code / код ответа
   */
  protected static getResponseCode(id: string): string {
    return this.active.get(id) ?? API_RESPONSE_EMULATOR_DEFAULT
  }
}

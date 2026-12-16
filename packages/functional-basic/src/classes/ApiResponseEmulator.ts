import { executeFunction } from '../functions/executeFunction'
import { forOwn } from '../functions/forOwn'
import { hasKey } from '../functions/hasKey'
import { isDomRuntime } from '../functions/isDomRuntime'
import { toArray } from '../functions/toArray'

import { Api } from './Api'
import { ErrorCenter } from './ErrorCenter'

import {
  API_RESPONSE_EMULATOR_DEFAULT,
  API_RESPONSE_EMULATOR_WINDOW_KEY,
  type ApiFetch,
  type ApiResponseEmulatorActiveMap,
  type ApiResponseEmulatorInfo,
  type ApiResponseEmulatorItem,
  type ApiResponseEmulatorList,
  type ApiResponseEmulatorResponses,
  type ApiResponseEmulatorStorageItem,
  type ApiResponseEmulatorWindow,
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
  protected static items: Map<string, ApiResponseEmulatorStorageItem> = /* #__PURE__ */ new Map()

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
   * Returns a JSON-serializable summary of a registered emulator by its unique identifier.
   *
   * Возвращает JSON-сериализуемую сводку зарегистрированного эмулятора по его уникальному идентификатору.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @returns emulator summary or undefined / сводка эмулятора или undefined
   */
  static getInfo(id: string): ApiResponseEmulatorInfo | undefined {
    const item = this.items.get(id)

    return item ? this.toInfo(item) : undefined
  }

  /**
   * Returns JSON-serializable summaries of all registered emulators,
   * including their identifiers, names, descriptions, endpoints, active codes, and available response codes.
   *
   * Возвращает JSON-сериализуемые сводки всех зарегистрированных эмуляторов,
   * включая идентификаторы, названия, описания, пути, активные коды и доступные коды ответов.
   * @returns list of emulator summaries / список сводок эмуляторов
   */
  static getInfoList(): ApiResponseEmulatorInfo[] {
    return Array.from(this.items.values(), item => this.toInfo(item))
  }

  /**
   * Returns the API response item for the given emulator identifier,
   * with a lazy response function that resolves the active or default response code.
   *
   * Возвращает элемент ответа API для указанного идентификатора эмулятора
   * с функцией ответа, вычисляющей активный код ответа или код по умолчанию.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @returns API response item or undefined / элемент ответа API или undefined
   */
  static getResponse(id: string): ApiResponseItem | undefined {
    return this.items.get(id)?.emulator
  }

  /**
   * Returns the list of all registered API response items.
   *
   * Возвращает список всех зарегистрированных элементов ответов API.
   * @returns list of API response items / список элементов ответов API
   */
  static getResponseList(): ApiResponseItem[] {
    return Array.from(this.items.values(), item => item.emulator)
  }

  /**
   * Selects the active response by emulator identifier and response code.
   * Passing undefined clears the active response override for the given identifier.
   * Reports an error via ErrorCenter and returns false if the emulator or response code does not exist.
   *
   * Выбирает активный ответ по идентификатору эмулятора и коду ответа.
   * Передача undefined сбрасывает переопределение активного ответа для указанного идентификатора.
   * Сообщает об ошибке через ErrorCenter и возвращает false, если эмулятор или код ответа не найдены.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @param code response key from responses map / ключ ответа из словаря responses
   * @returns true if active response was updated / true, если активный ответ был обновлён
   */
  static setResponse(id: string, code?: string): boolean {
    const item = this.items.get(id)

    if (!item) {
      this.reportError(
        'emulatorNotFound',
        `Response emulator "${id}" is not registered`,
        { id, code }
      )
      return false
    }

    if (code === undefined) {
      this.active.delete(id)
      return true
    }

    if (!hasKey(item.responses, code)) {
      const codes = Object.keys(item.responses)

      this.reportError(
        'codeNotFound',
        `Response code "${code}" is not found in emulator "${id}". Available codes: ${codes.join(', ')}`,
        { id, code, codes }
      )
      return false
    }

    this.active.set(id, code)
    return true
  }

  /**
   * Selects active response codes for multiple emulators at once.
   * Passing undefined as a value resets the active override for that emulator.
   *
   * Выбирает активные коды ответов сразу для нескольких эмуляторов.
   * Передача undefined в качестве значения сбрасывает переопределение для соответствующего эмулятора.
   * @param responses map of emulator identifiers to response codes / словарь идентификаторов эмуляторов и кодов ответов
   * @returns true if all entries were updated successfully / true, если все записи успешно обновлены
   */
  static setResponses(responses: ApiResponseEmulatorActiveMap): boolean {
    let success = true

    forOwn(responses, (code, id) => {
      if (!this.setResponse(id, code)) {
        success = false
      }
    })

    return success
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
      this.addItem(emulatorItem)
    })
  }

  /**
   * Adds or overrides a single named response for an existing emulator
   * and immediately sets it as the active response code.
   * Reports an error via ErrorCenter and returns false if the emulator does not exist.
   *
   * Добавляет или перезаписывает один именованный ответ для существующего эмулятора
   * и сразу устанавливает его в качестве активного кода ответа.
   * Сообщает об ошибке через ErrorCenter и возвращает false, если эмулятор не найден.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @param code response key to add and activate / ключ ответа для добавления и активации
   * @param response static response or factory function / статический ответ или функция-фабрика
   * @returns true if response was added and activated / true, если ответ добавлен и активирован
   */
  static addResponse(
    id: string,
    code: string,
    response: ApiResponseItem['response']
  ): boolean {
    if (this.addResponses(id, { [code]: response })) {
      return this.setResponse(id, code)
    }

    return false
  }

  /**
   * Adds or overrides named responses for an existing emulator by its unique identifier.
   * Reports an error via ErrorCenter and returns false if the emulator does not exist.
   *
   * Добавляет или перезаписывает именованные ответы для существующего эмулятора по его уникальному идентификатору.
   * Сообщает об ошибке через ErrorCenter и возвращает false, если эмулятор не найден.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @param responses map of named responses to add / словарь именованных ответов для добавления
   * @returns true if responses were added / true, если ответы были добавлены
   */
  static addResponses(
    id: string,
    responses: ApiResponseEmulatorResponses
  ): boolean {
    const item = this.items.get(id)

    if (!item) {
      this.reportError(
        'emulatorNotFound',
        `Response emulator "${id}" is not registered`,
        { id }
      )
      return false
    }

    item.responses = {
      ...item.responses,
      ...responses
    }

    return true
  }

  /**
   * Removes an emulator and its active response selection from the registry by its unique identifier.
   *
   * Удаляет эмулятор и его выбранный активный ответ из реестра по уникальному идентификатору.
   * @param id unique emulator identifier / уникальный идентификатор эмулятора
   * @returns true if emulator existed and was removed / true, если эмулятор существовал и был удалён
   */
  static remove(id: string): boolean {
    const item = this.items.get(id)

    this.active.delete(id)

    if (item) {
      Api.getResponse().remove(item.emulator)
      this.items.delete(id)
      return true
    }

    return false
  }

  /**
   * Clears all registered emulators and active response selections from the registry.
   *
   * Очищает все зарегистрированные эмуляторы и выбранные активные ответы из реестра.
   * @returns void / ничего не возвращает
   */
  static reset(): void {
    if (this.items.size > 0) {
      Api.getResponse().remove(this.getResponseList())
      this.items.clear()
    }

    this.active.clear()
  }

  /**
   * Clears all active response code overrides while keeping registered emulators intact.
   *
   * Сбрасывает все переопределения активных кодов ответов, сохраняя зарегистрированные эмуляторы.
   * @returns void / ничего не возвращает
   */
  static resetActive(): void {
    this.active.clear()
  }

  /**
   * Registers emulator control methods on the global window object in DOM runtimes.
   *
   * Регистрирует методы управления эмулятором в глобальном объекте window в DOM-среде.
   * @param key property name on window / имя свойства в объекте window
   * @returns void / ничего не возвращает
   */
  static registerWindow(
    key: string = API_RESPONSE_EMULATOR_WINDOW_KEY
  ): void {
    if (
      isDomRuntime()
      && key
    ) {
      const windowRecord = window as unknown as Record<string, ApiResponseEmulatorWindow>

      windowRecord[key] = {
        getInfo: (id: string) => this.getInfo(id),
        getInfoList: () => this.getInfoList(),
        setResponse: (id: string, code?: string) => this.setResponse(id, code),
        setResponses: (responses: ApiResponseEmulatorActiveMap) => this.setResponses(responses),
        addResponse: (
          id: string,
          code: string,
          response: ApiResponseItem['response']
        ) => this.addResponse(id, code, response),
        addResponses: (
          id: string,
          responses: ApiResponseEmulatorResponses
        ) => this.addResponses(id, responses),
        resetActive: () => this.resetActive()
      }
    }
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

  /**
   * Returns the evaluated response value for the given emulator item
   * using its active response code or the default key.
   * Returns an error response object if the response code is not defined.
   *
   * Возвращает вычисленное значение ответа для указанного элемента эмулятора
   * по его активному коду ответа или ключу по умолчанию.
   * Возвращает объект ответа с ошибкой, если код ответа не задан.
   * @param item emulator item / элемент эмулятора
   * @param request request data / данные запроса
   * @protected
   * @returns response value or error response / значение ответа или ответ с ошибкой
   */
  protected static getResponseValue(
    item: ApiResponseEmulatorItem,
    request?: ApiFetch['request']
  ): ApiResponseItem['response'] {
    const code = this.getResponseCode(item.id)

    if (hasKey(item.responses, code)) {
      return executeFunction(item.responses[code], request)
    }

    const message = `Response emulator "${item.id}" does not have response code "${code}"`

    return {
      success: false,
      status: 'error',
      code,
      message,
      error: {
        code,
        message
      }
    }
  }

  /**
   * Adds a single API response emulator to the registry and registers it in ApiResponse.
   * Always enables devMode on ApiResponse so repeated and mutating requests are intercepted.
   * Defaults `emulator.request` to `'*any'` when omitted so requests with any parameters are matched.
   * If an emulator with the same identifier already exists, it is replaced.
   *
   * Добавляет один эмулятор ответов API в реестр и регистрирует его в ApiResponse.
   * Всегда включает devMode у ApiResponse для перехвата повторных и изменяющих запросов.
   * Устанавливает `emulator.request` по умолчанию в `'*any'`, если оно не указано, чтобы перехватывать запросы с любыми параметрами.
   * Если эмулятор с таким же идентификатором уже существует, он заменяется.
   * @param item emulator item / элемент эмулятора
   * @protected
   * @returns void / ничего не возвращает
   */
  protected static addItem(item: ApiResponseEmulatorItem): void {
    const apiResponse = Api.getResponse()
    const previous = this.items.get(item.id)

    apiResponse.setDevMode(true)

    if (previous) {
      apiResponse.remove(previous.emulator)
    }

    const storageItem: ApiResponseEmulatorStorageItem = {
      ...item,
      responses: {
        ...item.responses
      },
      emulator: {
        ...item.emulator,
        request: item.emulator.request ?? '*any',
        response: (request?: ApiFetch['request']) => this.getResponseValue(storageItem, request)
      }
    }

    this.items.set(item.id, storageItem)
    apiResponse.add(storageItem.emulator)
  }

  /**
   * Reports an emulator configuration or lookup error through ErrorCenter.
   *
   * Сообщает об ошибке конфигурации или поиска эмулятора через ErrorCenter.
   * @param code error code / код ошибки
   * @param message descriptive error message / описательное сообщение об ошибке
   * @param details additional error context / дополнительный контекст ошибки
   * @protected
   * @returns void / ничего не возвращает
   */
  protected static reportError(
    code: string,
    message: string,
    details?: unknown
  ): void {
    ErrorCenter.on({
      group: 'api-response-emulator',
      code,
      message,
      details
    })
  }

  /**
   * Converts a stored emulator item into a JSON-serializable summary object.
   *
   * Преобразует сохранённый элемент эмулятора в JSON-сериализуемую сводку.
   * @param item stored emulator item / сохранённый элемент эмулятора
   * @protected
   * @returns serializable emulator summary / сериализуемая сводка эмулятора
   */
  protected static toInfo(item: ApiResponseEmulatorStorageItem): ApiResponseEmulatorInfo {
    return {
      id: item.id,
      ...(item.name !== undefined ? { name: item.name } : {}),
      ...(item.description !== undefined ? { description: item.description } : {}),
      path: item.emulator.path instanceof RegExp
        ? item.emulator.path.toString()
        : item.emulator.path,
      method: item.emulator.method,
      activeCode: this.getResponseCode(item.id),
      codes: Object.keys(item.responses)
    }
  }
}

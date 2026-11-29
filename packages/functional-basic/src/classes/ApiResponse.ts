// ai-none

import { executeFunction } from '../functions/executeFunction'
import { executePromise } from '../functions/executePromise'
import { inArray } from '../functions/inArray'
import { isDomRuntime } from '../functions/isDomRuntime'
import { isFilled } from '../functions/isFilled'
import { isFunction } from '../functions/isFunction'
import { isObjectNotArray } from '../functions/isObjectNotArray'
import { random } from '../functions/random'
import { toArray } from '../functions/toArray'

import { type ApiDefault } from './ApiDefault'
import { ApiResponseEmulator } from './ApiResponseEmulator'
import { Loading } from './Loading'

import {
  type ApiFetch,
  type ApiMethod,
  ApiMethodItem,
  type ApiResponseItem
} from '../types/apiTypes'

/** CSS class added to document.body during response emulation / CSS-класс, добавляемый к document.body во время эмуляции ответа */
const CLASS_RESPONSE_LOADING = 'd-response-loading'

/** Maximum emulated network lag in milliseconds / Максимальная эмулируемая задержка сети в миллисекундах */
const MAX_EMULATOR_LAG = 2000

/** Delay before removing response loading CSS class in milliseconds / Задержка перед удалением CSS-класса загрузки ответа в миллисекундах */
const RESPONSE_LOADING_TIMEOUT = 2400

/**
 * Class for working with API responses.
 *
 * Класс для работы с ответами API.
 */
export class ApiResponse {
  /** List of first-time API requests / Список первичных API запросов */
  protected readonly first: ApiResponseItem[] = []

  /** Cached responses / Кешированные ответы */
  protected readonly response: ApiResponseItem[] = []

  /** Loading instance / Экземпляр загрузки */
  protected loading?: ReturnType<typeof setTimeout>

  /** Developer mode flag / Флаг режима разработчика */
  protected devMode: boolean = false

  /**
   * Constructor for ApiResponse.
   *
   * Конструктор для ApiResponse.
   * @param requestDefault default request class / класс запросов по умолчанию
   */
  constructor(
    protected readonly requestDefault: ApiDefault
  ) {
  }

  /**
   * Checks if there is a global cached request, if there is, returns it.
   *
   * Проверяет, есть ли глобальный кешированный запрос, если есть, возвращает его.
   * @param path link to the request / ссылка на запрос
   * @param method request method / метод запроса
   * @param request data for the request / данные для запроса
   * @param devMode optional developer mode flag / необязательный флаг режима разработчика
   * @param toData response unwrapping mode / режим разворачивания ответа
   * @param staticOnly leave a matching response factory for asynchronous execution / оставить найденную фабрику ответа для асинхронного выполнения
   * @returns cached response item or undefined / кешированный элемент ответа или undefined
   */
  get(
    path: string = '',
    method: ApiMethod,
    request?: ApiFetch['request'],
    devMode?: boolean,
    toData?: boolean,
    staticOnly: boolean = false
  ): ApiResponseItem | undefined {
    return this.getEmulator(path, method, request, devMode, toData, staticOnly)
      ?? this.getByResponse(path, method, request, devMode, toData, staticOnly)
  }

  /**
   * Returns a list of cached API responses (excluding global responses).
   *
   * Возвращает список кешированных ответов API (исключая глобальные ответы).
   * @returns list of cached API responses / список кешированных ответов API
   */
  getList(): (ApiResponseItem & Record<string, unknown>)[] {
    return this.response.filter(item => item.isForGlobal !== true)
  }

  /**
   * Sets developer mode.
   *
   * Устанавливает режим разработчика.
   * @param devMode is it developer mode / является ли режим разработчика
   * @returns this instance for chaining / текущий экземпляр для цепочки вызовов
   */
  setDevMode(devMode: boolean): this {
    this.devMode = devMode
    return this
  }

  /**
   * Adds cached requests.
   *
   * Добавляет кешированные запросы.
   * @param response data for caching / данные для кеширования
   * @returns this instance for chaining / текущий экземпляр для цепочки вызовов
   */
  add(
    response: ApiResponseItem | ApiResponseItem[]
  ): this {
    this.response.push(...toArray(response))
    return this
  }

  /**
   * Removes cached requests by item reference in developer mode.
   *
   * Удаляет кешированные запросы по ссылке на элемент в режиме разработчика.
   * @param response item or list of items to remove / элемент или список элементов для удаления
   * @returns this instance for chaining / текущий экземпляр для цепочки вызовов
   */
  remove(
    response: ApiResponseItem | ApiResponseItem[]
  ): this {
    if (this.isDevMode()) {
      const items = toArray(response)

      for (let index = this.response.length - 1; index >= 0; index--) {
        if (inArray(items, this.response[index])) {
          this.response.splice(index, 1)
        }
      }
    }

    return this
  }

  /**
   * Executes the emulator if available.
   *
   * Выполняет эмулятор, если доступно.
   * @param apiFetch fetch configuration / конфигурация запроса
   * @returns emulated response or undefined / эмулированный ответ или undefined
   */
  async emulator<T = unknown>(apiFetch: ApiFetch): Promise<T | undefined> {
    const readData = this.readData(apiFetch)

    if (readData) {
      const {
        path = '',
        devMode = false
      } = apiFetch

      const read = await this.fetch<T>(
        readData.response,
        readData.request
      )

      if (this.isDevMode(devMode)) {
        console.warn('Response data:', path, readData.request, read)
      }

      return read
    }

    return undefined
  }

  /**
   * Returns a static emulated response synchronously. Response factories are reserved for emulator().
   *
   * Синхронно возвращает статический эмулированный ответ. Фабрики ответов выполняются через emulator().
   * @param apiFetch fetch configuration / конфигурация запроса
   * @returns emulated response or undefined / эмулированный ответ или undefined
   */
  emulatorAsync<T = unknown>(apiFetch: ApiFetch): T | undefined {
    const read = this.readData(apiFetch, true)

    if (read) {
      return this.fetchAsync<T>(read.response)
    }

    return undefined
  }

  /**
   * Checks if it is developer mode.
   *
   * Проверяет, является ли режимом разработчика.
   * @param devMode is it developer mode / является ли режим разработчика
   * @returns true if in dev mode / true, если в режиме разработчика
   */
  protected isDevMode(devMode?: boolean): boolean {
    return devMode || this.devMode
  }

  /**
   * Checks if the cached item is disabled.
   *
   * Проверяет, отключен ли кешированный элемент.
   * @param item cached item / кешированный элемент
   * @returns true if item is disabled / true, если элемент отключен
   */
  protected isDisable(item: ApiResponseItem): boolean {
    return Boolean(executeFunction(item.disable))
  }

  /**
   * Checks if this is the first request.
   *
   * Проверяет, является ли это первым запросом.
   * @param item cached item / кешированный элемент
   * @param devMode is it developer mode / является ли режим разработчика
   * @returns true if this is the first request / true, если это первый запрос
   */
  protected isFirst(
    item: ApiResponseItem,
    devMode?: boolean
  ): boolean {
    return this.first.indexOf(item) === -1
      || this.isDevMode(devMode)
  }

  /**
   * Checks if the path matches the cached one.
   *
   * Проверяет, совпадает ли путь с кешированным.
   * @param item cached item / кешированный элемент
   * @param path request path / путь запроса
   * @returns true if paths match / true, если пути совпадают
   */
  protected isPath(
    item: ApiResponseItem,
    path: string
  ): boolean {
    return path === item.path
      || Boolean(
        item.path instanceof RegExp
        && item.path.test(path)
      )
  }

  /**
   * Checks if the request matches the cached one.
   *
   * Проверяет, совпадает ли запрос с кешированным.
   * @param item cached item / кешированный элемент
   * @param request request data / данные запроса
   * @returns true if requests match / true, если запросы совпадают
   */
  protected isResponse(
    item: ApiResponseItem,
    request?: ApiFetch['request']
  ): boolean {
    const requestItem = this.requestDefault.request(item.request)

    if (
      request === requestItem
      || '*any' === requestItem
    ) {
      return true
    }

    if (
      isFilled(request)
      && isFilled(requestItem)
      && isObjectNotArray(request)
      && isObjectNotArray(requestItem)
      && !(request instanceof FormData)
      && !(requestItem instanceof FormData)
    ) {
      const entries = Object.entries(requestItem)

      return entries.length === Object.keys(request).length
        && entries.every(([key, value]) => value === request[key] || value === '*any')
    }

    return false
  }

  /**
   * Finds a matching item from the internal response list and marks it as used.
   *
   * Находит подходящий элемент из внутреннего списка ответов и отмечает его как использованный.
   * @param path link to the request / ссылка на запрос
   * @param method request method / метод запроса
   * @param request data for the request / данные для запроса
   * @param devMode optional developer mode flag / необязательный флаг режима разработчика
   * @param toData response unwrapping mode / режим разворачивания ответа
   * @param staticOnly leave a matching response factory for asynchronous execution / оставить найденную фабрику ответа для асинхронного выполнения
   * @returns matched response item or undefined / найденный элемент ответа или undefined
   */
  protected getByResponse(
    path: string = '',
    method: ApiMethod,
    request?: ApiFetch['request'],
    devMode?: boolean,
    toData?: boolean,
    staticOnly: boolean = false
  ): ApiResponseItem | undefined {
    const item = this.findItem(
      this.response,
      path,
      method,
      request,
      toData,
      true,
      devMode
    )

    if (
      !item
      || (
        staticOnly
        && isFunction(item.response)
      )
    ) {
      return undefined
    }

    if (this.isDevMode(devMode)) {
      console.warn(`Response type: ${item.path}`)
    }

    this.first.push(item)
    return item
  }

  /**
   * Finds a matching active response item from ApiResponseEmulator.
   *
   * Находит подходящий активный элемент ответа из ApiResponseEmulator.
   * @param path link to the request / ссылка на запрос
   * @param method request method / метод запроса
   * @param request data for the request / данные для запроса
   * @param devMode optional developer mode flag / необязательный флаг режима разработчика
   * @param toData response unwrapping mode / режим разворачивания ответа
   * @param staticOnly leave a matching response factory for asynchronous execution / оставить найденную фабрику ответа для асинхронного выполнения
   * @returns matched emulator response item or undefined / найденный элемент ответа эмулятора или undefined
   */
  protected getEmulator(
    path: string = '',
    method: ApiMethod,
    request?: ApiFetch['request'],
    devMode?: boolean,
    toData?: boolean,
    staticOnly: boolean = false
  ): ApiResponseItem | undefined {
    if (!ApiResponseEmulator.isActive()) {
      return undefined
    }

    const item = this.findItem(
      ApiResponseEmulator.getResponseList(),
      path,
      method,
      request,
      toData
    )

    if (
      !item
      || (
        staticOnly
        && isFunction(item.response)
      )
    ) {
      return undefined
    }

    if (this.isDevMode(devMode)) {
      console.warn(`Response type: ${item.path}`)
    }

    return item
  }

  /**
   * Emulates an execution request (internal fetch).
   *
   * Эмулирует запрос выполнения (внутренний fetch).
   * @param response response item for emulation / элемент ответа для эмуляции
   * @param request data for the request / данные для запроса
   * @returns Promise with emulated response data / Promise с эмулированными данными ответа
   */
  protected fetch<T>(
    response: ApiResponseItem,
    request?: ApiFetch['request']
  ): Promise<T> {
    this.startResponseLoading()

    return new Promise((resolve, reject) => {
      executePromise<T>(() => {
        const value = response.response

        if (isFunction(value)) {
          return Reflect.apply(value, response, [request])
        }

        return value
      }).then((data) => {
        if (response.lag) {
          Loading.show()

          setTimeout(() => {
            this.stopResponseLoading()

            resolve(data)
            Loading.hide()
          }, random(0, MAX_EMULATOR_LAG))
        } else {
          this.stopResponseLoading()
          resolve(data)
        }
      }).catch((error) => {
        this.stopResponseLoading()
        reject(error)
      })
    })
  }

  /**
   * Emulates an execution request synchronously (internal fetch).
   *
   * Эмулирует запрос выполнения синхронно (внутренний fetch).
   * @param response response item for emulation / элемент ответа для эмуляции
   * @returns emulated response data / эмулированные данные ответа
   */
  protected fetchAsync<T>(response: ApiResponseItem): T {
    return response.response
  }

  /**
   * Finds the first matching response item in the provided list.
   *
   * Находит первый подходящий элемент ответа в переданном списке.
   * @param list list of response items to search / список элементов ответов для поиска
   * @param path link to the request / ссылка на запрос
   * @param method request method / метод запроса
   * @param request data for the request / данные для запроса
   * @param toData response unwrapping mode / режим разворачивания ответа
   * @param checkFirst whether to check single-use first-request tracking / проверять ли однократное использование запроса
   * @param devMode optional developer mode flag / необязательный флаг режима разработчика
   * @returns matched response item or undefined / найденный элемент ответа или undefined
   */
  protected findItem(
    list: ApiResponseItem[],
    path: string,
    method: ApiMethod,
    request?: ApiFetch['request'],
    toData?: boolean,
    checkFirst: boolean = false,
    devMode?: boolean
  ): ApiResponseItem | undefined {
    return list.find(item =>
      !this.isDisable(item)
      && this.isPath(item, path)
      && method === item.method
      && (
        toData === undefined
        || item.toData === undefined
        || item.toData === toData
      )
      && (!checkFirst || this.isFirst(item, devMode))
      && this.isResponse(item, request))
  }

  /**
   * Reads cached data configuration.
   *
   * Считывает конфигурацию кешированных данных.
   * @param apiFetch fetch configuration / конфигурация запроса
   * @param staticOnly leave a matching response factory for asynchronous execution / оставить найденную фабрику ответа для асинхронного выполнения
   * @returns object with response and request data or undefined / объект с данными ответа и запроса или undefined
   */
  protected readData(apiFetch: ApiFetch, staticOnly: boolean = false): {
    response: ApiResponseItem
    request: ApiFetch['request']
  } | undefined {
    const isEmulatorActive = ApiResponseEmulator.isActive()

    if (
      !isEmulatorActive
      && !isDomRuntime()
    ) {
      return undefined
    }

    const {
      path = '',
      method = ApiMethodItem.get,
      global = method === ApiMethodItem.get,
      toData = true,
      devMode = false
    } = apiFetch
    const request: ApiFetch['request'] = this.requestDefault.request(apiFetch.request)

    if (isEmulatorActive) {
      const response = this.getEmulator(path, method, request, devMode, toData, staticOnly)

      if (response) {
        return {
          response,
          request
        }
      }
    }

    if (
      isDomRuntime()
      && (
        global
        || this.isDevMode(devMode)
      )
    ) {
      const response = this.getByResponse(path, method, request, devMode, toData, staticOnly)

      if (response) {
        return {
          response,
          request
        }
      }
    }

    return undefined
  }

  /**
   * Enables loading for request emulation.
   *
   * Включает загрузку для эмуляции запроса.
   * @returns void / ничего не возвращает
   */
  protected startResponseLoading(): void {
    if (this.loading) {
      clearTimeout(this.loading)
    }

    if (isDomRuntime()) {
      document.body.classList.add(CLASS_RESPONSE_LOADING)
    }
  }

  /**
   * Disables loading for request emulation.
   *
   * Отключает загрузку для эмуляции запроса.
   * @returns void / ничего не возвращает
   */
  protected stopResponseLoading(): void {
    if (isDomRuntime()) {
      this.loading = setTimeout(() => {
        this.loading = undefined
        document.body.classList.remove(CLASS_RESPONSE_LOADING)
      }, RESPONSE_LOADING_TIMEOUT)
    }
  }
}

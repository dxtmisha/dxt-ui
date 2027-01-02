import { getRequestString } from '../functions/getRequestString'
import { isDomRuntime } from '../functions/isDomRuntime'
import { isFilled } from '../functions/isFilled'
import { isObject } from '../functions/isObject'
import { isOnLine } from '../functions/isOnLine'
import { isString } from '../functions/isString'
import { random } from '../functions/random'
import { sleep } from '../functions/sleep'

import { Geo } from './Geo'
import type { GeoInstance } from './GeoInstance'
import { Loading } from './Loading'
import { type LoadingInstance } from './LoadingInstance'
import { ErrorCenter } from './ErrorCenter'
import type { ErrorCenterInstance } from './ErrorCenterInstance'

import { ApiCache } from './ApiCache'
import { ApiDataReturn } from './ApiDataReturn'
import { ApiDefault } from './ApiDefault'
import { ApiError } from './ApiError'
import { type ApiErrorItem } from './ApiErrorItem'
import { ApiHeaders } from './ApiHeaders'
import { ApiHydration } from './ApiHydration'
import { ApiPreparation } from './ApiPreparation'
import { ApiResponse } from './ApiResponse'
import { ApiStatus } from './ApiStatus'
import { CookieStorage } from './CookieStorage'

import {
  type ApiDefaultValue,
  type ApiFetch,
  type ApiHeadersValue,
  type ApiMethod,
  ApiMethodItem,
  type ApiPreparationEnd
} from '../types/apiTypes'

/** Options for the API instance / Опции для экземпляра API */
export type ApiInstanceOptions = {
  /** Class for working with headers / Класс для работы с заголовками */
  headersClass?: typeof ApiHeaders
  /** Class for working with default request parameters / Класс для работы с параметрами запроса по умолчанию */
  requestDefaultClass?: typeof ApiDefault
  /** Class for working with status / Класс для работы со статусом */
  statusClass?: typeof ApiStatus
  /** Class for working with response / Класс для работы с ответом */
  responseClass?: typeof ApiResponse
  /** Class for working with preparation / Класс для работы с модификацией запроса */
  preparationClass?: typeof ApiPreparation
  /** Instance of loading handler / Экземпляр обработчика загрузки */
  loadingClass?: LoadingInstance
  /** Instance of error handler / Экземпляр обработчика ошибок */
  errorCenterClass?: ErrorCenterInstance
  /** Class for working with hydration / Класс для работы с гидратацией */
  hydrationClass?: typeof ApiHydration
  /** Wrapper function for requests / Функция-обертка для запросов */
  wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>
}

/**
 * Core class for managing HTTP requests using the Fetch API.
 *
 * Основной класс для управления HTTP-запросами через Fetch API.
 */
export class ApiInstance {
  /** Geo class instance / Экземпляр класса Geo */
  protected geo: GeoInstance

  /** Headers / Заголовки */
  protected headers: ApiHeaders

  /** Default request parameters / Параметры запроса по умолчанию */
  protected requestDefault: ApiDefault

  /** Status of the last request / Статус последнего запроса */
  protected status: ApiStatus

  /** Response handler / Обработчик ответа */
  protected response: ApiResponse

  /** Request modification handler / Обработчик модификации запроса */
  protected preparation: ApiPreparation

  /** Loading handler / Обработчик загрузки */
  protected loading: LoadingInstance

  /** Error handler / Обработчик ошибок */
  protected errorCenter: ErrorCenterInstance

  /** Hydration handler / Обработчик гидратации */
  protected hydration: ApiHydration

  /** Timeout for the request in milliseconds / Таймаут запроса в миллисекундах */
  protected timeout: number = 16000

  /** Base URL origin / Базовый origin URL */
  protected origin?: string

  /** Wrapper function for requests / Функция-обертка для запросов */
  protected wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>

  /**
   * Constructor for ApiInstance.
   *
   * Конструктор для ApiInstance.
   * @param url base path to the script / базовый путь к скрипту
   * @param options options for the API instance / опции для экземпляра API
   */
  constructor(
    protected url: string = '/api/',
    options: ApiInstanceOptions = {}
  ) {
    const {
      headersClass = ApiHeaders,
      requestDefaultClass = ApiDefault,
      statusClass = ApiStatus,
      responseClass = ApiResponse,
      preparationClass = ApiPreparation,
      loadingClass = Loading.getItem(),
      errorCenterClass = ErrorCenter.getItem(),
      hydrationClass = ApiHydration,
      wrapper
    } = options

    this.geo = Geo.getObject()
    this.headers = new headersClass()
    this.requestDefault = new requestDefaultClass()
    this.status = new statusClass()
    this.response = new responseClass(this.requestDefault)
    this.preparation = new preparationClass()
    this.loading = loadingClass
    this.errorCenter = errorCenterClass
    this.hydration = new hydrationClass()
    this.wrapper = wrapper

    this.hydration.initResponse(this.response)
  }

  /**
   * Checks if the server is running on localhost.
   *
   * Проверяет, работает ли сервер на localhost.
   * @returns true if server is localhost / true, если сервер является локальным
   */
  isLocalhost(): boolean {
    return isDomRuntime()
      && typeof location !== 'undefined'
      && location.hostname === 'localhost'
  }

  /**
   * Gets data for the request body.
   *
   * Получает данные для тела запроса.
   * @param request request data / данные запроса
   * @param method HTTP method / HTTP метод
   * @returns body data for non-GET requests or FormData / данные тела для не-GET запросов или FormData
   */
  getBody(
    request: ApiFetch['request'] = {},
    method: ApiMethod = ApiMethodItem.get
  ): string | FormData | undefined {
    if (typeof FormData !== 'undefined' && request instanceof FormData) {
      return request
    }

    if (
      method !== ApiMethodItem.get
      && isFilled(request)
    ) {
      if (isString(request)) {
        return request
      }

      return JSON.stringify(request)
    }

    return undefined
  }

  /**
   * Gets query string for GET method requests.
   *
   * Получает строку запроса для GET-методов.
   * @param request request data / данные запроса
   * @param path path to request / путь к запросу
   * @param method HTTP method / HTTP метод
   * @returns query string with prefix (? or &) / строка запроса с префиксом (? или &)
   */
  getBodyForGet(
    request: ApiFetch['request'],
    path: string = '',
    method: ApiMethod = ApiMethodItem.get
  ): string {
    if (method === ApiMethodItem.get) {
      const type = path.includes('?') ? '&' : '?'
      const isFormData = typeof FormData !== 'undefined' && request instanceof FormData
      const body = isObject(request) && !isFormData
        ? getRequestString(request)
        : (isString(request) ? request : '')

      if (isFilled(body)) {
        return `${type}${body}`
      }
    }

    return ''
  }

  /**
   * Gets the hydration handler.
   *
   * Получает обработчик гидратации.
   * @returns ApiHydration instance / экземпляр ApiHydration
   */
  getHydration(): ApiHydration {
    return this.hydration
  }

  /**
   * Returns a string representation of the hydration data for the client.
   *
   * Возвращает строковое представление данных гидратации для клиента.
   * @returns HTML script element string / строка HTML элемента script
   */
  getHydrationScript(): string {
    return this.hydration.toString()
  }

  /**
   * Gets the base origin URL combined with the API path.
   *
   * Получает базовый URL источника, объединенный с путем API.
   * @returns final base URL string / итоговая строка базового URL
   */
  getOrigin(): string {
    if (
      this.origin
      && /^\//.test(this.url)
    ) {
      return `${this.origin}${this.url}`
    }

    return this.url
  }

  /**
   * Gets the response handler.
   *
   * Получает обработчик ответа.
   * @returns ApiResponse instance / экземпляр ApiResponse
   */
  getResponse(): ApiResponse {
    return this.response
  }

  /**
   * Returns the status of the last request.
   *
   * Возвращает статус последнего запроса.
   * @returns ApiStatus instance / экземпляр ApiStatus
   */
  getStatus(): ApiStatus {
    return this.status
  }

  /**
   * Gets the full path to the request script.
   *
   * Получает полный путь к скрипту запроса.
   * @param path path to the script / путь к скрипту
   * @param api whether to prepend base API URL / нужно ли добавить базовый URL API
   * @returns full URL / полный URL
   */
  getUrl(path: string, api: boolean = true): string {
    return `${api ? this.getOrigin() : ''}${path}`
      .replace('{locale}', this.geo.getLocation())
      .replace('{country}', this.geo.getCountry())
      .replace('{language}', this.geo.getLanguage())
  }

  /**
   * Modifies the function to be called after the request.
   *
   * Изменяет функцию для вызова после запроса.
   * @param callback function to call after request / функция для вызова после запроса
   * @returns this instance / текущий экземпляр
   */
  setEnd(callback: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this {
    this.preparation.setEnd(callback)
    return this
  }

  /**
   * Modifies the default header data.
   *
   * Изменяет данные заголовка по умолчанию.
   * @param headers default headers / заголовки по умолчанию
   * @returns this instance / текущий экземпляр
   */
  setHeaders(headers: ApiHeadersValue): this {
    this.headers.set(headers)
    return this
  }

  /**
   * Changes the origin (protocol and domain) for the base URL.
   *
   * Изменяет источник (протокол и домен) для базового URL.
   * @param origin protocol and domain / протокол и домен
   * @returns this instance / текущий экземпляр
   */
  setOrigin(origin: string): this {
    this.origin = origin
    return this
  }

  /**
   * Modifies the function to be called before the request.
   *
   * Изменяет функцию для вызова перед запросом.
   * @param callback function to call before request / функция для вызова перед запросом
   * @returns this instance / текущий экземпляр
   */
  setPreparation(callback: (apiFetch: ApiFetch) => Promise<void>): this {
    this.preparation.set(callback)
    return this
  }

  /**
   * Modifies the default request data.
   *
   * Изменяет данные запроса по умолчанию.
   * @param request default request data / данные запроса по умолчанию
   * @returns this instance / текущий экземпляр
   */
  setRequestDefault(request: ApiDefaultValue): this {
    this.requestDefault.set(request)
    return this
  }

  /**
   * Changes the timeout for the request in milliseconds.
   *
   * Изменяет таймаут запроса в миллисекундах.
   * @param timeout timeout in milliseconds / таймаут в миллисекундах
   * @returns this instance / текущий экземпляр
   */
  setTimeout(timeout: number): this {
    this.timeout = timeout
    return this
  }

  /**
   * Changes the base path to the script.
   *
   * Изменяет базовый путь к скрипту.
   * @param url path to the script / путь к скрипту
   * @returns this instance / текущий экземпляр
   */
  setUrl(url: string): this {
    this.url = url
    return this
  }

  /**
   * Sets the wrapper function for requests.
   *
   * Устанавливает функцию-обертку для запросов.
   * @param wrapper wrapper function / функция-обертка
   * @returns this instance / текущий экземпляр
   */
  setWrapper(wrapper: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>): this {
    this.wrapper = wrapper
    return this
  }

  /**
   * Executes a request with the given path or configuration.
   *
   * Выполняет запрос с указанным путем или конфигурацией.
   * @param pathRequest path or configuration / путь или конфигурация запроса
   * @returns Promise with response data / Promise с данными ответа
   */
  async request<T = unknown>(pathRequest: string | ApiFetch): Promise<T> {
    const apiFetch = isString(pathRequest) ? { path: pathRequest } : pathRequest
    const wrapper = apiFetch.wrapper ?? this.wrapper

    if (wrapper) {
      return await wrapper<T>(
        () => this.fetch<T>(apiFetch),
        apiFetch
      )
    }

    return await this.fetch<T>(apiFetch)
  }

  /**
   * Sends a GET method request.
   *
   * Отправляет запрос метода GET.
   * @param request fetch configuration / конфигурация запроса
   * @returns Promise with response data / Promise с данными ответа
   */
  get<T = unknown>(request: ApiFetch): Promise<T> {
    return this.request({
      ...request,
      method: ApiMethodItem.get
    })
  }

  /**
   * Sends a POST method request.
   *
   * Отправляет запрос метода POST.
   * @param request fetch configuration / конфигурация запроса
   * @returns Promise with response data / Promise с данными ответа
   */
  post<T = unknown>(request: ApiFetch): Promise<T> {
    return this.request({
      ...request,
      method: ApiMethodItem.post
    })
  }

  /**
   * Sends a PUT method request.
   *
   * Отправляет запрос метода PUT.
   * @param request fetch configuration / конфигурация запроса
   * @returns Promise with response data / Promise с данными ответа
   */
  put<T = unknown>(request: ApiFetch): Promise<T> {
    return this.request({
      ...request,
      method: ApiMethodItem.put
    })
  }

  /**
   * Sends a PATCH method request.
   *
   * Отправляет запрос метода PATCH.
   * @param request fetch configuration / конфигурация запроса
   * @returns Promise with response data / Promise с данными ответа
   */
  patch<T = unknown>(request: ApiFetch): Promise<T> {
    return this.request({
      ...request,
      method: ApiMethodItem.patch
    })
  }

  /**
   * Sends a DELETE method request.
   *
   * Отправляет запрос метода DELETE.
   * @param request fetch configuration / конфигурация запроса
   * @returns Promise with response data / Promise с данными ответа
   */
  delete<T = unknown>(request: ApiFetch): Promise<T> {
    return this.request({
      ...request,
      method: ApiMethodItem.delete
    })
  }

  /**
   * Gets retry delay with jitter.
   *
   * Получает задержку повтора с джиттером.
   * @param retryCount count of retries / количество повторов
   * @param retryDelay base delay between retries / базовая задержка между повторами
   * @returns delay in milliseconds / задержка в миллисекундах
   */
  protected getRetryDelay(retryCount: number, retryDelay: number): number {
    return random(retryDelay, retryDelay + (retryCount * retryDelay))
  }

  /**
   * Execute API request with retry support.
   *
   * Выполнить запрос API с поддержкой повторов.
   * @param apiFetch fetch configuration / конфигурация запроса
   * @param retryCount current retry count / текущий счетчик повторов
   * @returns Promise with response data / Promise с данными ответа
   */
  protected async fetch<T = unknown>(
    apiFetch: ApiFetch,
    retryCount: number = 0
  ): Promise<T> {
    const {
      method = ApiMethodItem.get,
      api = true,
      path = '',
      hideError = false,
      hideLoading = false,
      retry = 0,
      retryDelay = 64,
      globalPreparation = true,
      globalEnd = true,
      initError = true,
      endResetLimit = 8
    } = apiFetch

    const pathToApi = this.getUrl(path, api)

    const emulator = await this.response.emulator<T>(apiFetch)

    if (emulator) {
      return emulator
    }

    const cache = await ApiCache.getByFetch<T>(apiFetch)

    if (cache) {
      this.hydration.toClient(apiFetch, cache)
      return cache
    }

    if (retryCount === 0) {
      this.status.reset()
    }

    const status = new ApiStatus()
    let dataReturn: ApiDataReturn<T>
    let dataError: ApiErrorItem | undefined

    if (!hideLoading) {
      this.loading.show()
    }

    try {
      await this.preparation.make(globalPreparation, apiFetch)

      const { query, timeoutId } = await this.makeQuery(apiFetch, pathToApi)

      if (timeoutId) {
        clearTimeout(timeoutId)
      }

      const end = await this.preparation.makeEnd(globalEnd, query, apiFetch)

      status.setStatus(query.status, query.statusText)
      this.status.setStatus(query.status, query.statusText)

      if (
        (end?.reset && retryCount < endResetLimit)
        || (query.status >= 400 && retryCount < retry)
      ) {
        await sleep(this.getRetryDelay(retryCount, retryDelay))

        if (!hideLoading) {
          this.loading.hide()
        }

        return this.fetch(apiFetch, retryCount + 1)
      }

      if (
        !hideError
        && query.status >= 400
      ) {
        if (initError) {
          dataError = await ApiError.getItem(method as ApiMethodItem, query)
        }

        this.makeErrorQuery(dataError ?? query)
      }

      dataReturn = new ApiDataReturn(apiFetch, query, end, dataError)
      await dataReturn.init()
    } catch (error) {
      if (!hideError) {
        this.makeError(error as Record<string, unknown> & { name: string })
      }

      status.setError(String(error))
      this.status.setError(String(error))

      if (!hideLoading) {
        this.loading.hide()
      }

      throw error
    }

    status.setLastResponse(dataReturn.getData())
    this.status.setLastResponse(dataReturn.getData())

    const responseData = dataReturn.getAndStatus(status)

    if (!hideLoading) {
      this.loading.hide()
    }

    this.hydration.toClient(apiFetch, responseData)
    await ApiCache.setByFetch(apiFetch, responseData)

    return responseData
  }

  /**
   * Initialize controller for request with timeout support.
   *
   * Инициализация контроллера для запроса с поддержкой таймаута.
   * @param apiFetch request options / опции запроса
   * @param fetchInit request initialization object / объект инициализации запроса
   * @returns timeout ID (from setTimeout) or undefined / ID таймера (от setTimeout) или undefined
   */
  protected initController(
    apiFetch: ApiFetch,
    fetchInit: RequestInit
  ): ReturnType<typeof setTimeout> | undefined {
    const {
      timeout = this.timeout,
      controller
    } = apiFetch

    if (
      timeout
      && !controller
      && typeof AbortSignal !== 'undefined'
      && typeof AbortSignal.timeout === 'function'
    ) {
      fetchInit.signal = AbortSignal.timeout(timeout)
      return undefined
    }

    if (
      !timeout
      && controller
    ) {
      fetchInit.signal = controller.signal
      return undefined
    }

    if (timeout) {
      const controllerFocus = controller ?? new AbortController()

      fetchInit.signal = controllerFocus.signal

      return setTimeout(() => {
        controllerFocus.abort(new DOMException('Timeout', 'TimeoutError'))
      }, timeout)
    }

    return undefined
  }

  /**
   * Processing an error.
   *
   * Обработка ошибки.
   * @param error error object / объект ошибки
   * @param group error group for error center (default: 'api') / группа ошибки для центра ошибок (по умолчанию: 'api')
   * @returns void / ничего не возвращает
   */
  protected makeError(
    error: (Record<string, unknown> & { name?: string }) | null | undefined,
    group: string = 'api'
  ): void {
    switch (error?.name) {
      case 'TimeoutError':
        this.errorCenter.on({ group, code: 'timeout', details: error })
        break
      case 'AbortError':
        break
      default:
        if (isOnLine()) {
          this.errorCenter.on({ group, code: 'unknown', details: error })
        } else {
          this.errorCenter.on({ group, code: 'offline', details: error })
        }
    }
  }

  /**
   * Processes an error response.
   *
   * Обрабатывает ошибку ответа.
   * @param error error details / данные ошибки
   * @returns void / ничего не возвращает
   */
  protected makeErrorQuery(error: ApiErrorItem | Response): void {
    const status = error instanceof Response
      ? error.status
      : error.getStatus()

    const code = (error instanceof Response
      ? error.status
      : error.getCode()) || status

    switch (status) {
      case 401:
        this.errorCenter.on({ group: 'api', code: 'unauthorized', details: error })
        break
      case 403:
        this.errorCenter.on({ group: 'api', code: 'forbidden', details: error })
        break
      case 404:
        this.errorCenter.on({ group: 'api', code: 'notFound', details: error })
        break
      case 500:
        this.errorCenter.on({ group: 'api', code: 'server', details: error })
        break
      default:
        this.errorCenter.on({
          group: 'api-server',
          code: String(code),
          details: error
        })
    }
  }

  /**
   * Executing the HTTP request.
   *
   * Выполнение HTTP-запроса.
   * @param apiFetch fetch configuration / конфигурация запроса
   * @param pathToApi base path to API / базовый путь к API
   * @returns object containing response and optional timeout ID / объект, содержащий ответ и опциональный ID таймера
   */
  protected async makeQuery(
    apiFetch: ApiFetch,
    pathToApi: string
  ): Promise<{ query: Response, timeoutId: ReturnType<typeof setTimeout> | undefined }> {
    const request: ApiFetch['request'] = this.requestDefault.request(apiFetch.request)
    const {
      pathFull = undefined,
      method = ApiMethodItem.get,
      headers = {},
      type = 'application/json;charset=UTF-8',
      init = {}
    } = apiFetch

    const pathFinal = pathFull ?? pathToApi
    const url = `${pathFinal}${this.getBodyForGet(request, pathFinal, method)}`
    const fetchHeaders = this.headers.getByRequest(apiFetch.request, headers, type)
    const fetchInit = {
      ...init,
      method,
      body: this.getBody(request, method)
    }

    if (fetchHeaders) {
      fetchInit.headers = {
        ...fetchHeaders,
        ...(init.headers ?? {})
      }
    }

    this.initSsrCookie(apiFetch, fetchInit)

    const timeoutId = this.initController(apiFetch, fetchInit)

    try {
      return {
        query: await fetch(url, fetchInit),
        timeoutId
      }
    } catch (error) {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }

      throw error
    }
  }

  /**
   * Adds the visitor's cookies to a server request, as the browser would do on its own.
   * Only requests to the own API are affected: a relative base URL without `pathFull`.
   * Cached requests are skipped, because their responses are shared between all visitors.
   *
   * Добавляет cookie посетителя в серверный запрос, как это сделал бы сам браузер.
   * Затрагиваются только запросы в свой API: относительный базовый URL без `pathFull`.
   * Кешируемые запросы пропускаются, так как их ответы общие для всех посетителей.
   * @param apiFetch fetch configuration / конфигурация запроса
   * @param fetchInit options of the request / опции запроса
   */
  protected initSsrCookie(
    apiFetch: ApiFetch,
    fetchInit: RequestInit
  ): void {
    const {
      ssrCookie = true,
      api = true,
      pathFull,
      cache
    } = apiFetch
    const headers = fetchInit.headers as Record<string, string> | undefined

    if (
      !ssrCookie
      || !api
      || pathFull !== undefined
      || cache
      || !headers
      || Object.keys(headers).some(name => name.toLowerCase() === 'cookie')
      || isDomRuntime()
      || !/^\//.test(this.url)
    ) {
      return
    }

    const cookie = CookieStorage.getRaw()

    if (cookie) {
      fetchInit.headers = { ...headers, cookie }
    }
  }
}

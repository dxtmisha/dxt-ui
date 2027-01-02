import type { ApiErrorItem } from '../classes/ApiErrorItem'

/**
 * Supported HTTP methods for API requests.
 * Поддерживаемые HTTP-методы для API-запросов.
 */
export enum ApiMethodItem {
  /**
   * HTTP DELETE — used to delete resources.
   * HTTP DELETE — используется для удаления ресурсов.
   */
  delete = 'DELETE',

  /**
   * HTTP GET — used to retrieve resources (no request body).
   * HTTP GET — используется для получения ресурсов (без тела запроса).
   */
  get = 'GET',

  /**
   * HTTP POST — used to create resources or send data.
   * HTTP POST — используется для создания ресурсов или отправки данных.
   */
  post = 'POST',

  /**
   * HTTP PUT — used to update/replace resources.
   * HTTP PUT — используется для обновления/замены ресурсов.
   */
  put = 'PUT',

  /**
   * HTTP PATCH — used to partially update resources.
   * HTTP PATCH — используется для частичного обновления ресурсов.
   */
  patch = 'PATCH'
}

/**
 * Saved value in cache/ Сохраненное значение в кэше
 */
export type ApiCacheItem<T = any> = {
  /** Saved value / Сохраненное значение */
  value: T
  /** Age of the cache / Возраст кэша */
  age?: number
  /** Cache age in seconds / Возраст кэша в секундах */
  cacheAge: number
}

/**
 * List of saved values in cache/ Список сохраненных значений в кэше
 */
export type ApiCacheList = Record<string, ApiCacheItem>

/**
 * API configuration/ Конфигурация API
 */
export type ApiConfig = {
  /** Base URL for API requests/ Базовый URL для API-запросов */
  urlRoot?: string
  /** Base origin for API requests (protocol and domain)/ Базовый источник для API-запросов (протокол и домен) */
  origin?: string
  /** Default headers for API requests/ Заголовки по умолчанию для API-запросов */
  headers?: ApiHeadersValue
  /** Default request data for API requests/ Данные запроса по умолчанию для API-запросов */
  requestDefault?: ApiDefaultValue

  /** Function to call before request/ Функция для вызова перед запросом */
  preparation?: (apiFetch: ApiFetch) => Promise<void>
  /** Function to call after request/ Функция для вызова после запроса */
  end?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>

  /** Timeout for the request in milliseconds/ Таймаут запроса в миллисекундах */
  timeout?: number

  /** Enable development logging/ Включить логирование разработки */
  devMode?: boolean

  /** Wrapper function for requests / Функция-обертка для запросов */
  wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>
}

/**
 * Shape of API response data wrapper/ Структура обёртки данных ответа API
 */
export type ApiData<T = any> = T extends any[] ? T : ApiDataItem<T>

/**
 * API response validation result/ Результат валидации ответа API
 */
export type ApiDataValidation = {
  /** Status/ Статус */
  status?: ApiStatusType
  /** Code / Код */
  code?: string | number
  /** Message/ Сообщение */
  message?: string
  /** Error/ Ошибка */
  error?: {
    /** Code / Код */
    code?: string | number
    /** Message/ Сообщение */
    message?: string
  }
}

/**
 * Type of API response data item/ Тип элемента данных ответа API
 */
export type ApiDataItem<T = any>
  = T
    & ApiDataValidation
    & {
    /** Primary payload (optional)/ Основная полезная нагрузка (опционально) */
      data?: T
      /** Success flag/ Флаг успешности */
      success?: boolean
      /** Status object/ Объект статуса */
      statusObject?: ApiStatusItem
      /** Error object/ Объект ошибки */
      errorObject?: ApiErrorItem
    }

/**
 * Type for API request headers / Тип для заголовков запроса API
 */
export type ApiHeadersValue = Record<string, string> | (() => Record<string, string>)

/**
 * Default API request data type/ Тип данных запроса API по умолчанию
 */
export type ApiDefaultValue = Record<string, any> | (() => Record<string, any>)

/**
 * Options for making API requests/ Опции для выполнения API-запросов
 */
export type ApiFetch = {
  /** Use base API URL/ Использовать базовый URL API */
  api?: boolean

  /** Endpoint path relative to base URL/ Путь endpoint относительно базового URL */
  path?: string

  /** Complete URL (overrides api + path)/ Полный URL (переопределяет api + path) */
  pathFull?: string

  /** HTTP method/ HTTP метод */
  method?: ApiMethod

  /** Request body data or query parameters/ Данные тела запроса или параметры запроса */
  request?: FormData | Record<string, any> | string

  /** Include authentication headers/ Включить заголовки аутентификации */
  auth?: boolean

  /**
   * Server only: forward the visitor's cookies to the own API during SSR (default: true) /
   * Только для сервера: передавать cookie посетителя в свой API при SSR (по умолчанию: true)
   */
  ssrCookie?: boolean

  /** Custom headers (null = no headers)/ Пользовательские заголовки (null = без заголовков) */
  headers?: Record<string, string> | null

  /** Content-Type header value/ Значение заголовка Content-Type */
  type?: string

  /** Extract 'data' field from response/ Извлечь поле 'data' из ответа */
  toData?: boolean

  /** Use global response cache/ Использовать глобальный кеш ответов */
  global?: boolean

  /** Enable development logging/ Включить логирование разработки */
  devMode?: boolean

  /** Suppress error logging/ Подавить логирование ошибок */
  hideError?: boolean

  /** Suppress loading/ Подавить загрузку */
  hideLoading?: boolean

  /** Retry count/ Количество повторов */
  retry?: number

  /** Retry delay in milliseconds/ Задержка повтора в миллисекундах */
  retryDelay?: number

  /** Custom response processor/ Пользовательский процессор ответа */
  queryReturn?: (query: Response) => Promise<any | ApiDataValidation>

  /** Run global preparation hooks/ Запускать глобальные хуки подготовки */
  globalPreparation?: boolean

  /** Run global end hooks/ Запускать глобальные хуки завершения */
  globalEnd?: boolean

  /** Additional fetch() options/ Дополнительные опции fetch() */
  init?: RequestInit

  initError?: boolean

  /** Timeout for the request in milliseconds/ Таймаут запроса в миллисекундах */
  timeout?: number

  /** AbortController for canceling the request/ AbortController для отмены запроса */
  controller?: AbortController

  /**
   * Global cache age in seconds (for public, user-independent requests only) /
   * Возраст глобального кэша в секундах (только для публичных, не зависящих от пользователя запросов)
   */
  cache?: number

  /**
   * Enable global response caching on the client side (browser) /
   * Включить глобальное кэширование ответов на стороне клиента (в браузере)
   */
  enableClientCache?: boolean

  /**
   * Custom cache ID for grouping or segmenting global cache keys /
   * Пользовательский ID кэша для группировки или сегментации глобальных ключей кэша
   */
  cacheId?: number | string

  /** Limit of end reset/ Лимит сброса end */
  endResetLimit?: number

  /** Wrapper function for requests / Функция-обертка для запросов */
  wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>
}

/**
 * Type of API hydration item/ Тип элемента гидратации API
 */
export type ApiHydrationItem = {
  /** Path string or RegExp to match request URL/ Путь или RegExp для сопоставления URL */
  path: string
  /** Expected HTTP method/ Ожидаемый HTTP метод */
  method: ApiMethod
  /** Expected request payload or special marker '*any'/ Ожидаемая нагрузка запроса или маркер '*any' */
  request?: ApiFetch['request']
  /** Response unwrapping mode / Режим разворачивания ответа */
  toData?: boolean
  /** Static response or factory function/ Статический ответ или функция, возвращающая ответ */
  response: any
}

/**
 * List of API hydration items/ Список элементов гидратации API
 */
export type ApiHydrationList = ApiHydrationItem[]

/**
 * Item for API error storage/ Элемент для хранилища ошибок API
 */
export type ApiErrorStorageItem = Record<string, any> & {
  /** URL string or RegExp to match request URL/ Строка URL или RegExp для сопоставления URL */
  url: string | RegExp
  /** HTTP method/ HTTP метод */
  method: ApiMethodItem
  /** Error code/ Код ошибки */
  code?: string | number
  /** HTTP status code/ Код статуса HTTP */
  status?: number
  /** Validation function/ Функция валидации */
  validation?: (response: Response) => boolean
  /** Error message or function that returns message/ Сообщение об ошибке или функция, возвращающая сообщение */
  message?: string | ((response?: Response) => string)
}

/**
 * List of API error storage items/ Список элементов хранилища ошибок API
 */
export type ApiErrorStorageList = ApiErrorStorageItem[]

/**
 * Supported HTTP methods type/ Тип HTTP-методов
 * (derived from ApiMethodItem enum)/ (получен из перечисления ApiMethodItem)
 */
export type ApiMethod = string | ApiMethodItem

/**
 * Result of global preparation/end hooks/ Результат глобальных хуков
 */
export type ApiPreparationEnd = {
  /** Reset flag to indicate state reset/ Флаг сброса состояния */
  reset?: boolean
  /** Arbitrary data returned by hook/ Произвольные данные, возвращаемые хуком */
  data?: any
}

/**
 * Default response key for API response emulator /
 * Ключ ответа по умолчанию для эмулятора ответов API
 */
export const API_RESPONSE_EMULATOR_DEFAULT = 'default'

/**
 * Default window property key for API response emulator controls /
 * Ключ свойства window по умолчанию для управления эмулятором ответов API
 */
export const API_RESPONSE_EMULATOR_WINDOW_KEY = '__apiResponseEmulator'

/**
 * Map of available named mock responses for an API emulator /
 * Словарь доступных именованных мок-ответов для эмулятора API
 */
export type ApiResponseEmulatorResponses
  = Record<string, ApiResponseItem['response']>
    & {
      /** Default response used when no active response code is selected / Ответ по умолчанию, используемый если активный код ответа не выбран */
      [API_RESPONSE_EMULATOR_DEFAULT]?: ApiResponseItem['response']
    }

/**
 * Map of emulator identifiers to active response codes (undefined resets to default) /
 * Словарь идентификаторов эмуляторов и активных кодов ответа (undefined сбрасывает к значению по умолчанию)
 */
export type ApiResponseEmulatorActiveMap = Record<string, string | undefined>

/**
 * Serializable summary of a registered API response emulator for inspection /
 * Сериализуемая сводка зарегистрированного эмулятора ответов API для инспекции
 */
export type ApiResponseEmulatorInfo = {
  /** Unique identifier of the emulator / Уникальный идентификатор эмулятора */
  id: string
  /** Human-readable name of the emulator / Название эмулятора */
  name?: string
  /** Human-readable description of the emulator / Описание эмулятора */
  description?: string
  /** Path string or serialized RegExp / Строка пути или сериализованный RegExp */
  path: string
  /** Expected HTTP method / Ожидаемый HTTP-метод */
  method: ApiMethod
  /** Currently active response code / Текущий активный код ответа */
  activeCode: string
  /** List of available response codes / Список доступных кодов ответа */
  codes: string[]
}

/**
 * API response emulator configuration item /
 * Элемент конфигурации эмулятора ответов API
 */
export type ApiResponseEmulatorItem = {
  /** Unique identifier of the emulator / Уникальный идентификатор эмулятора */
  id: string
  /** Human-readable name of the emulator / Название эмулятора */
  name?: string
  /** Human-readable description of the emulator / Описание эмулятора */
  description?: string
  /** Emulator request configuration without response / Конфигурация запроса эмулятора без ответа */
  emulator: Omit<ApiResponseItem, 'response'>
  /** Map of available named responses / Словарь доступных именованных ответов */
  responses: ApiResponseEmulatorResponses
}

/**
 * Stored API response emulator item with prepared API response descriptor /
 * Сохранённый элемент эмулятора ответов API с подготовленным описанием ответа API
 */
export type ApiResponseEmulatorStorageItem = Omit<ApiResponseEmulatorItem, 'emulator'> & {
  /** Prepared API response item registered in ApiResponse / Подготовленный элемент ответа API, зарегистрированный в ApiResponse */
  emulator: ApiResponseItem
}

/**
 * List of API response emulator items /
 * Список элементов эмуляторов ответов API
 */
export type ApiResponseEmulatorList = ApiResponseEmulatorItem[]

/**
 * Window helper interface for controlling API response emulators /
 * Интерфейс помощника в window для управления эмуляторами ответов API
 */
export type ApiResponseEmulatorWindow = {
  /** Returns serializable summary of a registered emulator / Возвращает сериализуемую сводку зарегистрированного эмулятора */
  getInfo: (id: string) => ApiResponseEmulatorInfo | undefined
  /** Returns serializable summaries of all registered emulators / Возвращает сериализуемые сводки всех зарегистрированных эмуляторов */
  getInfoList: () => ApiResponseEmulatorInfo[]
  /** Selects the active response code for an emulator / Выбирает активный код ответа для эмулятора */
  setResponse: (id: string, code?: string) => boolean
  /** Selects active response codes for multiple emulators / Выбирает активные коды ответов для нескольких эмуляторов */
  setResponses: (responses: ApiResponseEmulatorActiveMap) => boolean
  /** Adds a single named response for an emulator and activates it / Добавляет один именованный ответ для эмулятора и активирует его */
  addResponse: (id: string, code: string, response: ApiResponseItem['response']) => boolean
  /** Adds or overrides named responses for an emulator / Добавляет или перезаписывает именованные ответы для эмулятора */
  addResponses: (id: string, responses: ApiResponseEmulatorResponses) => boolean
  /** Resets all active response code overrides / Сбрасывает все переопределения активных кодов ответов */
  resetActive: () => void
}

/**
 * Mock API response descriptor/ Описание мок-ответа API
 */
export type ApiResponseItem = {
  /** Path string or RegExp to match request URL/ Путь или RegExp для сопоставления URL */
  path: string | RegExp
  /** Expected HTTP method/ Ожидаемый HTTP метод */
  method: ApiMethod
  /** Expected request payload or special marker '*any'/ Ожидаемая нагрузка запроса или маркер '*any' */
  request?: ApiFetch['request'] | '*any'
  /** Expected response unwrapping mode / Ожидаемый режим разворачивания ответа */
  toData?: boolean
  /** Static response or factory function/ Статический ответ или функция, возвращающая ответ */
  response: any | ((request?: ApiFetch['request']) => any)
  /** Disable this mock/ Отключить этот мок */
  disable?: any
  /** Mark as global mock/ Мок для глобального использования */
  isForGlobal?: boolean
  /** Simulate network lag (true for random delay, number for fixed delay in ms) / Имитировать задержку сети (true для случайной задержки, число для фиксированной задержки в мс) */
  lag?: boolean | number
}

export type ApiStatusItem = {
  /** HTTP status code/ Код статуса HTTP */
  status?: number
  /** HTTP status text/ Текст статуса HTTP */
  statusText?: string
  /** Error message/ Сообщение об ошибке */
  error?: string
  /** Last response/ Последний ответ */
  lastResponse?: any
  /** Last status/ Последний статус */
  lastStatus?: ApiStatusType
  /** Last code / Последний код */
  lastCode?: string
  /** Last message/ Последнее сообщение */
  lastMessage?: string
}

/** API status type/ Тип статуса API */
export type ApiStatusType = 'success' | 'error' | 'warning' | 'info'

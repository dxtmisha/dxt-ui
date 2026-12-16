import { AsyncLocalStorage } from 'node:async_hooks'
import {
  appendResponseHeader,
  getCookie,
  getRequestHeader,
  readBody,
  type H3Event
} from 'nitro/h3'
import {
  CookieStorage,
  isObjectNotArray,
  ServerStorage
} from '@dxtmisha/functional-basic'

/** Per-request async context for Nitro auth handlers / Асинхронный контекст запроса для обработчиков аутентификации Nitro */
interface CmsNitroAuthEventContext {
  /** Active H3 event / Активное событие H3 */
  event: H3Event
  /** Isolated per-request ServerStorage map / Изолированное хранилище ServerStorage для запроса */
  storage: Record<string, unknown>
}

const authEventStorage = /* #__PURE__ */ new AsyncLocalStorage<CmsNitroAuthEventContext>()

/**
 * Reads a cookie value from the active H3 request event.
 *
 * Читает значение cookie из активного события запроса H3.
 * @param key Cookie name / Имя cookie
 * @returns Cookie value or undefined / Значение cookie или undefined
 */
function getCookieListener(key: string): unknown {
  const store = authEventStorage.getStore()

  return store ? getCookie(store.event, key) : undefined
}

/**
 * Reads the raw `Cookie` header from the active H3 request event.
 *
 * Читает сырой заголовок `Cookie` из активного события запроса H3.
 * @returns Raw cookie header string / Сырая строка заголовка cookie
 */
function getCookieRawListener(): string {
  const store = authEventStorage.getStore()

  return store ? (getRequestHeader(store.event, 'cookie') ?? '') : ''
}

/**
 * Appends a serialized `Set-Cookie` header to the active H3 response event.
 *
 * Добавляет сериализованный заголовок `Set-Cookie` в ответ активного события H3.
 * @param _key Cookie name / Имя cookie
 * @param _value Raw cookie value / Значение cookie
 * @param cookie Formatted Set-Cookie header value / Отформатированное значение заголовка Set-Cookie
 */
function setCookieListener(
  _key: string,
  _value: string,
  cookie: string
): void {
  const store = authEventStorage.getStore()

  if (store) {
    appendResponseHeader(store.event, 'set-cookie', cookie)
  }
}

/**
 * Safely reads and normalizes an optional JSON/object request body from an H3 event.
 *
 * Безопасно читает и нормализует необязательное тело запроса из события H3.
 * @param event H3 request event / Событие запроса H3
 * @returns Plain object body or empty object / Объект тела запроса или пустой объект
 */
export async function readCmsNitroAuthBody<T extends object = Record<string, unknown>>(
  event: H3Event
): Promise<Partial<T>> {
  try {
    const rawBody = await readBody(event)

    return isObjectNotArray(rawBody) ? (rawBody as Partial<T>) : {}
  } catch {
    return {}
  }
}

/**
 * Executes an async CMS auth operation within an isolated per-request `CookieStorage` and `ServerStorage` context bound to the H3 event.
 *
 * Выполняет асинхронную операцию аутентификации CMS в изолированном контексте `CookieStorage` и `ServerStorage` для конкретного события H3.
 * @param event H3 request event / Событие запроса H3
 * @param callback Async operation to execute / Асинхронная операция для выполнения
 * @returns Callback result / Результат выполнения функции
 */
export async function executeCmsNitroAuth<T>(
  event: H3Event,
  callback: () => Promise<T>
): Promise<T> {
  ServerStorage.init(() => authEventStorage.getStore()?.storage)
  CookieStorage.init(getCookieListener, getCookieRawListener, setCookieListener)

  return await authEventStorage.run({ event, storage: {} }, callback)
}

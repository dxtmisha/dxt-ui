import { getContext } from 'unctx'
import { AsyncLocalStorage } from 'node:async_hooks'

/**
 * Asynchronous context container for SSR request handling /
 * Контейнер асинхронного контекста для обработки SSR-запросов
 *
 * One container per process: a dev server that evaluates this module again must keep the request context
 * filled by the already registered middleware, otherwise requests share one storage. /
 * Один контейнер на процесс: dev-сервер, повторно выполнивший модуль, должен видеть контекст запроса
 * от уже зарегистрированного middleware, иначе запросы получат общее хранилище.
 */
export const appContext = /* #__PURE__ */ getContext<any>('__ui:nitro-app__', {
  asyncContext: Boolean(AsyncLocalStorage),
  AsyncLocalStorage
})

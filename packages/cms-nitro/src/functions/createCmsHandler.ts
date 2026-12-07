import {
  defineHandler,
  type EventHandler,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import { useRuntimeConfig } from 'nitro/runtime-config'

import { CmsNitroRouter } from '../classes/CmsNitroRouter'

/**
 * Creates a lazy Nitro catch-all event handler that initializes and delegates requests
 * to the CMS H3 router using configuration from `useRuntimeConfig().cms`.
 *
 * Создаёт обработчик Nitro, лениво инициализирующий и делегирующий запросы
 * в H3-роутер CMS с использованием конфигурации из `useRuntimeConfig().cms`.
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsHandler(): EventHandlerWithFetch<EventHandlerRequest, unknown> {
  let cachedBasePath: string | null | undefined
  let cachedHandler: EventHandler | undefined

  return defineHandler((event: H3Event) => {
    const runtimeConfig = useRuntimeConfig()
    const basePath = runtimeConfig.cms?.basePath

    if (
      !cachedHandler
      || cachedBasePath !== basePath
    ) {
      const router = new CmsNitroRouter({ basePath }).init()
      cachedBasePath = basePath
      cachedHandler = (currentEvent: H3Event) => router.handler(currentEvent)
    }

    return cachedHandler(event)
  })
}

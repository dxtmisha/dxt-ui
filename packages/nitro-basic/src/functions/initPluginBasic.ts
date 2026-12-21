// export:none

import type { H3Event } from 'nitro/h3'
import type { NitroApp } from 'nitro/types'

import { appContext } from './initContext'
import { initPluginApiCache } from './initPluginApiCache'
import { uiBootstrapServer } from './uiBootstrapServer'

import type { NitroAppBasicConfig } from '../types/nitroAppTypes'

/**
 * Initialize basic functions for Nitro.
 *
 * Sets up API caching, bootstraps global server storages (`ServerStorage`, `CookieStorage`, ID generator),
 * and registers an H3 middleware that wraps every incoming request in an isolated `appContext`.
 *
 * Инициализация базовых функций для Nitro.
 *
 * Настраивает кэш API, инициализирует глобальные серверные хранилища (`ServerStorage`, `CookieStorage`, генератор ID)
 * и регистрирует H3-middleware, который оборачивает каждый входящий запрос в изолированный `appContext`.
 * @param nitroApp Nitro application instance / Экземпляр приложения Nitro
 * @param config Configuration / Конфигурация
 */
export function initPluginBasic<N extends Partial<NitroApp> = NitroApp>(
  nitroApp?: N,
  config: NitroAppBasicConfig = {}
): void {
  initPluginApiCache(
    config.api?.cacheStorageKey,
    config.api?.cacheStepAgeClearOld
  )

  uiBootstrapServer()

  const h3 = nitroApp?.h3

  if (
    h3
    && Array.isArray(h3['~middleware'])
  ) {
    h3['~middleware'].unshift((event: H3Event, next: () => unknown) => {
      return appContext.callAsync(
        {
          cookie: event.req.headers.get('cookie') ?? '',
          storage: { storage: {} },
          headers: event.res.headers
        },
        () => next()
      )
    })
    h3['~composed'] = undefined
    h3['~dispatch'] = undefined
  }
}

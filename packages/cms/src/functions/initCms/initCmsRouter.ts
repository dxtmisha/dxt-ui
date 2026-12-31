import { watch } from 'vue'
import {
  createMemoryHistory,
  createRouter,
  createWebHistory,
  type Router
} from 'vue-router'
import { EffectScopeGlobal, RouterItemRef } from '@dxtmisha/functional'
import { GlobalServer, isDomRuntime } from '@dxtmisha/functional-basic'

import { getCmsSectionRoutes, useCmsSections } from '../../composables/useCmsSections'
import { CMS_GLOBAL_DEFAULTS } from './initCmsGlobal'

import { CmsGlobalKey } from '../../types/cmsInitTypes'

/**
 * Creates a new SSR-safe Vue Router instance using the configured `CmsGlobalKey.baseUrl`.
 *
 * Создаёт новый SSR-безопасный экземпляр Vue Router с базовым путём из `CmsGlobalKey.baseUrl`.
 * @returns Newly created Vue Router instance / Новый экземпляр Vue Router
 */
function createCmsRouter(): Router {
  const baseUrl = GlobalServer.get(
    CmsGlobalKey.baseUrl,
    CMS_GLOBAL_DEFAULTS[CmsGlobalKey.baseUrl]
  )
  const history = isDomRuntime()
    ? createWebHistory(baseUrl)
    : createMemoryHistory(baseUrl)

  return createRouter({
    history,
    routes: []
  })
}

/**
 * Initializes or extends a Vue Router instance with active CMS section routes.
 * Initial routes are registered synchronously without touching `ServerStorage` (SSR-safe),
 * while browser runtimes also register `RouterItemRef` and watch `sectionsRoutes` inside
 * `EffectScopeGlobal` to add/remove routes dynamically whenever `Registry` changes.
 *
 * Инициализирует или дополняет экземпляр Vue Router активными маршрутами разделов CMS.
 * Начальные маршруты регистрируются синхронно без обращения к `ServerStorage` (SSR-безопасно),
 * а в браузере дополнительно сохраняется `RouterItemRef` и включается отслеживание `sectionsRoutes`
 * в `EffectScopeGlobal` для динамического добавления и удаления маршрутов при изменениях `Registry`.
 * @param router Optional existing Vue Router instance / Необязательный существующий экземпляр Vue Router
 * @returns Configured Vue Router instance / Настроенный экземпляр Vue Router
 */
export function initCmsRouter(router?: Router): Router {
  const targetRouter = router ?? createCmsRouter()

  for (const route of getCmsSectionRoutes()) {
    targetRouter.addRoute(route)
  }

  if (isDomRuntime()) {
    RouterItemRef.set(targetRouter)

    EffectScopeGlobal.run(() => {
      const { sectionsRoutes } = useCmsSections()

      watch(sectionsRoutes, (nextRoutes, oldRoutes) => {
        if (oldRoutes) {
          const nextNames = new Set(nextRoutes.map(route => route.name).filter(Boolean))

          for (const route of oldRoutes) {
            if (
              route.name
              && !nextNames.has(route.name)
              && targetRouter.hasRoute(route.name)
            ) {
              targetRouter.removeRoute(route.name)
            }
          }
        }

        for (const route of nextRoutes) {
          targetRouter.addRoute(route)
        }
      })
    })
  }

  return targetRouter
}

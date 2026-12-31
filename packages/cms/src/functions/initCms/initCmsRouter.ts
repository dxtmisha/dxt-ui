import { watch } from 'vue'
import {
  createMemoryHistory,
  createRouter,
  createWebHistory,
  type RouteLocationNormalizedLoaded,
  type RouteRecordNameGeneric,
  type RouteRecordRaw,
  type Router
} from 'vue-router'
import { RouterItemRef } from '@dxtmisha/functional'
import { GlobalServer, isDomRuntime, isString } from '@dxtmisha/functional-basic'

import { useCmsNavigation } from '../../composables/useCmsNavigation'
import { useCmsSections } from '../../composables/useCmsSections'
import { CMS_GLOBAL_DEFAULTS } from './initCmsGlobal'

import { CmsGlobalKey } from '../../types/cmsInitTypes'

/** Per-router cleanup registry preventing duplicate listeners on repeated `initCmsRouter` calls / Реестр очистки слушателей по экземпляру роутера для предотвращения дублирования */
const routerCleanups = /* #__PURE__ */ new WeakMap<Router, () => void>()

/**
 * Synchronizes `useCmsNavigation().navigationSelected` with the active route name.
 *
 * Синхронизирует `useCmsNavigation().navigationSelected` с именем текущего маршрута.
 * @param route Active normalized route / Активный маршрут
 */
function syncNavigationSelected(route: RouteLocationNormalizedLoaded): void {
  if (isString(route.name) && route.name) {
    const { navigationSelected } = useCmsNavigation()
    navigationSelected.value = route.name
  }
}

/**
 * Synchronizes CMS-managed routes in `router` with the latest `sectionsRoutes` list
 * without touching pre-existing application routes.
 *
 * Синхронизирует маршруты CMS в `router` с актуальным списком `sectionsRoutes`,
 * не затрагивая сторонние маршруты приложения.
 * @param router Target Vue Router instance / Целевой экземпляр Vue Router
 * @param nextRoutes Latest prepared CMS routes / Актуальный список маршрутов CMS
 * @param registeredNames Set of route names managed by CMS / Набор имён маршрутов под управлением CMS
 */
function syncCmsRoutes(
  router: Router,
  nextRoutes: ReadonlyArray<RouteRecordRaw>,
  registeredNames: Set<RouteRecordNameGeneric>
): void {
  const nextNames = new Set<RouteRecordNameGeneric>()

  for (const route of nextRoutes) {
    if (route.name) {
      nextNames.add(route.name)
    }
  }

  for (const name of registeredNames) {
    if (!nextNames.has(name)) {
      if (name && router.hasRoute(name)) {
        router.removeRoute(name)
      }

      registeredNames.delete(name)
    }
  }

  for (const route of nextRoutes) {
    if (!route.name) {
      router.addRoute(route)
      continue
    }

    if (
      registeredNames.has(route.name)
      || !router.hasRoute(route.name)
    ) {
      router.addRoute(route)
      registeredNames.add(route.name)
    }
  }
}

/**
 * Attaches reactive route-change (`router.afterEach`) and section-registry (`watch(sectionsRoutes)`)
 * listeners to `router`, cleaning up any previous listeners for the same router instance.
 *
 * Подключает реактивные слушатели смены маршрута (`router.afterEach`) и изменения разделов
 * (`watch(sectionsRoutes)`) к `router`, предварительно очищая старые слушатели для того же экземпляра.
 * @param router Target Vue Router instance / Целевой экземпляр Vue Router
 * @param registeredNames Set of route names managed by CMS / Набор имён маршрутов под управлением CMS
 */
function setupCmsRouterListeners(
  router: Router,
  registeredNames: Set<RouteRecordNameGeneric>
): void {
  routerCleanups.get(router)?.()

  syncNavigationSelected(router.currentRoute.value)

  const removeAfterEach = router.afterEach((to) => {
    syncNavigationSelected(to)
  })

  if (isDomRuntime()) {
    const { sectionsRoutes } = useCmsSections()
    const stopWatch = watch(sectionsRoutes, (nextRoutes) => {
      syncCmsRoutes(router, nextRoutes, registeredNames)
    })

    routerCleanups.set(router, () => {
      stopWatch()
      removeAfterEach()
    })

    return
  }

  routerCleanups.set(router, removeAfterEach)
}

/**
 * Initializes or extends a Vue Router instance with active CMS routes from `useCmsSections`,
 * subscribes to route changes (`router.afterEach`) to keep `useCmsNavigation().navigationSelected`
 * in sync, and watches `sectionsRoutes` in browser runtimes to add/remove routes dynamically.
 *
 * Инициализирует или дополняет экземпляр Vue Router активными маршрутами CMS из `useCmsSections`,
 * подписывается на смену маршрута (`router.afterEach`) для синхронизации `useCmsNavigation().navigationSelected`
 * и отслеживает изменения `sectionsRoutes` в браузере для динамического добавления/удаления маршрутов.
 * @param router Optional existing Vue Router instance / Необязательный существующий экземпляр Vue Router
 * @returns Configured Vue Router instance / Настроенный экземпляр Vue Router
 */
export function initCmsRouter(router?: Router): Router {
  const { sectionsRoutes } = useCmsSections()
  const routes = sectionsRoutes.value
  const registeredNames = new Set<RouteRecordNameGeneric>()

  if (router) {
    syncCmsRoutes(router, routes, registeredNames)
    setupCmsRouterListeners(router, registeredNames)
    RouterItemRef.set(router)

    return router
  }

  const baseUrl = GlobalServer.get(
    CmsGlobalKey.baseUrl,
    CMS_GLOBAL_DEFAULTS[CmsGlobalKey.baseUrl]
  )
  const history = isDomRuntime()
    ? createWebHistory(baseUrl)
    : createMemoryHistory(baseUrl)

  const createdRouter = createRouter({
    history,
    routes: [...routes]
  })

  for (const route of routes) {
    if (route.name) {
      registeredNames.add(route.name)
    }
  }

  setupCmsRouterListeners(createdRouter, registeredNames)
  RouterItemRef.set(createdRouter)

  return createdRouter
}

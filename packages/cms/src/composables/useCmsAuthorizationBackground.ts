import { onMounted, ref, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'
import {
  Geo,
  GlobalServer,
  isFunction,
  type GeoTimeOfDay
} from '@dxtmisha/functional-basic'

import { CMS_GLOBAL_DEFAULTS } from '../functions/initCms/initCmsGlobal'

import {
  CmsGlobalKey,
  type CmsAuthorizationBackground
} from '../types/cmsInitTypes'

/**
 * Return contract for `useCmsAuthorizationBackground`.
 *
 * Контракт возвращаемого значения для `useCmsAuthorizationBackground`.
 */
export interface UseCmsAuthorizationBackgroundReturn {
  /** Resolved background image URL or data URI / Разрешённый URL или data URI фонового изображения */
  authorizationBackgroundImage: Ref<string>
  /** Current time-of-day period for background atmosphere / Текущее время суток для атмосферы фона */
  authorizationBackgroundTimeOfDay: Ref<GeoTimeOfDay>
}

const useCmsAuthorizationBackgroundItem = /* #__PURE__ */ executeUseProvide(
  (): UseCmsAuthorizationBackgroundReturn => {
    const configured = GlobalServer.get<CmsAuthorizationBackground>(
      CmsGlobalKey.authorizationBackground,
      CMS_GLOBAL_DEFAULTS[CmsGlobalKey.authorizationBackground]
    )

    const image = ref<string>(isFunction(configured) ? '' : configured)
    const timeOfDay = ref<GeoTimeOfDay>('day')

    onMounted(async () => {
      timeOfDay.value = Geo.getTimeOfDay()

      if (isFunction(configured)) {
        image.value = await configured()
      }
    })

    return {
      authorizationBackgroundImage: image,
      authorizationBackgroundTimeOfDay: timeOfDay
    }
  }
)

/**
 * Resolves the authorization page background image (static URL or async resolver from `GlobalServer`)
 * and tracks the current time-of-day period in an SSR-safe manner.
 *
 * Разрешает фоновое изображение страницы авторизации (статический URL или асинхронный резолвер из `GlobalServer`)
 * и определяет текущее время суток SSR-безопасным способом.
 * @returns reactive authorization background state / реактивное состояние фона страницы авторизации
 */
export const useCmsAuthorizationBackground = (): ReturnType<typeof useCmsAuthorizationBackgroundItem> => {
  return useCmsAuthorizationBackgroundItem()
}

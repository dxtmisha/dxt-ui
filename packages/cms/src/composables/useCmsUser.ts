import { computed } from 'vue'
import {
  executeUseLocal,
  useApiRef
} from '@dxtmisha/functional'

import { CmsApiPath } from '../classes/CmsApiPath'
import type {
  CmsAuthSessionData,
  UseCmsUserReturn
} from '../types/cmsUserTypes'

/**
 * Scope-isolated reactive composable for resolving the current authenticated CMS user (`GET /auth/me`).
 *
 * Изолированный по области видимости реактивный composable для получения текущего аутентифицированного пользователя CMS (`GET /auth/me`).
 */
export const useCmsUser = /* #__PURE__ */ executeUseLocal((): UseCmsUserReturn => {
  const meRequest = useApiRef<CmsAuthSessionData>(
    CmsApiPath.getUrl('/auth/me')
  )

  const user = computed(() => meRequest.data.value?.user)
  const session = computed(() => meRequest.data.value?.session)
  const isAuthenticated = computed(() => Boolean(meRequest.data.value?.user && meRequest.data.value?.session))

  return {
    user,
    session,
    isAuthenticated,
    loading: meRequest.loading,
    errorItem: meRequest.errorItem,
    init: meRequest.init,
    reset: meRequest.reset
  }
})

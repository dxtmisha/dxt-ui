import { computed, type ComputedRef, type Ref } from 'vue'
import {
  executeUseLocal,
  useApiPost,
  type ApiData
} from '@dxtmisha/functional'

import { CmsApiPath } from '../classes/CmsApiPath'
import { useCmsUser } from './useCmsUser'
import type {
  CmsAuthLoginPayload,
  CmsAuthLogoutAllData,
  CmsAuthLogoutAllPayload,
  CmsAuthLogoutData
} from '../types/user/cmsAuthTypes'
import type { CmsUserSession } from '../types/user/cmsUserTypes'

/**
 * Reactive CMS authentication actions and loading state returned by `useCmsAuth` /
 * Реактивные действия аутентификации CMS и состояния загрузки, возвращаемые `useCmsAuth`
 */
export interface UseCmsAuthReturn {
  /** Whether any authentication request is currently in progress / Выполняется ли сейчас любой запрос аутентификации */
  authLoading: ComputedRef<boolean>
  /** Whether the login request is in progress / Выполняется ли запрос входа */
  authLoginLoading: Ref<boolean>
  /** Whether the logout request is in progress / Выполняется ли запрос выхода */
  authLogoutLoading: Ref<boolean>
  /** Whether the logout-all request is in progress / Выполняется ли запрос выхода со всех устройств */
  authLogoutAllLoading: Ref<boolean>
  /** Authenticates the user and refreshes `useCmsUser` on success / Авторизует пользователя и обновляет `useCmsUser` при успехе */
  loginAuth(payload: CmsAuthLoginPayload): Promise<ApiData<CmsUserSession> | undefined>
  /** Revokes the current session and refreshes `useCmsUser` on success / Отзывает текущую сессию и обновляет `useCmsUser` при успехе */
  logoutAuth(): Promise<ApiData<CmsAuthLogoutData> | undefined>
  /** Revokes all active sessions and refreshes `useCmsUser` on success / Отзывает все активные сессии и обновляет `useCmsUser` при успехе */
  logoutAllAuth(payload?: CmsAuthLogoutAllPayload): Promise<ApiData<CmsAuthLogoutAllData> | undefined>
}

/** Internal request-scoped singleton for CMS authentication actions / Внутренний изолированный по запросу синглтон действий аутентификации CMS */
const useCmsAuthItem = /* #__PURE__ */ executeUseLocal((): UseCmsAuthReturn => {
  const { resetUser } = useCmsUser()

  /**
   * Refreshes the current user state after a successful auth mutation.
   *
   * Обновляет состояние текущего пользователя после успешной операции аутентификации.
   */
  const actionSuccess = async (): Promise<void> => {
    await resetUser()
  }

  /** Imperative POST request for user login / Императивный POST-запрос для входа пользователя */
  const loginRequest = useApiPost<CmsUserSession, CmsAuthLoginPayload>({
    path: CmsApiPath.getUrl('auth:login'),
    actionSuccess
  })

  /** Imperative POST request for revoking the current session / Императивный POST-запрос для отзыва текущей сессии */
  const logoutRequest = useApiPost<CmsAuthLogoutData>({
    path: CmsApiPath.getUrl('auth:logout'),
    actionSuccess
  })

  /** Imperative POST request for revoking all active sessions / Императивный POST-запрос для отзыва всех активных сессий */
  const logoutAllRequest = useApiPost<CmsAuthLogoutAllData, CmsAuthLogoutAllPayload>({
    path: CmsApiPath.getUrl('auth:logoutAll'),
    actionSuccess
  })

  /** Whether any authentication request is currently in progress / Выполняется ли сейчас любой запрос аутентификации */
  const loading = computed(
    () => loginRequest.loading.value
      || logoutRequest.loading.value
      || logoutAllRequest.loading.value
  )

  /**
   * Revokes the current session without requiring a request payload.
   *
   * Отзывает текущую сессию без передачи тела запроса.
   * @returns Standard API response with revocation status / Стандартный ответ API со статусом отзыва
   */
  const logout = () => logoutRequest.send()

  return {
    authLoading: loading,
    authLoginLoading: loginRequest.loading,
    authLogoutLoading: logoutRequest.loading,
    authLogoutAllLoading: logoutAllRequest.loading,
    loginAuth: loginRequest.send,
    logoutAuth: logout,
    logoutAllAuth: logoutAllRequest.send
  }
})

/**
 * Scope-isolated reactive composable providing CMS authentication actions (`login`, `logout`, `logout-all`)
 * backed by `useApiPost` and synchronized with `useCmsUser`.
 *
 * Изолированный по области видимости реактивный composable для действий аутентификации CMS (`login`, `logout`, `logout-all`)
 * на базе `useApiPost` с автоматической синхронизацией состояния `useCmsUser`.
 * @returns Reactive CMS authentication actions and loading states / Реактивные действия аутентификации CMS и состояния загрузки
 */
export const useCmsAuth = (): ReturnType<typeof useCmsAuthItem> => useCmsAuthItem()

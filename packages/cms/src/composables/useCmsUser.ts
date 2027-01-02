import { computed, type ComputedRef, type Ref } from 'vue'
import {
  executeUseLocal,
  useApiAsyncRef
} from '@dxtmisha/functional'

import { CmsApiPath } from '../classes/CmsApiPath'
import type { CmsPermissionList } from '../classes/CmsPermissionList'
import { CmsRoleList } from '../classes/CmsRoleList'
import { CmsSessionItem } from '../classes/CmsSessionItem'
import { CmsUserItem } from '../classes/CmsUserItem'
import type {
  CmsApiErrorItem,
  CmsUser,
  CmsUserSession
} from '../types/user/cmsUserTypes'

/**
 * Reactive CMS current-user state returned by `useCmsUser` /
 * Реактивное состояние текущего пользователя CMS, возвращаемое `useCmsUser`
 */
export interface UseCmsUserReturn {
  /** Current authenticated user / Текущий аутентифицированный пользователь */
  user: ComputedRef<CmsUser | undefined>
  /** Current authenticated user item wrapper / Обёртка текущего аутентифицированного пользователя */
  userItem: ComputedRef<CmsUserItem>
  /** Current active session item wrapper / Обёртка текущей активной сессии */
  userSession: ComputedRef<CmsSessionItem>
  /** Whether the user is currently authenticated / Признак активной аутентификации пользователя */
  isUserAuthenticated: ComputedRef<boolean>
  /** Wrapped role list for the authenticated user / Обёрнутый список ролей аутентифицированного пользователя */
  userRoles: ComputedRef<CmsRoleList>
  /** Aggregated wrapped permission list from the user's roles / Объединённый список прав доступа из ролей пользователя */
  userPermissions: ComputedRef<CmsPermissionList>
  /** Whether the `auth/me` request is in progress / Выполняется ли в данный момент запрос `auth/me` */
  userLoading: Ref<boolean>
  /** Last standard API error item if any / Последний стандартный объект ошибки API */
  userErrorItem: ComputedRef<CmsApiErrorItem>
  /** Checks whether the user has the specified role code / Проверяет, есть ли у пользователя указанная роль */
  hasUserRole(code: string): boolean
  /** Checks whether the user has the specified permission code / Проверяет, есть ли у пользователя указанное право доступа */
  hasUserPermission(code: string): boolean
  /** Initializes and executes the `auth/me` request / Инициализирует и выполняет запрос `auth/me` */
  initUser(): void
  /** Resets and re-fetches the `auth/me` request / Сбрасывает и повторно запрашивает `auth/me` */
  resetUser(): Promise<void>
}

/**
 * Scope-isolated reactive composable for resolving the current authenticated CMS user (`GET /auth/me`).
 * Exposes the user record, wrapped session (`CmsSessionItem`), roles (`CmsRoleList`),
 * aggregated permissions (`CmsPermissionList`), role/permission check helpers, request state, and lifecycle methods.
 *
 * Изолированный по области видимости реактивный composable для получения текущего аутентифицированного пользователя CMS (`GET /auth/me`).
 * Предоставляет запись пользователя, обёртку сессии (`CmsSessionItem`), список ролей (`CmsRoleList`),
 * объединённый список прав (`CmsPermissionList`), функции проверки ролей и прав, состояние запроса и методы управления.
 * @returns Reactive CMS user state and helper methods / Реактивное состояние пользователя CMS и вспомогательные методы
 */
export const useCmsUser = /* #__PURE__ */ executeUseLocal((): UseCmsUserReturn => {
  /** Reactive API request for the current session / Реактивный API-запрос текущей сессии */
  const meRequest = useApiAsyncRef<CmsUserSession>(
    CmsApiPath.getUrl('auth:me')
  )

  /** Current authenticated user record / Текущая запись аутентифицированного пользователя */
  const user = computed(() => meRequest.data.value?.user)
  /** Wrapped current authenticated user item / Обёртка текущего аутентифицированного пользователя */
  const item = computed(() => new CmsUserItem(meRequest.data.value?.user))
  /** Wrapped active session item / Обёртка текущей активной сессии */
  const session = computed(() => new CmsSessionItem(meRequest.data.value?.session))
  /** Whether both user and session data are present / Признак наличия данных пользователя и сессии */
  const isAuthenticated = computed(() => Boolean(meRequest.data.value?.user && session.value.hasData()))
  /** Wrapped role list for the current user / Обёрнутый список ролей текущего пользователя */
  const roles = computed(() => new CmsRoleList(meRequest.data.value?.user?.rolesData))
  /** Aggregated wrapped permission list from the user's roles / Объединённый список прав доступа из ролей пользователя */
  const permissions = computed(() => roles.value.getPermissions())

  /**
   * Checks whether the current user has the specified role code.
   *
   * Проверяет, назначена ли текущему пользователю указанная роль.
   * @param code Role code to check / Код роли для проверки
   * @returns True if the role is assigned to the user / True, если роль назначена пользователю
   */
  const hasRole = (code: string): boolean => {
    return Boolean(user.value?.roles.includes(code))
  }

  /**
   * Checks whether the current user has the specified permission code via assigned roles.
   *
   * Проверяет, есть ли у текущего пользователя указанное право доступа через назначенные роли.
   * @param code Permission code to check / Код права доступа для проверки
   * @returns True if the permission is granted by any assigned role / True, если право предоставляется хотя бы одной ролью
   */
  const hasPermission = (code: string): boolean => {
    return roles.value.hasPermission(code)
  }

  return {
    user,
    userItem: item,
    userSession: session,
    isUserAuthenticated: isAuthenticated,
    userRoles: roles,
    userPermissions: permissions,
    userLoading: meRequest.loading,
    userErrorItem: meRequest.errorItem,
    hasUserRole: hasRole,
    hasUserPermission: hasPermission,
    initUser: meRequest.init,
    resetUser: meRequest.reset
  }
})

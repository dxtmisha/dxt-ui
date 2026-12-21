import {
  ErrorCenterThrow,
  isFunction,
  isString
} from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../classes/auth/CmsAuth'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import type { CmsUserItem } from '../../../classes/tables/CmsUserItem'
import { CMS_AUTH_ERROR_GROUP } from '../../../media/errors/cmsAuthErrorCauseList'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsAuthAuthenticateResult } from '../../../types/cmsAuthTypes'

/**
 * Permission rule accepted by `executeCmsApiPermission`:
 * - `string` — single required permission code
 * - `readonly string[]` — user must hold at least one of the listed permission codes
 * - `(user, authResult) => boolean | Promise<boolean>` — custom permission predicate
 *
 * Правило проверки прав доступа для `executeCmsApiPermission`:
 * - `string` — один обязательный код права доступа
 * - `readonly string[]` — у пользователя должно быть хотя бы одно из указанных прав доступа
 * - `(user, authResult) => boolean | Promise<boolean>` — пользовательская функция проверки
 */
export type CmsPermissionRequirement =
  | string
  | readonly string[]
  | ((user: CmsUserItem, authResult: CmsAuthAuthenticateResult) => boolean | Promise<boolean>)

/**
 * Evaluates a permission requirement against the authenticated user.
 *
 * Проверяет правило доступа относительно аутентифицированного пользователя.
 * @param authResult Authenticated user and session result / Результат аутентификации пользователя и сессии
 * @param permission Required permission code, list of codes, or predicate / Требуемый код права, список кодов или функция проверки
 * @returns True if access is granted / True, если доступ разрешён
 */
async function checkCmsPermission(
  authResult: CmsAuthAuthenticateResult,
  permission: CmsPermissionRequirement
): Promise<boolean> {
  if (isString(permission)) {
    return await authResult.user.hasPermission(permission)
  }

  if (Array.isArray(permission)) {
    return await authResult.user.hasAnyPermission(permission)
  }

  if (isFunction(permission)) {
    return Boolean(await permission(authResult.user, authResult))
  }

  return false
}

/**
 * Authenticates the current caller via `CmsAuth`, checks the required permission(s) against the authenticated user,
 * and executes `callback` only when access is granted.
 * Returns a standard `CmsApiResponse` with `cms-auth:unauthorized` or `cms-auth:forbidden` on failure.
 *
 * Аутентифицирует текущего пользователя через `CmsAuth`, проверяет требуемые права доступа относительно него
 * и выполняет `callback` только при наличии доступа.
 * При отказе возвращает стандартный `CmsApiResponse` с ошибкой `cms-auth:unauthorized` или `cms-auth:forbidden`.
 * @param permission Required permission code, list of allowed codes (any match), or predicate function / Требуемый код права, список допустимых кодов (достаточно любого) или функция проверки
 * @param callback API operation to execute once authorized / Операция API, выполняемая после проверки прав
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Standard CMS API response from `callback` or authorization error / Стандартный ответ CMS API от `callback` или ошибка авторизации
 */
export async function executeCmsApiPermission<TResult>(
  permission: CmsPermissionRequirement,
  callback: (authResult: CmsAuthAuthenticateResult) => Promise<CmsApiResponse<TResult>>,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<TResult>> {
  let authResult: CmsAuthAuthenticateResult | undefined

  const accessCheck = await executeCmsApi<boolean>(async () => {
    const auth = new CmsAuth(undefined, databaseInstance)
    const currentAuth = await auth.authenticate()
    const hasAccess = await checkCmsPermission(currentAuth, permission)

    if (!hasAccess) {
      ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'forbidden',
        details: {
          permission: isFunction(permission) ? 'custom' : permission
        }
      })
    }

    authResult = currentAuth
    return true
  })

  if (accessCheck.status !== 'success' || !authResult) {
    return accessCheck as CmsApiResponse<TResult>
  }

  return await callback(authResult)
}

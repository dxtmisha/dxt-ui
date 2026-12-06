import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsRoleItem } from '../../../classes/tables/CmsRoleItem'
import { CMS_ROLE_ERROR_GROUP } from '../../../media/errors/cmsRoleErrorCauseList'
import { executeCmsApiGetByCode } from '../common/executeCmsApiGetByCode'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

/**
 * Request options for fetching a single CMS role by ID or unique code /
 * Параметры запроса одной записи роли CMS по ID или уникальному коду
 */
export interface ApiCmsRoleGetOptions {
  /** Role record identifier / Идентификатор записи роли */
  id?: number
  /** Unique role code / Уникальный код роли */
  code?: string
}

/**
 * Fetches a single CMS role record by `id` or `code` via `CmsRoleItem` and wraps the result in a standard `executeCmsApi` response.
 * Throws a `cms-role:notFound` error when no matching record exists.
 *
 * Получает одну запись роли CMS по `id` или `code` через `CmsRoleItem` и оборачивает результат в стандартный ответ `executeCmsApi`.
 * Выбрасывает ошибку `cms-role:notFound`, если запись не найдена.
 * @param options Record lookup parameters (`id` or `code`) / Параметры поиска записи (`id` или `code`)
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the found role record / Обёрнутый ответ API с найденной записью роли
 */
export async function apiCmsRoleGet(
  options: ApiCmsRoleGetOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsRoleJson>> {
  return executeCmsApiGetByCode(
    database => new CmsRoleItem(undefined, database),
    options,
    CMS_ROLE_ERROR_GROUP,
    databaseInstance
  )
}

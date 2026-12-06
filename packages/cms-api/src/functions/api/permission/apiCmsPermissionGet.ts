import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsPermissionItem } from '../../../classes/tables/CmsPermissionItem'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { executeCmsApiGetByCode } from '../common/executeCmsApiGetByCode'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsDbCreatedOriginJson,
  CmsPermission
} from '../../../types/cmsDbTypes'

/**
 * Request options for fetching a single CMS permission by ID or unique code /
 * Параметры запроса одной записи права доступа CMS по ID или уникальному коду
 */
export interface ApiCmsPermissionGetOptions {
  /** Permission record identifier / Идентификатор записи права доступа */
  id?: number
  /** Unique permission code / Уникальный код права доступа */
  code?: string
}

/**
 * Fetches a single CMS permission record by `id` or `code` via `CmsPermissionItem` and wraps the result in a standard `executeCmsApi` response.
 * Throws a `cms-permission:notFound` error when no matching record exists.
 *
 * Получает одну запись права доступа CMS по `id` или `code` через `CmsPermissionItem` и оборачивает результат в стандартный ответ `executeCmsApi`.
 * Выбрасывает ошибку `cms-permission:notFound`, если запись не найдена.
 * @param options Record lookup parameters (`id` or `code`) / Параметры поиска записи (`id` или `code`)
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the found permission record / Обёрнутый ответ API с найденной записью права доступа
 */
export async function apiCmsPermissionGet(
  options: ApiCmsPermissionGetOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>> {
  return executeCmsApiGetByCode(
    database => new CmsPermissionItem(undefined, database),
    options,
    CMS_PERMISSION_ERROR_GROUP,
    databaseInstance
  )
}

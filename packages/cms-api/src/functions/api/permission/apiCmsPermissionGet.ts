import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsPermissionItem } from '../../../classes/tables/CmsPermissionItem'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import {
  executeCmsApiGetByCode,
  type ExecuteCmsApiGetByCodeOptions
} from '../common/executeCmsApiGetByCode'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsDbCreatedOriginJson,
  CmsPermission
} from '../../../types/cmsDbTypes'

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
  options: ExecuteCmsApiGetByCodeOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiGetByCode(
      database => new CmsPermissionItem(undefined, database),
      options,
      CMS_PERMISSION_ERROR_GROUP,
      databaseInstance
    ),
    databaseInstance
  )
}

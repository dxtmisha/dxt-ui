import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsPermissionItem } from '../../../classes/tables/CmsPermissionItem'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import {
  executeCmsApiUpdate,
  type ExecuteCmsApiUpdateOptions
} from '../common/executeCmsApiUpdate'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsDbCreatedOriginJson,
  CmsNewPermission,
  CmsPermission
} from '../../../types/cmsDbTypes'

/**
 * Loads an existing CMS permission record by `id`, delegates validation (`invalidId`, `notFound`, system origin protection) and partial updates to `CmsPermissionItem`, and wraps the updated record in a standard `executeCmsApi` response.
 *
 * Загружает существующую запись права доступа CMS по `id`, делегирует проверки (`invalidId`, `notFound`, защита системных записей) и частичное обновление в `CmsPermissionItem` и оборачивает обновлённую запись в стандартный ответ `executeCmsApi`.
 * @param options Record identifier and partial fields to update / Идентификатор записи и частичные поля для обновления
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the updated permission record / Обёрнутый ответ API с обновлённой записью права доступа
 */
export async function apiCmsPermissionUpdate(
  options: ExecuteCmsApiUpdateOptions & Partial<CmsNewPermission>,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiUpdate(
      database => new CmsPermissionItem(undefined, database),
      options,
      databaseInstance
    ),
    databaseInstance
  )
}

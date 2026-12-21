import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsRoleItem } from '../../../classes/tables/CmsRoleItem'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import {
  executeCmsApiUpdate,
  type ExecuteCmsApiUpdateOptions
} from '../common/executeCmsApiUpdate'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsNewRole } from '../../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

/**
 * Loads an existing CMS role record by `id`, delegates validation (`invalidId`, `notFound`, system origin protection) and partial updates to `CmsRoleItem`, and wraps the updated record in a standard `executeCmsApi` response.
 *
 * Загружает существующую запись роли CMS по `id`, делегирует проверки (`invalidId`, `notFound`, защита системных записей) и частичное обновление в `CmsRoleItem` и оборачивает обновлённую запись в стандартный ответ `executeCmsApi`.
 * @param options Record identifier and partial fields to update / Идентификатор записи и частичные поля для обновления
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the updated role record / Обёрнутый ответ API с обновлённой записью роли
 */
export async function apiCmsRoleUpdate(
  options: ExecuteCmsApiUpdateOptions & Partial<CmsNewRole>,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsRoleJson>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiUpdate(
      database => new CmsRoleItem(undefined, database),
      options,
      databaseInstance
    ),
    databaseInstance
  )
}

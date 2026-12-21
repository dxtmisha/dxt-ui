import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsPermissionItem } from '../../../classes/tables/CmsPermissionItem'
import { executeCmsApiCreate } from '../common/executeCmsApiCreate'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsDbCreatedOriginJson,
  CmsNewPermission,
  CmsPermission
} from '../../../types/cmsDbTypes'

/**
 * Validates input data, creates a new CMS permission record via `CmsPermissionItem`, and wraps the created record in a standard `executeCmsApi` response.
 *
 * Проверяет входные данные, создаёт новую запись права доступа CMS через `CmsPermissionItem` и оборачивает созданную запись в стандартный ответ `executeCmsApi`.
 * @param options Permission fields (`code`, `name`, optional `description`, `systemStatus`, and `createdOrigin`) / Поля создаваемого права доступа (`code`, `name`, необязательные `description`, `systemStatus` и `createdOrigin`)
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the created permission record / Обёрнутый ответ API с созданной записью права доступа
 */
export async function apiCmsPermissionCreate(
  options: CmsNewPermission,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiCreate(
      database => new CmsPermissionItem(undefined, database),
      options,
      databaseInstance
    ),
    databaseInstance
  )
}

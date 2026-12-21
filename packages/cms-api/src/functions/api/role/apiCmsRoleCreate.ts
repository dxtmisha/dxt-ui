import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsRoleItem } from '../../../classes/tables/CmsRoleItem'
import { executeCmsApiCreate } from '../common/executeCmsApiCreate'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsNewRole } from '../../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

/**
 * Validates input data, creates a new CMS role record via `CmsRoleItem`, and wraps the created record in a standard `executeCmsApi` response.
 *
 * Проверяет входные данные, создаёт новую запись роли CMS через `CmsRoleItem` и оборачивает созданную запись в стандартный ответ `executeCmsApi`.
 * @param options Role fields (`code`, `name`, optional `description`, `systemStatus`, and `createdOrigin`) / Поля создаваемой роли (`code`, `name`, необязательные `description`, `systemStatus` и `createdOrigin`)
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the created role record / Обёрнутый ответ API с созданной записью роли
 */
export async function apiCmsRoleCreate(
  options: CmsNewRole,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsRoleJson>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiCreate(
      database => new CmsRoleItem(undefined, database),
      options,
      databaseInstance
    ),
    databaseInstance
  )
}

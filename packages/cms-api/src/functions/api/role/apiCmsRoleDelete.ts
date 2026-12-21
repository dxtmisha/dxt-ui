import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsRoleItem } from '../../../classes/tables/CmsRoleItem'
import {
  executeCmsApiDelete,
  type ExecuteCmsApiDeleteOptions
} from '../common/executeCmsApiDelete'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'

/**
 * Loads a CMS role record by `id`, delegates validation (`invalidId`, `notFound`, system origin protection) and soft-deletion to `CmsRoleItem`, and wraps the empty success response in `executeCmsApi`.
 *
 * Загружает запись роли CMS по `id`, делегирует проверки (`invalidId`, `notFound`, защита системных записей) и мягкое удаление в `CmsRoleItem` и оборачивает пустой успешный ответ в `executeCmsApi`.
 * @param options Record identifier / Идентификатор записи
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped empty success API response or error response / Обёрнутый пустой успешный ответ API или ответ с ошибкой
 */
export async function apiCmsRoleDelete(
  options: ExecuteCmsApiDeleteOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<void>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiDelete(
      database => new CmsRoleItem(undefined, database),
      options,
      databaseInstance
    ),
    databaseInstance
  )
}

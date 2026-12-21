import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsRoleItem } from '../../../classes/tables/CmsRoleItem'
import { CMS_ROLE_ERROR_GROUP } from '../../../media/errors/cmsRoleErrorCauseList'
import {
  executeCmsApiGetByCode,
  type ExecuteCmsApiGetByCodeOptions
} from '../common/executeCmsApiGetByCode'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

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
  options: ExecuteCmsApiGetByCodeOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsRoleJson>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiGetByCode(
      database => new CmsRoleItem(undefined, database),
      options,
      CMS_ROLE_ERROR_GROUP,
      databaseInstance
    ),
    databaseInstance
  )
}

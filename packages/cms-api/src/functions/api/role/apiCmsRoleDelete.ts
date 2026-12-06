import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsRoleItem } from '../../../classes/tables/CmsRoleItem'
import { executeCmsApiDelete } from '../common/executeCmsApiDelete'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'

/**
 * Request options for soft-deleting a CMS role record /
 * Параметры запроса для мягкого удаления записи роли CMS
 */
export interface ApiCmsRoleDeleteOptions {
  /** Role record identifier / Идентификатор записи роли */
  id: number
}

/**
 * Loads a CMS role record by `id`, delegates validation (`invalidId`, `notFound`, system origin protection) and soft-deletion to `CmsRoleItem`, and wraps the empty success response in `executeCmsApi`.
 *
 * Загружает запись роли CMS по `id`, делегирует проверки (`invalidId`, `notFound`, защита системных записей) и мягкое удаление в `CmsRoleItem` и оборачивает пустой успешный ответ в `executeCmsApi`.
 * @param options Record identifier / Идентификатор записи
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped empty success API response or error response / Обёрнутый пустой успешный ответ API или ответ с ошибкой
 */
export async function apiCmsRoleDelete(
  options: ApiCmsRoleDeleteOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<void>> {
  return executeCmsApiDelete(
    database => new CmsRoleItem(undefined, database),
    options,
    databaseInstance
  )
}

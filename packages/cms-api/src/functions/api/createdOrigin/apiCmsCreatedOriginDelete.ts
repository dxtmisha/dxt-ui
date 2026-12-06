import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsCreatedOriginItem } from '../../../classes/tables/CmsCreatedOriginItem'
import { executeCmsApiDelete } from '../common/executeCmsApiDelete'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'

/**
 * Request options for soft-deleting a CMS created origin record /
 * Параметры запроса для мягкого удаления записи источника создания CMS
 */
export interface ApiCmsCreatedOriginDeleteOptions {
  /** Created origin record identifier / Идентификатор записи источника создания */
  id: number
}

/**
 * Loads a CMS created origin record by `id`, delegates validation (`invalidId`, `notFound`, system origin protection) and soft-deletion to `CmsCreatedOriginItem`, and wraps the empty success response in `executeCmsApi`.
 *
 * Загружает запись источника создания CMS по `id`, делегирует проверки (`invalidId`, `notFound`, защита системных записей) и мягкое удаление в `CmsCreatedOriginItem` и оборачивает пустой успешный ответ в `executeCmsApi`.
 * @param options Record identifier / Идентификатор записи
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped empty success API response or error response / Обёрнутый пустой успешный ответ API или ответ с ошибкой
 */
export async function apiCmsCreatedOriginDelete(
  options: ApiCmsCreatedOriginDeleteOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<void>> {
  return executeCmsApiDelete(
    database => new CmsCreatedOriginItem(undefined, database),
    options,
    databaseInstance
  )
}

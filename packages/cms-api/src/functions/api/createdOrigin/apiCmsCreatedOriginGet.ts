import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsCreatedOriginItem } from '../../../classes/tables/CmsCreatedOriginItem'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../media/errors/cmsCreatedOriginErrorCauseList'
import { executeCmsApiGetByCode } from '../common/executeCmsApiGetByCode'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsCreatedOrigin } from '../../../types/cmsDbTypes'

/**
 * Request options for fetching a single CMS created origin by ID or unique code /
 * Параметры запроса одной записи источника создания CMS по ID или уникальному коду
 */
export interface ApiCmsCreatedOriginGetOptions {
  /** Created origin record identifier / Идентификатор записи источника создания */
  id?: number
  /** Unique created origin code / Уникальный код источника создания */
  code?: string
}

/**
 * Fetches a single CMS created origin record by `id` or `code` via `CmsCreatedOriginItem` and wraps the result in a standard `executeCmsApi` response.
 * Throws a `cms-created-origin:notFound` error when no matching record exists.
 *
 * Получает одну запись источника создания CMS по `id` или `code` через `CmsCreatedOriginItem` и оборачивает результат в стандартный ответ `executeCmsApi`.
 * Выбрасывает ошибку `cms-created-origin:notFound`, если запись не найдена.
 * @param options Record lookup parameters (`id` or `code`) / Параметры поиска записи (`id` или `code`)
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the found created origin record / Обёрнутый ответ API с найденной записью источника создания
 */
export async function apiCmsCreatedOriginGet(
  options: ApiCmsCreatedOriginGetOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsCreatedOrigin>> {
  return executeCmsApiGetByCode(
    database => new CmsCreatedOriginItem(undefined, database),
    options,
    CMS_CREATED_ORIGIN_ERROR_GROUP,
    databaseInstance
  )
}

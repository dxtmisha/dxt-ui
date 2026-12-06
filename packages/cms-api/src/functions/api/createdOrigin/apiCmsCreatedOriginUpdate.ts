import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsCreatedOriginItem } from '../../../classes/tables/CmsCreatedOriginItem'
import { executeCmsApiUpdate } from '../common/executeCmsApiUpdate'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsCreatedOrigin,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

/**
 * Request payload for updating an existing CMS created origin record /
 * Входные данные для обновления существующей записи источника создания CMS
 */
export interface ApiCmsCreatedOriginUpdateOptions {
  /** Created origin record identifier / Идентификатор записи источника создания */
  id: number
  /** Unique created origin code / Уникальный код источника создания */
  code?: string
  /** Display name or translation key / Отображаемое название или ключ перевода */
  name?: string
  /** Optional description / Необязательное описание */
  description?: string | null
  /** System record status / Системный статус записи */
  systemStatus?: CmsSystemStatus
}

/**
 * Loads an existing CMS created origin record by `id`, delegates validation (`invalidId`, `notFound`, system origin protection) and partial updates to `CmsCreatedOriginItem`, and wraps the updated record in a standard `executeCmsApi` response.
 *
 * Загружает существующую запись источника создания CMS по `id`, делегирует проверки (`invalidId`, `notFound`, защита системных записей) и частичное обновление в `CmsCreatedOriginItem` и оборачивает обновлённую запись в стандартный ответ `executeCmsApi`.
 * @param options Record identifier and partial fields to update / Идентификатор записи и частичные поля для обновления
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the updated created origin record / Обёрнутый ответ API с обновлённой записью источника создания
 */
export async function apiCmsCreatedOriginUpdate(
  options: ApiCmsCreatedOriginUpdateOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsCreatedOrigin>> {
  return executeCmsApiUpdate(
    database => new CmsCreatedOriginItem(undefined, database),
    options,
    databaseInstance
  )
}

import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsRoleItem } from '../../../classes/tables/CmsRoleItem'
import { executeCmsApiUpdate } from '../common/executeCmsApiUpdate'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsSystemStatus } from '../../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

/**
 * Request payload for updating an existing CMS role record /
 * Входные данные для обновления существующей записи роли CMS
 */
export interface ApiCmsRoleUpdateOptions {
  /** Role record identifier / Идентификатор записи роли */
  id: number
  /** Unique role code / Уникальный код роли */
  code?: string
  /** Display name or translation key / Отображаемое название или ключ перевода */
  name?: string
  /** Optional description / Необязательное описание */
  description?: string | null
  /** System record status / Системный статус записи */
  systemStatus?: CmsSystemStatus
  /** Creation origin code / Код источника создания */
  createdOrigin?: string | null
}

/**
 * Loads an existing CMS role record by `id`, delegates validation (`invalidId`, `notFound`, system origin protection) and partial updates to `CmsRoleItem`, and wraps the updated record in a standard `executeCmsApi` response.
 *
 * Загружает существующую запись роли CMS по `id`, делегирует проверки (`invalidId`, `notFound`, защита системных записей) и частичное обновление в `CmsRoleItem` и оборачивает обновлённую запись в стандартный ответ `executeCmsApi`.
 * @param options Record identifier and partial fields to update / Идентификатор записи и частичные поля для обновления
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the updated role record / Обёрнутый ответ API с обновлённой записью роли
 */
export async function apiCmsRoleUpdate(
  options: ApiCmsRoleUpdateOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsRoleJson>> {
  return executeCmsApiUpdate(
    database => new CmsRoleItem(undefined, database),
    options,
    databaseInstance
  )
}

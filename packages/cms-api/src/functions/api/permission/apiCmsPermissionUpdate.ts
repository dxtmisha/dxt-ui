import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsPermissionItem } from '../../../classes/tables/CmsPermissionItem'
import { executeCmsApiUpdate } from '../common/executeCmsApiUpdate'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsDbCreatedOriginJson,
  CmsPermission,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

/**
 * Request payload for updating an existing CMS permission record /
 * Входные данные для обновления существующей записи права доступа CMS
 */
export interface ApiCmsPermissionUpdateOptions {
  /** Permission record identifier / Идентификатор записи права доступа */
  id: number
  /** Unique permission code / Уникальный код права доступа */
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
 * Loads an existing CMS permission record by `id`, delegates validation (`invalidId`, `notFound`, system origin protection) and partial updates to `CmsPermissionItem`, and wraps the updated record in a standard `executeCmsApi` response.
 *
 * Загружает существующую запись права доступа CMS по `id`, делегирует проверки (`invalidId`, `notFound`, защита системных записей) и частичное обновление в `CmsPermissionItem` и оборачивает обновлённую запись в стандартный ответ `executeCmsApi`.
 * @param options Record identifier and partial fields to update / Идентификатор записи и частичные поля для обновления
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the updated permission record / Обёрнутый ответ API с обновлённой записью права доступа
 */
export async function apiCmsPermissionUpdate(
  options: ApiCmsPermissionUpdateOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>> {
  return executeCmsApiUpdate(
    database => new CmsPermissionItem(undefined, database),
    options,
    databaseInstance
  )
}

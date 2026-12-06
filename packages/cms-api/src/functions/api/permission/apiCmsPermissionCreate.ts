import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsPermissionItem } from '../../../classes/tables/CmsPermissionItem'
import { executeCmsApiCreate } from '../common/executeCmsApiCreate'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsDbCreatedOriginJson,
  CmsPermission,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

/**
 * Request payload for creating a new CMS permission record /
 * Входные данные для создания новой записи права доступа CMS
 */
export interface ApiCmsPermissionCreateOptions {
  /** Unique permission code / Уникальный код права доступа */
  code: string
  /** Display name or translation key / Отображаемое название или ключ перевода */
  name: string
  /** Optional description / Необязательное описание */
  description?: string | null
  /** Optional system status (defaults to `active`) / Необязательный системный статус (по умолчанию `active`) */
  systemStatus?: CmsSystemStatus
  /** Optional creation origin code / Необязательный код источника создания */
  createdOrigin?: string | null
}

/**
 * Validates input data, creates a new CMS permission record via `CmsPermissionItem`, and wraps the created record in a standard `executeCmsApi` response.
 *
 * Проверяет входные данные, создаёт новую запись права доступа CMS через `CmsPermissionItem` и оборачивает созданную запись в стандартный ответ `executeCmsApi`.
 * @param options Permission fields (`code`, `name`, optional `description`, `systemStatus`, and `createdOrigin`) / Поля создаваемого права доступа (`code`, `name`, необязательные `description`, `systemStatus` и `createdOrigin`)
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the created permission record / Обёрнутый ответ API с созданной записью права доступа
 */
export async function apiCmsPermissionCreate(
  options: ApiCmsPermissionCreateOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>> {
  return executeCmsApiCreate(
    database => new CmsPermissionItem(undefined, database),
    options,
    databaseInstance
  )
}

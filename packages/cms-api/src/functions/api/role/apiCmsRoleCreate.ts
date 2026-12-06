import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsRoleItem } from '../../../classes/tables/CmsRoleItem'
import { executeCmsApiCreate } from '../common/executeCmsApiCreate'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsSystemStatus } from '../../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

/**
 * Request payload for creating a new CMS role record /
 * Входные данные для создания новой записи роли CMS
 */
export interface ApiCmsRoleCreateOptions {
  /** Unique role code / Уникальный код роли */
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
 * Validates input data, creates a new CMS role record via `CmsRoleItem`, and wraps the created record in a standard `executeCmsApi` response.
 *
 * Проверяет входные данные, создаёт новую запись роли CMS через `CmsRoleItem` и оборачивает созданную запись в стандартный ответ `executeCmsApi`.
 * @param options Role fields (`code`, `name`, optional `description`, `systemStatus`, and `createdOrigin`) / Поля создаваемой роли (`code`, `name`, необязательные `description`, `systemStatus` и `createdOrigin`)
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the created role record / Обёрнутый ответ API с созданной записью роли
 */
export async function apiCmsRoleCreate(
  options: ApiCmsRoleCreateOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsRoleJson>> {
  return executeCmsApiCreate(
    database => new CmsRoleItem(undefined, database),
    options,
    databaseInstance
  )
}

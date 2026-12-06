import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsCreatedOriginItem } from '../../../classes/tables/CmsCreatedOriginItem'
import { executeCmsApiCreate } from '../common/executeCmsApiCreate'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsCreatedOrigin,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

/**
 * Request payload for creating a new CMS created origin record /
 * Входные данные для создания новой записи источника создания CMS
 */
export interface ApiCmsCreatedOriginCreateOptions {
  /** Unique created origin code / Уникальный код источника создания */
  code: string
  /** Display name or translation key / Отображаемое название или ключ перевода */
  name: string
  /** Optional description / Необязательное описание */
  description?: string | null
  /** Optional system status (defaults to `active`) / Необязательный системный статус (по умолчанию `active`) */
  systemStatus?: CmsSystemStatus
}

/**
 * Validates input data, creates a new CMS created origin record via `CmsCreatedOriginItem`, and wraps the created record in a standard `executeCmsApi` response.
 *
 * Проверяет входные данные, создаёт новую запись источника создания CMS через `CmsCreatedOriginItem` и оборачивает созданную запись в стандартный ответ `executeCmsApi`.
 * @param options Created origin fields (`code`, `name`, optional `description`, and optional `systemStatus`) / Поля создаваемого источника создания (`code`, `name`, необязательные `description` и `systemStatus`)
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the created origin record / Обёрнутый ответ API с созданной записью источника создания
 */
export async function apiCmsCreatedOriginCreate(
  options: ApiCmsCreatedOriginCreateOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsCreatedOrigin>> {
  return executeCmsApiCreate(
    database => new CmsCreatedOriginItem(undefined, database),
    options,
    databaseInstance
  )
}

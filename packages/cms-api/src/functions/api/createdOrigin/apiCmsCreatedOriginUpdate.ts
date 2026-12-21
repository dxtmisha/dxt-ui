import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsCreatedOriginItem } from '../../../classes/tables/CmsCreatedOriginItem'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import {
  executeCmsApiUpdate,
  type ExecuteCmsApiUpdateOptions
} from '../common/executeCmsApiUpdate'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsCreatedOrigin,
  CmsNewCreatedOrigin
} from '../../../types/cmsDbTypes'

/**
 * Loads an existing CMS created origin record by `id`, delegates validation (`invalidId`, `notFound`, system origin protection) and partial updates to `CmsCreatedOriginItem`, and wraps the updated record in a standard `executeCmsApi` response.
 *
 * Загружает существующую запись источника создания CMS по `id`, делегирует проверки (`invalidId`, `notFound`, защита системных записей) и частичное обновление в `CmsCreatedOriginItem` и оборачивает обновлённую запись в стандартный ответ `executeCmsApi`.
 * @param options Record identifier and partial fields to update / Идентификатор записи и частичные поля для обновления
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the updated created origin record / Обёрнутый ответ API с обновлённой записью источника создания
 */
export async function apiCmsCreatedOriginUpdate(
  options: ExecuteCmsApiUpdateOptions & Partial<CmsNewCreatedOrigin>,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsCreatedOrigin>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiUpdate(
      database => new CmsCreatedOriginItem(undefined, database),
      options,
      databaseInstance
    ),
    databaseInstance
  )
}

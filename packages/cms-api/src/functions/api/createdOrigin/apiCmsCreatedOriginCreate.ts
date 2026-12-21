import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsCreatedOriginItem } from '../../../classes/tables/CmsCreatedOriginItem'
import { executeCmsApiCreate } from '../common/executeCmsApiCreate'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsCreatedOrigin,
  CmsNewCreatedOrigin
} from '../../../types/cmsDbTypes'

/**
 * Validates input data, creates a new CMS created origin record via `CmsCreatedOriginItem`, and wraps the created record in a standard `executeCmsApi` response.
 *
 * Проверяет входные данные, создаёт новую запись источника создания CMS через `CmsCreatedOriginItem` и оборачивает созданную запись в стандартный ответ `executeCmsApi`.
 * @param options Created origin fields (`code`, `name`, optional `description`, and optional `systemStatus`) / Поля создаваемого источника создания (`code`, `name`, необязательные `description` и `systemStatus`)
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the created origin record / Обёрнутый ответ API с созданной записью источника создания
 */
export async function apiCmsCreatedOriginCreate(
  options: CmsNewCreatedOrigin,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsCreatedOrigin>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiCreate(
      database => new CmsCreatedOriginItem(undefined, database),
      options,
      databaseInstance
    ),
    databaseInstance
  )
}

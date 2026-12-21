import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsPermissionManager } from '../../../classes/tables/CmsPermissionManager'
import {
  executeCmsApiListCreatedOrigin,
  type ExecuteCmsApiListCreatedOriginOptions
} from '../common/executeCmsApiListCreatedOrigin'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import type {
  CmsApiListResponse,
  CmsApiResponse
} from '../../../types/cmsApiTypes'
import type {
  CmsDbCreatedOriginJson,
  CmsPermission
} from '../../../types/cmsDbTypes'

/**
 * Fetches a filtered and paginated list of CMS permissions via `CmsPermissionManager` and wraps the result in a standard `executeCmsApi` response.
 *
 * Возвращает отфильтрованный и постраничный список прав доступа CMS через `CmsPermissionManager`, оборачивая результат в стандартный ответ `executeCmsApi`.
 * @param options Optional filtering, search, sorting, and pagination parameters / Необязательные параметры фильтрации, поиска, сортировки и пагинации
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with paginated permission records and metadata / Обёрнутый ответ API со списком прав доступа и метаданными пагинации
 */
export async function apiCmsPermissionList(
  options: ExecuteCmsApiListCreatedOriginOptions = {},
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiListCreatedOrigin(
      database => new CmsPermissionManager(database),
      options,
      undefined,
      databaseInstance
    ),
    databaseInstance
  )
}

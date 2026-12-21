import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsRoleManager } from '../../../classes/tables/CmsRoleManager'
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
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

/**
 * Fetches a filtered and paginated list of CMS roles via `CmsRoleManager` and wraps the result in a standard `executeCmsApi` response.
 *
 * Возвращает отфильтрованный и постраничный список ролей CMS через `CmsRoleManager`, оборачивая результат в стандартный ответ `executeCmsApi`.
 * @param options Optional filtering, search, sorting, and pagination parameters / Необязательные параметры фильтрации, поиска, сортировки и пагинации
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with paginated role records and metadata / Обёрнутый ответ API со списком ролей и метаданными пагинации
 */
export async function apiCmsRoleList(
  options: ExecuteCmsApiListCreatedOriginOptions = {},
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsApiListResponse<CmsRoleJson>>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiListCreatedOrigin(
      database => new CmsRoleManager(database),
      options,
      undefined,
      databaseInstance
    ),
    databaseInstance
  )
}

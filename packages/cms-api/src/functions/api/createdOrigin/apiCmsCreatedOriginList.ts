import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsCreatedOriginManager } from '../../../classes/tables/CmsCreatedOriginManager'
import {
  executeCmsApiList,
  type ExecuteCmsApiListOptions
} from '../common/executeCmsApiList'
import { executeCmsApiPermission } from '../common/executeCmsApiPermission'
import { getCmsAdminPermissions } from '../common/getCmsAdminPermissions'
import type {
  CmsApiListResponse,
  CmsApiResponse
} from '../../../types/cmsApiTypes'
import type { CmsCreatedOrigin } from '../../../types/cmsDbTypes'

/**
 * Fetches a filtered and paginated list of CMS created origins via `CmsCreatedOriginManager` and wraps the result in a standard `executeCmsApi` response.
 *
 * Возвращает отфильтрованный и постраничный список источников создания записей CMS через `CmsCreatedOriginManager`, оборачивая результат в стандартный ответ `executeCmsApi`.
 * @param options Optional filtering, search, sorting, and pagination parameters / Необязательные параметры фильтрации, поиска, сортировки и пагинации
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with paginated created origin records and metadata / Обёрнутый ответ API со списком источников создания и метаданными пагинации
 */
export async function apiCmsCreatedOriginList(
  options: ExecuteCmsApiListOptions = {},
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsApiListResponse<CmsCreatedOrigin>>> {
  return executeCmsApiPermission(
    getCmsAdminPermissions(),
    () => executeCmsApiList(
      database => new CmsCreatedOriginManager(database),
      options,
      undefined,
      databaseInstance
    ),
    databaseInstance
  )
}

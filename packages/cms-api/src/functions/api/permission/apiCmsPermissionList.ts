import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsPermissionManager } from '../../../classes/tables/CmsPermissionManager'
import type { ExecuteCmsApiListOptions } from '../common/executeCmsApiList'
import { executeCmsApiListCreatedOrigin } from '../common/executeCmsApiListCreatedOrigin'
import type {
  CmsApiListResponse,
  CmsApiResponse
} from '../../../types/cmsApiTypes'
import type {
  CmsDbCreatedOriginJson,
  CmsPermission
} from '../../../types/cmsDbTypes'

/**
 * Request options for querying a paginated list of CMS permissions /
 * Параметры запроса постраничного списка прав доступа CMS
 */
export interface ApiCmsPermissionListOptions extends ExecuteCmsApiListOptions {
  /** Filter by creation origin code / Фильтр по коду источника создания */
  createdOrigin?: string
}

/**
 * Fetches a filtered and paginated list of CMS permissions via `CmsPermissionManager` and wraps the result in a standard `executeCmsApi` response.
 *
 * Возвращает отфильтрованный и постраничный список прав доступа CMS через `CmsPermissionManager`, оборачивая результат в стандартный ответ `executeCmsApi`.
 * @param options Optional filtering, search, sorting, and pagination parameters / Необязательные параметры фильтрации, поиска, сортировки и пагинации
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with paginated permission records and metadata / Обёрнутый ответ API со списком прав доступа и метаданными пагинации
 */
export async function apiCmsPermissionList(
  options: ApiCmsPermissionListOptions = {},
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>> {
  return executeCmsApiListCreatedOrigin(
    database => new CmsPermissionManager(database),
    options,
    undefined,
    databaseInstance
  )
}

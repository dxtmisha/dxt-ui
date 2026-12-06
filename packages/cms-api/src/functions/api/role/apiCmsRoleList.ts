import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsRoleManager } from '../../../classes/tables/CmsRoleManager'
import type { ExecuteCmsApiListOptions } from '../common/executeCmsApiList'
import { executeCmsApiListCreatedOrigin } from '../common/executeCmsApiListCreatedOrigin'
import type {
  CmsApiListResponse,
  CmsApiResponse
} from '../../../types/cmsApiTypes'
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

/**
 * Request options for querying a paginated list of CMS roles /
 * Параметры запроса постраничного списка ролей CMS
 */
export interface ApiCmsRoleListOptions extends ExecuteCmsApiListOptions {
  /** Filter by creation origin code / Фильтр по коду источника создания */
  createdOrigin?: string
}

/**
 * Fetches a filtered and paginated list of CMS roles via `CmsRoleManager` and wraps the result in a standard `executeCmsApi` response.
 *
 * Возвращает отфильтрованный и постраничный список ролей CMS через `CmsRoleManager`, оборачивая результат в стандартный ответ `executeCmsApi`.
 * @param options Optional filtering, search, sorting, and pagination parameters / Необязательные параметры фильтрации, поиска, сортировки и пагинации
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with paginated role records and metadata / Обёрнутый ответ API со списком ролей и метаданными пагинации
 */
export async function apiCmsRoleList(
  options: ApiCmsRoleListOptions = {},
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsApiListResponse<CmsRoleJson>>> {
  return executeCmsApiListCreatedOrigin(
    database => new CmsRoleManager(database),
    options,
    undefined,
    databaseInstance
  )
}

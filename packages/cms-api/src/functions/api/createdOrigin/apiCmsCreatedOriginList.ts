import type { SQL } from 'drizzle-orm'

import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { CmsCreatedOriginManager } from '../../../classes/tables/CmsCreatedOriginManager'
import { executeCmsApiList } from '../common/executeCmsApiList'
import type {
  CmsApiListResponse,
  CmsApiResponse
} from '../../../types/cmsApiTypes'
import type {
  CmsCreatedOrigin,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

/**
 * Request options for querying a paginated list of CMS created origins /
 * Параметры запроса постраничного списка источников создания записей CMS
 */
export interface ApiCmsCreatedOriginListOptions {
  /** Text search query across code, name, and description / Текстовый поиск по коду, названию и описанию */
  search?: string
  /** Filter by system status / Фильтр по системному статусу */
  systemStatus?: CmsSystemStatus
  /** 1-based page number / Номер страницы (начиная с 1) */
  page?: number
  /** Maximum number of records per page / Максимальное количество записей на странице */
  limit?: number
  /** Number of records to skip / Количество пропускаемых записей */
  offset?: number
  /** SQL ORDER BY expression or list of expressions / SQL-выражение сортировки ORDER BY или список выражений */
  orderBy?: SQL | readonly (SQL | undefined)[]
}

/**
 * Fetches a filtered and paginated list of CMS created origins via `CmsCreatedOriginManager` and wraps the result in a standard `executeCmsApi` response.
 *
 * Возвращает отфильтрованный и постраничный список источников создания записей CMS через `CmsCreatedOriginManager`, оборачивая результат в стандартный ответ `executeCmsApi`.
 * @param options Optional filtering, search, sorting, and pagination parameters / Необязательные параметры фильтрации, поиска, сортировки и пагинации
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with paginated created origin records and metadata / Обёрнутый ответ API со списком источников создания и метаданными пагинации
 */
export async function apiCmsCreatedOriginList(
  options: ApiCmsCreatedOriginListOptions = {},
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsApiListResponse<CmsCreatedOrigin>>> {
  return executeCmsApiList(
    database => new CmsCreatedOriginManager(database),
    options,
    undefined,
    databaseInstance
  )
}

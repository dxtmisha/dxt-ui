import type { SQL } from 'drizzle-orm'

import type { CmsDbListSystemStatusAbstract } from '../../../classes/abstract/CmsDbListSystemStatusAbstract'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsSystemStatus } from '../../../types/cmsDbTypes'

/**
 * Request options for querying a paginated list of CMS entities /
 * Параметры запроса постраничного списка сущностей CMS
 */
export interface ExecuteCmsApiListOptions {
  /** Text search query / Текстовый поисковый запрос */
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
 * Executes a standard CMS entity list API flow: instantiates the list manager via `callback`, applies search, status filter, sorting, pagination, and optional custom preparation, and wraps `manager.toJSONList()` in `executeCmsApi`.
 *
 * Выполняет типовой API-сценарий получения списка сущностей CMS: создаёт менеджер списка через `callback`, применяет поиск, фильтр статуса, сортировку, пагинацию и необязательную дополнительную настройку, оборачивая `manager.toJSONList()` в `executeCmsApi`.
 * @param callback Factory returning a new entity list manager instance / Фабрика, возвращающая новый экземпляр менеджера списка
 * @param options Optional filtering, search, sorting, and pagination parameters / Необязательные параметры фильтрации, поиска, сортировки и пагинации
 * @param prepare Optional hook (sync or async) to apply entity-specific filters or query settings before serialization / Необязательный синхронный или асинхронный хук для применения специфичных фильтров или настроек запроса перед сериализацией
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with paginated records and metadata / Обёрнутый ответ API со списком записей и метаданными пагинации
 */
export async function executeCmsApiList<
  TManager extends CmsDbListSystemStatusAbstract,
  TOptions extends ExecuteCmsApiListOptions = ExecuteCmsApiListOptions,
  TResult = Awaited<ReturnType<TManager['toJSONList']>>
>(
  callback: (databaseInstance?: CmsDbInstance) => TManager,
  options: TOptions = {} as TOptions,
  prepare?: (manager: TManager, options: TOptions) => Promise<void> | void,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<TResult>> {
  return executeCmsApi(async () => {
    const manager = callback(databaseInstance)
      .setLimit(options?.limit)
      .setOffset(options?.offset)
      .setSearch(options?.search)
      .setSystemStatus(options?.systemStatus)
      .setOrderBy(options?.orderBy)

    if (options?.page !== undefined) {
      manager.setPage(options.page, options.limit)
    }

    if (prepare) {
      await prepare(manager, options)
    }

    return (await manager.toJSONList()) as TResult
  })
}

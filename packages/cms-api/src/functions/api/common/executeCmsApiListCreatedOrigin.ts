import type { CmsDbListSystemStatusAbstract } from '../../../classes/abstract/CmsDbListSystemStatusAbstract'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import {
  executeCmsApiList,
  type ExecuteCmsApiListOptions
} from './executeCmsApiList'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'

/**
 * Request options for querying a paginated list of CMS entities with `createdOrigin` filtering /
 * Параметры запроса постраничного списка сущностей CMS с фильтрацией по `createdOrigin`
 */
export interface ExecuteCmsApiListCreatedOriginOptions extends ExecuteCmsApiListOptions {
  /** Filter by creation origin code / Фильтр по коду источника создания */
  createdOrigin?: string
}

/**
 * Executes a CMS entity list API flow for managers extending `CmsDbListCreatedOriginAbstract`, automatically applying `createdOrigin` filtering in addition to standard list options and optional custom preparation.
 *
 * Выполняет типовой API-сценарий получения списка сущностей CMS для менеджеров на базе `CmsDbListCreatedOriginAbstract`, автоматически применяя фильтр `createdOrigin` в дополнение к стандартным параметрам списка и необязательной дополнительной настройке.
 * @param callback Factory returning a new entity list manager instance / Фабрика, возвращающая новый экземпляр менеджера списка
 * @param options Optional filtering, search, sorting, `createdOrigin`, and pagination parameters / Необязательные параметры фильтрации, поиска, сортировки, `createdOrigin` и пагинации
 * @param prepare Optional hook (sync or async) to apply entity-specific filters or query settings before serialization / Необязательный синхронный или асинхронный хук для применения специфичных фильтров или настроек запроса перед сериализацией
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with paginated records and metadata / Обёрнутый ответ API со списком записей и метаданными пагинации
 */
export async function executeCmsApiListCreatedOrigin<
  TManager extends CmsDbListSystemStatusAbstract & {
    setCreatedOrigin(createdOrigin?: string): TManager
  },
  TOptions extends ExecuteCmsApiListCreatedOriginOptions = ExecuteCmsApiListCreatedOriginOptions,
  TResult = Awaited<ReturnType<TManager['toJSONList']>>
>(
  callback: (databaseInstance?: CmsDbInstance) => TManager,
  options: TOptions = {} as TOptions,
  prepare?: (manager: TManager, options: TOptions) => Promise<void> | void,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<TResult>> {
  return executeCmsApiList<TManager, TOptions, TResult>(
    callback,
    options,
    async (manager, data) => {
      manager.setCreatedOrigin(data?.createdOrigin)

      if (prepare) {
        await prepare(manager, data)
      }
    },
    databaseInstance
  )
}

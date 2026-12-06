import { ErrorCenterThrow } from '@dxtmisha/functional-basic'

import type { CmsDbItemAbstract } from '../../../classes/abstract/CmsDbItemAbstract'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsDbItemJson } from '../../../types/cmsDbTypes'

/**
 * Request options for fetching a single CMS entity record by ID /
 * Параметры запроса одной записи сущности CMS по ID
 */
export interface ExecuteCmsApiGetOptions {
  /** Entity record identifier / Идентификатор записи сущности */
  id?: number
}

/**
 * Executes a standard CMS entity lookup API flow: instantiates the item via `callback`, loads the record via `load` (or by `options.id` by default), throws `errorGroup:notFound` when empty, and wraps the serialized JSON record in `executeCmsApi`.
 *
 * Выполняет типовой API-сценарий получения одной записи сущности CMS: создаёт экземпляр элемента через `callback`, загружает запись через `load` (или по `options.id` по умолчанию), выбрасывает `errorGroup:notFound` при отсутствии записи и оборачивает сериализованную JSON-запись в `executeCmsApi`.
 * @param callback Factory returning a new entity item instance / Фабрика, возвращающая новый экземпляр сущности
 * @param options Record lookup parameters (`id` and optional entity-specific fields) / Параметры поиска записи (`id` и необязательные поля сущности)
 * @param errorGroup ErrorCenter group name used for `notFound` errors / Имя группы ErrorCenter для ошибки `notFound`
 * @param load Custom loader callback overriding the default `id`-only lookup / Обработчик загрузки записи (по умолчанию поиск только по `id`)
 * @param databaseInstance Optional CMS database instance manager (defaults to global `useCmsDb().cmsDbInstance` inside entity constructor) / Необязательный менеджер экземпляра БД CMS (по умолчанию используется глобальный `useCmsDb().cmsDbInstance`)
 * @returns Wrapped API response with the found record or error response / Обёрнутый ответ API с найденной записью или ответ с ошибкой
 */
export async function executeCmsApiGet<
  TItem extends CmsDbItemAbstract,
  TOptions extends ExecuteCmsApiGetOptions = ExecuteCmsApiGetOptions,
  TResult = CmsDbItemJson<TItem>
>(
  callback: (databaseInstance?: CmsDbInstance) => TItem,
  options: TOptions,
  errorGroup: string,
  load: (item: TItem, options: TOptions) => Promise<void> | void = async (item, data) => {
    if (data?.id !== undefined) {
      await item.load(data.id)
    }
  },
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<TResult>> {
  return executeCmsApi(async () => {
    const item = callback(databaseInstance)

    await load(item, options)

    const record = await item.toJSON()

    if (!record) {
      ErrorCenterThrow.on({
        group: errorGroup,
        code: 'notFound',
        details: options
      })
    }

    return record as TResult
  })
}

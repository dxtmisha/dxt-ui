import type { CmsDbItemAbstract } from '../../../classes/abstract/CmsDbItemAbstract'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import {
  executeCmsApiGet,
  type ExecuteCmsApiGetOptions
} from './executeCmsApiGet'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsDbItemJson } from '../../../types/cmsDbTypes'

/**
 * Request options for fetching a single CMS entity by ID or unique code /
 * Параметры запроса одной записи сущности CMS по ID или уникальному коду
 */
export interface ExecuteCmsApiGetByCodeOptions extends ExecuteCmsApiGetOptions {
  /** Unique entity code / Уникальный код сущности */
  code?: string
}

/**
 * Executes a CMS entity lookup API flow supporting both `id` and `code` lookups: uses `item.load(id)` when `id` is provided, or `item.loadByCode(code, true)` when `code` is provided, throwing `errorGroup:notFound` when empty.
 *
 * Выполняет типовой API-сценарий получения одной записи сущности CMS по `id` или уникальному коду `code`: использует `item.load(id)` при наличии `id` или `item.loadByCode(code, true)` при наличии `code`, выбрасывая `errorGroup:notFound` при отсутствии записи.
 * @param callback Factory returning a new entity item instance supporting `loadByCode()` / Фабрика, возвращающая новый экземпляр сущности с поддержкой `loadByCode()`
 * @param options Record lookup parameters (`id` or `code`) / Параметры поиска записи (`id` или `code`)
 * @param errorGroup ErrorCenter group name used for `notFound` errors / Имя группы ErrorCenter для ошибки `notFound`
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the found record or error response / Обёрнутый ответ API с найденной записью или ответ с ошибкой
 */
export async function executeCmsApiGetByCode<
  TItem extends CmsDbItemAbstract & {
    loadByCode(code: string, isError?: boolean): Promise<unknown>
  },
  TOptions extends ExecuteCmsApiGetByCodeOptions = ExecuteCmsApiGetByCodeOptions,
  TResult = CmsDbItemJson<TItem>
>(
  callback: (databaseInstance?: CmsDbInstance) => TItem,
  options: TOptions,
  errorGroup: string,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<TResult>> {
  return executeCmsApiGet<TItem, TOptions, TResult>(
    callback,
    options,
    errorGroup,
    async (item, data) => {
      if (data?.id !== undefined) {
        await item.load(data.id)
      } else if (data?.code !== undefined) {
        await item.loadByCode(data.code, true)
      }
    },
    databaseInstance
  )
}

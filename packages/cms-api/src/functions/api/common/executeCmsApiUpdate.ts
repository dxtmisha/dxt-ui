import type { CmsDbItemAbstract } from '../../../classes/abstract/CmsDbItemAbstract'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsDbItemJson } from '../../../types/cmsDbTypes'

/**
 * Request options for updating an existing CMS entity record by ID /
 * Параметры запроса для обновления существующей записи сущности CMS по ID
 */
export interface ExecuteCmsApiUpdateOptions {
  /** Entity record identifier / Идентификатор записи сущности */
  id: number
}

/**
 * Executes a standard CMS entity update API flow: instantiates the item via `callback`, loads the record by `options.id`, applies partial updates via `.setData(options).update()`, and returns the serialized JSON record wrapped in `executeCmsApi`.
 *
 * Выполняет типовой API-сценарий обновления сущности CMS: создаёт экземпляр элемента через `callback`, загружает запись по `options.id`, применяет частичное обновление через `.setData(options).update()` и возвращает сериализованную JSON-запись в обёртке `executeCmsApi`.
 * @param callback Factory returning a new entity item instance / Фабрика, возвращающая новый экземпляр сущности
 * @param options Record identifier and partial fields to update / Идентификатор записи и частичные поля для обновления
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the updated record / Обёрнутый ответ API с обновлённой записью
 */
export async function executeCmsApiUpdate<
  TItem extends CmsDbItemAbstract,
  TOptions extends ExecuteCmsApiUpdateOptions = ExecuteCmsApiUpdateOptions,
  TResult = CmsDbItemJson<TItem>
>(
  callback: (databaseInstance?: CmsDbInstance) => TItem,
  options: TOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<TResult>> {
  return executeCmsApi(async () => {
    const item = await callback(databaseInstance)
      .load(options?.id)

    await item
      .setData(options as Parameters<TItem['setData']>[0])
      .update()

    return (await item.toJSON()) as TResult
  })
}

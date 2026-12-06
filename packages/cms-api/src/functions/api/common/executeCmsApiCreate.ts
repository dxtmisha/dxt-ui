import type { CmsDbItemAbstract } from '../../../classes/abstract/CmsDbItemAbstract'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type { CmsDbItemJson } from '../../../types/cmsDbTypes'

/**
 * Executes a standard CMS entity creation API flow: instantiates the item via `callback`, applies `options` with `setData()`, persists via `create()`, and returns the serialized JSON record wrapped in `executeCmsApi`.
 *
 * Выполняет типовой API-сценарий создания сущности CMS: создаёт экземпляр элемента через `callback`, применяет `options` через `setData()`, сохраняет запись через `create()` и возвращает сериализованную JSON-запись в обёртке `executeCmsApi`.
 * @param callback Factory returning a new entity item instance / Фабрика, возвращающая новый экземпляр сущности
 * @param options Payload fields passed to `setData()` / Данные создаваемой записи для передачи в `setData()`
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped API response with the created record / Обёрнутый ответ API с созданной записью
 */
export async function executeCmsApiCreate<
  TItem extends CmsDbItemAbstract,
  TOptions extends object = object,
  TResult = CmsDbItemJson<TItem>
>(
  callback: (databaseInstance?: CmsDbInstance) => TItem,
  options: TOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<TResult>> {
  return executeCmsApi(async () => {
    const item = await callback(databaseInstance)
      .setData(options as Parameters<TItem['setData']>[0])
      .create()

    return (await item.toJSON()) as TResult
  })
}

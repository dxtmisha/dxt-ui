import type { CmsDbSystemStatusAbstract } from '../../../classes/abstract/CmsDbSystemStatusAbstract'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'

/**
 * Request options for soft-deleting a CMS entity record by ID /
 * Параметры запроса для мягкого удаления записи сущности CMS по ID
 */
export interface ExecuteCmsApiDeleteOptions {
  /** Entity record identifier / Идентификатор записи сущности */
  id: number
}

/**
 * Executes a standard CMS entity soft-deletion API flow: instantiates the item via `callback`, loads the record by `options.id`, performs soft deletion via `.softDelete().update()`, and wraps the empty success response in `executeCmsApi`.
 *
 * Выполняет типовой API-сценарий мягкого удаления сущности CMS: создаёт экземпляр элемента через `callback`, загружает запись по `options.id`, выполняет мягкое удаление через `.softDelete().update()` и оборачивает пустой успешный ответ в `executeCmsApi`.
 * @param callback Factory returning a new entity item instance / Фабрика, возвращающая новый экземпляр сущности
 * @param options Record identifier options / Параметры с идентификатором записи
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Wrapped empty success API response or error response / Обёрнутый пустой успешный ответ API или ответ с ошибкой
 */
export async function executeCmsApiDelete<
  TItem extends CmsDbSystemStatusAbstract
>(
  callback: (databaseInstance?: CmsDbInstance) => TItem,
  options: ExecuteCmsApiDeleteOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<void>> {
  return executeCmsApi(async () => {
    const item = await callback(databaseInstance)
      .load(options?.id)

    await item.softDelete().update()
  })
}

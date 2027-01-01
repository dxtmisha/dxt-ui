import { inArray, type InferSelectModel } from 'drizzle-orm'

import { toIds } from '../../functions/to/toIds'
import { CmsDbListSearchAbstract } from './CmsDbListSearchAbstract'
import { CmsDbQuery } from '../CmsDbQuery'
import type { CmsDbItemAbstract } from './CmsDbItemAbstract'
import type { CmsApiListResponse } from '../../types/cmsApiTypes'
import type {
  CmsDbIdData,
  CmsDbItemJson,
  CmsIdTable
} from '../../types/cmsDbTypes'

/**
 * Abstract base class extending CmsDbListSearchAbstract with database list queries (`getList`, `getByIds`, `getTotal`, `hasMore`), item wrapping, and JSON serialization (`toJSON`, `toJSONList`, `toJSONByIds`, `toJSONString`, `toJSONStringByIds`).
 *
 * Абстрактный базовый класс, расширяющий CmsDbListSearchAbstract запросами списков к БД (`getList`, `getByIds`, `getTotal`, `hasMore`), оборачиванием записей и сериализацией в JSON (`toJSON`, `toJSONList`, `toJSONByIds`, `toJSONString`, `toJSONStringByIds`).
 */
export abstract class CmsDbListAbstract<
  TTable extends CmsIdTable = CmsIdTable,
  TData extends CmsDbIdData = CmsDbIdData,
  TItem extends CmsDbItemAbstract<TTable, TData> = CmsDbItemAbstract<TTable, TData>,
  TListRow extends object = InferSelectModel<TTable>
> extends CmsDbListSearchAbstract<TTable> {
  /**
   * Checks whether more matching records exist beyond the current pagination window (`offset + limit`).
   *
   * Проверяет, существуют ли ещё подходящие записи за пределами текущей страницы (`offset + limit`).
   * @returns True if at least one more record exists / True, если существует ещё хотя бы одна запись
   */
  async hasMore(): Promise<boolean> {
    const baseTable = this.getBaseTable()
    const orderBy = this.getOrderBy()
    const nextRows = await CmsDbQuery.find<{ id: number }>(
      this.databaseInstance.get(),
      baseTable,
      this.getWhereCondition(),
      {
        select: { id: baseTable.id },
        ...(orderBy ? { orderBy } : {}),
        limit: 1,
        offset: this.getOffset() + this.getLimit()
      },
      this.errorGroup
    )

    return nextRows.length > 0
  }

  /**
   * Finds multiple entities wrapped in item instances by their identifiers.
   *
   * Находит список записей в обёртках экземпляров сущности по массиву идентификаторов.
   * @param ids Optional record identifiers / Необязательные идентификаторы записей
   * @returns List of wrapped entity items / Список найденных экземпляров обёртки
   */
  async getByIds(ids?: readonly number[]): Promise<TItem[]> {
    const validIds = toIds(ids)

    if (validIds.length === 0) {
      return []
    }

    const baseTable = this.getBaseTable()
    const orderBy = this.getOrderBy()

    return this.wrapItems(
      await CmsDbQuery.find<TListRow>(
        this.databaseInstance.get(),
        baseTable,
        inArray(baseTable.id, validIds),
        {
          select: this.getSelect(),
          ...(orderBy ? { orderBy } : {})
        },
        this.errorGroup
      )
    )
  }

  /**
   * Returns a paginated and filtered list of entity item wrappers using the current select, orderBy, pagination, and filter settings.
   *
   * Возвращает постраничный отфильтрованный список обёрток записей с текущими настройками выборки колонок, сортировки, пагинации и фильтрации.
   * @returns List of wrapped entity items / Список экземпляров обёртки записи
   */
  async getList(): Promise<TItem[]> {
    const orderBy = this.getOrderBy()

    return this.wrapItems(
      await CmsDbQuery.find<TListRow>(
        this.databaseInstance.get(),
        this.getBaseTable(),
        this.getWhereCondition(),
        {
          select: this.getSelect(),
          ...(orderBy ? { orderBy } : {}),
          limit: this.getLimit(),
          offset: this.getOffset()
        },
        this.errorGroup
      )
    )
  }

  /**
   * Counts total matching records for the active filter conditions.
   *
   * Подсчитывает общее количество записей, соответствующих активным условиям фильтрации.
   * @returns Total number of matching records / Общее количество подходящих записей
   */
  async getTotal(): Promise<number> {
    return CmsDbQuery.count(
      this.databaseInstance.get(),
      this.getBaseTable(),
      this.getWhereCondition(),
      this.errorGroup
    )
  }

  /**
   * Returns plain object representations of the entity records returned by `getList()` for JSON serialization.
   *
   * Возвращает массив объектов с данными записей сущности, полученных через `getList()`, для сериализации в JSON.
   * @returns List of entity record snapshots / Список копий записей сущности
   */
  async toJSON(): Promise<CmsDbItemJson<TItem>[]> {
    return this.toListJSON(await this.getList())
  }

  /**
   * Returns plain object representations of the entity records returned by `getByIds()` for JSON serialization.
   *
   * Возвращает массив объектов с данными записей сущности, полученных через `getByIds()`, для сериализации в JSON.
   * @param ids Optional record identifiers / Необязательные идентификаторы записей
   * @returns List of entity record snapshots / Список копий записей сущности
   */
  async toJSONByIds(ids?: readonly number[]): Promise<CmsDbItemJson<TItem>[]> {
    return this.toListJSON(await this.getByIds(ids))
  }

  /**
   * Returns a paginated list payload (`{ items, meta }`), skipping `getList()` when `total === 0` or `offset >= total`.
   *
   * Возвращает объект постраничного списка с метаданными пагинации (`{ items, meta }`), пропуская запрос `getList()`, если `total === 0` или `offset >= total`.
   * @returns Paginated list payload / Объект списка с метаданными пагинации
   */
  async toJSONList(): Promise<CmsApiListResponse<CmsDbItemJson<TItem>>> {
    const limit = this.getLimit()
    const offset = this.getOffset()
    const page = this.getPage()
    const total = await this.getTotal()
    const totalPages = total > 0 ? Math.ceil(total / limit) : 0
    const items = total > 0 && offset < total
      ? await this.toJSON()
      : []

    return {
      items,
      meta: {
        total,
        page,
        limit,
        offset,
        totalPages,
        hasMore: offset + limit < total
      }
    }
  }

  /**
   * Returns a JSON string representation of the entity records returned by `getList()`.
   *
   * Возвращает JSON-строку со списком данных записей сущности, полученных через `getList()`.
   * @returns Serialized list of entity records / Сериализованный список записей сущности
   */
  async toJSONString(): Promise<string> {
    return JSON.stringify(await this.toJSON())
  }

  /**
   * Returns a JSON string representation of the entity records returned by `getByIds()`.
   *
   * Возвращает JSON-строку со списком данных записей сущности, полученных через `getByIds()`.
   * @param ids Optional record identifiers / Необязательные идентификаторы записей
   * @returns Serialized list of entity records / Сериализованный список записей сущности
   */
  async toJSONStringByIds(ids?: readonly number[]): Promise<string> {
    return JSON.stringify(await this.toJSONByIds(ids))
  }

  /**
   * Converts wrapped entity item instances into plain object representations for JSON serialization.
   *
   * Преобразует обёрнутые экземпляры сущности в массив объектов с данными для сериализации в JSON.
   * @param list List of wrapped entity items / Список экземпляров обёртки сущности
   * @returns List of entity record snapshots / Список копий записей сущности
   */
  protected async toListJSON(list: readonly TItem[]): Promise<CmsDbItemJson<TItem>[]> {
    if (list.length === 0) {
      return []
    }

    const records = await Promise.all(list.map(item => item.toJSON()))
    const result: CmsDbItemJson<TItem>[] = []

    for (const record of records) {
      if (record !== undefined) {
        result.push(record as CmsDbItemJson<TItem>)
      }
    }

    return result
  }

  /**
   * Wraps an entity record into a concrete item instance.
   *
   * Оборачивает запись сущности в экземпляр обёртки.
   * @param record Entity record / Запись сущности
   * @returns Wrapped entity item instance / Экземпляр обёртки сущности
   */
  protected abstract wrapItem(record: TData): TItem

  /**
   * Converts database rows into wrapped entity items.
   * Subclasses with relations can override this method to batch-attach related data.
   *
   * Преобразует строки из БД в обёрнутые экземпляры сущности.
   * Подклассы со связями могут переопределить этот метод для пакетной загрузки связанных данных.
   * @param rows Selected table rows / Выбранные строки таблицы
   * @returns List of wrapped entity item instances / Список экземпляров обёртки сущности
   */
  protected async wrapItems(
    rows: readonly TListRow[]
  ): Promise<TItem[]> {
    return rows.map(row => this.wrapItem(row as unknown as TData))
  }
}

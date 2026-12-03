import {
  and,
  inArray,
  type SQL
} from 'drizzle-orm'
import type { SelectedFields } from 'drizzle-orm/pg-core'
import {
  toArray,
  toLimit,
  toOffset
} from '@dxtmisha/functional-basic'

import { toIds } from '../../functions/to/toIds'
import { CmsDbAbstract } from './CmsDbAbstract'
import { CmsDbQuery } from '../CmsDbQuery'
import type { CmsDbItemAbstract } from './CmsDbItemAbstract'
import type {
  CmsDbIdData,
  CmsDbItemJson,
  CmsIdTable
} from '../../types/cmsDbTypes'

/**
 * Abstract base class for managing CMS database entity lists and collections.
 *
 * Абстрактный базовый класс для управления списками и коллекциями записей сущностей БД CMS.
 */
export abstract class CmsDbListAbstract<
  TTable extends CmsIdTable = CmsIdTable,
  TData extends CmsDbIdData = CmsDbIdData,
  TItem extends CmsDbItemAbstract<TTable, TData> = CmsDbItemAbstract<TTable, TData>,
  TListRow extends object = TTable['$inferSelect']
> extends CmsDbAbstract<TTable> {
  /** Maximum number of records per page / Максимальное количество записей на странице */
  protected limit: number = toLimit()

  /** Number of records to skip for pagination / Количество пропускаемых записей для пагинации */
  protected offset: number = toOffset()

  /** Optional selected columns map for list queries / Необязательный набор выбираемых колонок для запросов списка */
  protected select?: SelectedFields

  /** List of SQL WHERE filter conditions combined via logical AND / Список SQL-условий фильтрации WHERE, объединяемых через логическое AND */
  protected whereConditions: SQL[] = []

  /**
   * Checks whether more matching records exist beyond the current pagination window (`offset + limit`).
   *
   * Проверяет, существуют ли ещё подходящие записи за пределами текущей страницы (`offset + limit`).
   * @returns True if at least one more record exists / True, если существует ещё хотя бы одна запись
   */
  async hasMore(): Promise<boolean> {
    const baseTable = this.getBaseTable()
    const nextRows = await CmsDbQuery.find<{ id: number }>(
      this.databaseInstance.get(),
      baseTable,
      this.getWhereCondition(),
      {
        select: { id: baseTable.id },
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

    return this.wrapItems(
      await CmsDbQuery.find<TListRow>(
        this.databaseInstance.get(),
        baseTable,
        inArray(baseTable.id, validIds),
        {
          select: this.getSelect()
        },
        this.errorGroup
      )
    )
  }

  /**
   * Returns the current pagination limit.
   *
   * Возвращает текущий лимит выборки записей.
   * @returns Clamped positive integer limit / Ограниченный положительный целочисленный лимит
   */
  getLimit(): number {
    return this.limit
  }

  /**
   * Returns the current pagination offset.
   *
   * Возвращает текущее смещение выборки записей.
   * @returns Non-negative integer offset / Неотрицательное целочисленное смещение
   */
  getOffset(): number {
    return this.offset
  }

  /**
   * Returns a paginated and filtered list of entity item wrappers using the current select, pagination, and filter settings.
   *
   * Возвращает постраничный отфильтрованный список обёрток записей с текущими настройками выборки колонок, пагинации и фильтрации.
   * @returns List of wrapped entity items / Список экземпляров обёртки записи
   */
  async getList(): Promise<TItem[]> {
    return this.wrapItems(
      await CmsDbQuery.find<TListRow>(
        this.databaseInstance.get(),
        this.getBaseTable(),
        this.getWhereCondition(),
        {
          select: this.getSelect(),
          limit: this.getLimit(),
          offset: this.getOffset()
        },
        this.errorGroup
      )
    )
  }

  /**
   * Returns the selected columns map for list queries, or undefined when all table columns are selected.
   *
   * Возвращает карту выбираемых колонок для запросов списка или undefined, если выбираются все колонки таблицы.
   * @returns Selected columns map or undefined / Набор выбираемых колонок или undefined
   */
  getSelect(): SelectedFields | undefined {
    return this.select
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
   * Returns the combined SQL WHERE predicate built from active filter conditions, or undefined when no conditions are set.
   *
   * Возвращает объединённый SQL-предикат WHERE из активных условий фильтрации или undefined, если условия не заданы.
   * @returns Combined SQL predicate or undefined / Объединённый SQL-предикат или undefined
   */
  getWhereCondition(): SQL | undefined {
    if (this.whereConditions.length === 0) {
      return undefined
    }

    if (this.whereConditions.length === 1) {
      return this.whereConditions[0]
    }

    return and(...this.whereConditions)
  }

  /**
   * Sets and clamps the pagination limit using `toLimit()`.
   *
   * Устанавливает и ограничивает лимит выборки записей через `toLimit()`.
   * @param limit Requested maximum number of records / Запрошенное максимальное количество записей
   * @returns Current list instance / Текущий экземпляр списка
   */
  setLimit(limit?: number): this {
    this.limit = toLimit(limit)

    return this
  }

  /**
   * Sets and normalizes the pagination offset using `toOffset()`.
   *
   * Устанавливает и нормализует смещение выборки записей через `toOffset()`.
   * @param offset Requested number of records to skip / Запрошенное количество пропускаемых записей
   * @returns Current list instance / Текущий экземпляр списка
   */
  setOffset(offset?: number): this {
    this.offset = toOffset(offset)

    return this
  }

  /**
   * Sets the selected columns map for list queries, or resets it to select all table columns when undefined.
   *
   * Задаёт карту выбираемых колонок для запросов списка или сбрасывает её для выборки всех колонок таблицы при передаче undefined.
   * @param select Optional selected columns map / Необязательный набор выбираемых колонок
   * @returns Current list instance / Текущий экземпляр списка
   */
  setSelect(select?: SelectedFields): this {
    this.select = select

    return this
  }

  /**
   * Replaces the active SQL WHERE filter conditions with a single predicate, an array of predicates (ignoring undefined entries), or clears them when undefined.
   *
   * Заменяет активные SQL-условия фильтрации WHERE одним предикатом, массивом предикатов (игнорируя значения undefined) или очищает их при передаче undefined.
   * @param whereCondition SQL predicate, list of optional SQL predicates, or undefined / SQL-предикат, список необязательных SQL-предикатов или undefined
   * @returns Current list instance / Текущий экземпляр списка
   */
  setWhereCondition(whereCondition?: SQL | readonly (SQL | undefined)[]): this {
    if (whereCondition === undefined) {
      this.whereConditions = []
    } else {
      const conditionList: readonly (SQL | undefined)[] = toArray(whereCondition)
      this.whereConditions = conditionList.filter(
        (condition): condition is SQL => condition !== undefined
      )
    }

    return this
  }

  /**
   * Appends a SQL WHERE filter predicate to the active filter conditions when defined.
   *
   * Добавляет SQL-предикат фильтрации WHERE к активным условиям, если он задан.
   * @param whereCondition Optional SQL predicate to append / Необязательный SQL-предикат для добавления
   * @returns Current list instance / Текущий экземпляр списка
   */
  addWhereCondition(whereCondition?: SQL): this {
    if (whereCondition) {
      this.whereConditions.push(whereCondition)
    }

    return this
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

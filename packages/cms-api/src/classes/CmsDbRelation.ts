import type { InferSelectModel } from 'drizzle-orm'
import { useCmsDb } from '../composables/useCmsDb'
import { CmsDbQuery } from './CmsDbQuery'
import { CmsVerification } from './CmsVerification'
import type { CmsDbInstance } from './CmsDbInstance'
import type {
  CmsDbIdData,
  CmsDbRelationCacheEntry,
  CmsDbRelationItemsOptions,
  CmsIdTable
} from '../types/cmsDbTypes'

/**
 * Manages lazy loading and per-entity caching of related CMS entity item lists queried through junction tables.
 *
 * Управляет ленивой загрузкой и кэшированием списков связанных сущностей CMS, выбираемых через связующие таблицы.
 */
export class CmsDbRelation {
  /** Cached related item lists keyed by relation name / Кэшированные списки связанных элементов по ключу связи */
  protected readonly cache = new Map<string, CmsDbRelationCacheEntry>()

  /**
   * Initializes the relation loader and cache helper with a source ID getter, database instance manager, and optional error group.
   *
   * Инициализирует помощник загрузки и кэширования связей с геттером идентификатора исходной сущности, менеджером БД и необязательной группой ошибок.
   * @param getSourceId Callback returning the current source entity ID / Функция, возвращающая текущий ID исходной сущности
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   * @param errorGroup Optional ErrorCenter error group / Необязательная группа ошибок ErrorCenter
   */
  constructor(
    protected readonly getSourceId: () => number | undefined,
    protected readonly databaseInstance: CmsDbInstance = useCmsDb().cmsDbInstance,
    protected readonly errorGroup?: string
  ) {}

  /**
   * Checks whether a cached entry exists for the specified relation key.
   *
   * Проверяет, существует ли кэшированная запись для указанного ключа связи.
   * @param key Relation cache key / Ключ кэша связи
   * @returns True if relation is cached / True, если связь присутствует в кэше
   */
  has(key: string): boolean {
    return this.cache.has(key)
  }

  /**
   * Loads (or returns from cache) related entity items linked to the current source entity through a junction table.
   *
   * Загружает (или возвращает из кэша) список связанных экземпляров сущностей через связующую таблицу для текущей исходной сущности.
   * @param options Junction relation loading and wrapping options / Параметры загрузки и оборачивания связанных записей
   * @returns Cached or newly loaded list of wrapped item instances / Кэшированный или загруженный список экземпляров сущностей
   */
  async getItems<
    TTargetTable extends CmsIdTable,
    TItem
  >(
    options: CmsDbRelationItemsOptions<TTargetTable, TItem>
  ): Promise<TItem[]> {
    const sourceId = this.getSourceId()

    if (!CmsVerification.isPositiveInteger(sourceId, false)) {
      this.reset(options.key)

      return []
    }

    const cached = this.cache.get(options.key)

    if (
      cached
      && cached.id === sourceId
    ) {
      return [...cached.items as TItem[]]
    }

    const items = this.wrapItems(
      await this.getRecords(sourceId, options),
      options
    )

    if (this.getSourceId() === sourceId) {
      this.cache.set(options.key, {
        id: sourceId,
        items
      })
    }

    return [...items]
  }

  /**
   * Clears cached relation items for a specific relation key or clears the entire relation cache when omitted.
   *
   * Очищает кэш связанных элементов по указанному ключу связи или полностью очищает кэш связей, если ключ не передан.
   * @param key Optional relation cache key / Необязательный ключ кэша связи
   * @returns Current relation helper instance / Текущий экземпляр помощника связей
   */
  reset(key?: string): this {
    if (key !== undefined) {
      this.cache.delete(key)
    } else {
      this.cache.clear()
    }

    return this
  }

  /**
   * Queries related target table records from the database for the specified source entity ID.
   *
   * Загружает связанные записи целевой таблицы из базы данных для указанного идентификатора исходной сущности.
   * @param sourceId Source entity identifier / Идентификатор исходной сущности
   * @param options Junction relation loading options / Параметры загрузки связанных записей
   * @returns List of related target table records / Список связанных записей целевой таблицы
   */
  protected async getRecords<
    TTargetTable extends CmsIdTable,
    TItem
  >(
    sourceId: number,
    options: CmsDbRelationItemsOptions<TTargetTable, TItem>
  ): Promise<InferSelectModel<TTargetTable>[]> {
    return CmsDbQuery.findByRelation(
      this.databaseInstance.get(),
      {
        relationTable: options.relationTable,
        sourceColumn: options.sourceColumn,
        sourceId,
        targetColumn: options.targetColumn,
        targetTable: options.targetTable,
        orderBy: options.orderBy
      },
      this.errorGroup
    )
  }

  /**
   * Wraps target table records into entity item instances using the configured item constructor.
   *
   * Оборачивает записи целевой таблицы в экземпляры сущностей с помощью переданного конструктора.
   * @param records List of target table records / Список записей целевой таблицы
   * @param options Junction relation loading and wrapping options / Параметры загрузки и оборачивания связанных записей
   * @returns List of wrapped entity item instances / Список обёрнутых экземпляров сущностей
   */
  protected wrapItems<
    TTargetTable extends CmsIdTable,
    TItem
  >(
    records: readonly InferSelectModel<TTargetTable>[],
    options: CmsDbRelationItemsOptions<TTargetTable, TItem>
  ): TItem[] {
    return records.map(
      record => new options.ItemClass(
        record as Partial<InferSelectModel<TTargetTable> & CmsDbIdData>,
        this.databaseInstance
      )
    )
  }
}

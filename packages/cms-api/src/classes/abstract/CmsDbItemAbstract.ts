import {
  eq,
  type SQL
} from 'drizzle-orm'
import {
  ErrorCenterThrow,
  hasKeys,
  isObjectNotArray,
  isPrototypeKey
} from '@dxtmisha/functional-basic'

import { CmsDbValuesAbstract } from './CmsDbValuesAbstract'
import { CmsDbQuery } from '../CmsDbQuery'
import { CmsDbRelation } from '../CmsDbRelation'
import { CmsVerification } from '../CmsVerification'
import type { CmsDbInstance } from '../CmsDbInstance'
import type {
  CmsDbIdData,
  CmsIdTable
} from '../../types/cmsDbTypes'

/**
 * Abstract base class for CMS database entity item wrappers providing shared record getters, updates, reloads, and deletion.
 *
 * Абстрактный базовый класс для обёрток записей сущностей БД CMS с общими геттерами, обновлением, перезагрузкой и удалением.
 */
export abstract class CmsDbItemAbstract<
  TTable extends CmsIdTable = CmsIdTable,
  TData extends CmsDbIdData = CmsDbIdData,
  TFilled extends object = object
> extends CmsDbValuesAbstract<TTable> {
  /** Local entity record snapshot / Локальный снимок записи сущности */
  protected data?: TData

  /** Unsaved field changes recorded via `setData()` / Несохранённые изменения полей, внесённые через `setData()` */
  protected changedData?: Partial<TData>

  /** Lazily initialized relation loader and cache helper / Лениво инициализируемый помощник загрузки и кэширования связей */
  protected relation?: CmsDbRelation

  /**
   * Initializes an entity item wrapper with its table schema, optional trusted record snapshot, and optional database instance manager.
   * Initial `data` is treated as a trusted snapshot (e.g. loaded from the database) and assigned directly without filtering; use `setData()` for untrusted or partial updates.
   *
   * Инициализирует обёртку записи сущности со схемой таблицы, необязательным доверенным снимком записи и необязательным менеджером БД.
   * Исходные `data` считаются безопасными (например, загруженными из БД) и присваиваются напрямую без проверки и фильтрации; для внешних или частичных обновлений используйте `setData()`.
   * @param table Drizzle PostgreSQL table schema / Схема таблицы Drizzle PostgreSQL
   * @param data Optional trusted partial or full entity record snapshot / Необязательный доверенный частичный или полный снимок записи сущности
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    table: TTable,
    data?: Partial<TData>,
    databaseInstance?: CmsDbInstance
  ) {
    super(table, databaseInstance)

    if (isObjectNotArray(data) && hasKeys<TData>(data)) {
      this.data = { ...data } as TData
    }
  }

  /**
   * Checks whether the local record snapshot has a valid positive integer identifier.
   *
   * Проверяет, содержит ли локальный снимок записи корректный положительный целочисленный идентификатор.
   * @returns True if record ID is present and valid / True, если идентификатор записи присутствует и корректен
   */
  hasId(): this is {
    getId(): number
    getData(): TData
  } & TFilled & this {
    return this.hasData()
      && CmsVerification.isPositiveInteger(this.getId(), false)
  }

  /**
   * Returns the entity identifier.
   *
   * Возвращает идентификатор записи.
   * @returns Record identifier or undefined / Идентификатор записи или undefined
   */
  getId(): number | undefined {
    return this.data?.id
  }

  /**
   * Returns a shallow cloned snapshot of the entity record.
   *
   * Возвращает неглубокую копию записи сущности.
   * @returns Entity record snapshot or undefined / Копия записи сущности или undefined
   */
  getData(): TData | undefined {
    return hasKeys<TData>(this.data) ? { ...this.data } : undefined
  }

  /**
   * Updates the local record snapshot by merging allowed partial fields or storing them when no snapshot exists, ignoring forbidden columns and tracking modified fields for partial updates.
   *
   * Обновляет локальный снимок записи, объединяя разрешённые переданные поля с текущими данными или сохраняя их при отсутствии снимка, игнорируя запрещённые колонки и фиксируя изменённые поля для частичного обновления.
   * @param data Optional partial or full entity record data / Необязательные частичные или полные данные записи сущности
   * @returns Current item instance / Текущий экземпляр сущности
   */
  setData(data?: Partial<TData>): this {
    const allowedData = this.filterAllowedData(data)

    if (hasKeys(allowedData)) {
      this.data = this.data
        ? { ...this.data, ...allowedData }
        : allowedData as TData
      this.changedData = this.changedData
        ? { ...this.changedData, ...allowedData }
        : { ...allowedData }
    }

    return this
  }

  /**
   * Updates modified fields of this entity in the database using unsaved changes recorded via `setData()`.
   * Throws an `errorGroup:notFound` error when the item has no valid ID, and skips the database query when there are no unsaved changes.
   *
   * Обновляет изменённые поля этой записи в базе данных на основе несохранённых изменений из `setData()`.
   * Выбрасывает ошибку `errorGroup:notFound`, если у записи нет корректного ID, и пропускает запрос к БД при отсутствии несохранённых изменений.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  async update(): Promise<this> {
    if (!this.hasId()) {
      ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'notFound',
        details: { id: this.getId() }
      })
    }

    if (!this.hasChanges()) {
      return this
    }

    const values = this.buildUpdateValues(this.getChangedData())
    const updatedRecord = hasKeys(values)
      ? await CmsDbQuery.update<TData, TTable>(
          this.databaseInstance.get(),
          this.getBaseTable(),
          this.getWhereId(),
          values,
          this.errorGroup
        )
      : undefined

    if (!updatedRecord) {
      ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'update',
        details: { id: this.getId() }
      })
    }

    this.data = updatedRecord
    this.changedData = undefined
    return this
  }

  /**
   * Resets the local record snapshot, unsaved field changes, and cached relation lists.
   *
   * Сбрасывает локальный снимок записи, несохранённые изменения полей и кэшированные списки связей.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  reset(): this {
    this.data = undefined
    this.changedData = undefined
    this.relation?.reset()

    return this
  }

  /**
   * Creates a new entity record in the database from the local record snapshot and stores the created snapshot on this item.
   *
   * Создаёт новую запись сущности в базе данных из локального снимка данных и сохраняет созданные данные в текущем экземпляре.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  async create(): Promise<this> {
    if (await this.existsInDatabase()) {
      ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'create',
        details: { id: this.getId() }
      })
    }

    const values = this.buildCreateValues(this.getData())
    const createdRecord = hasKeys(values)
      ? await CmsDbQuery.insert<TData, TTable>(
          this.databaseInstance.get(),
          this.getBaseTable(),
          values,
          this.errorGroup
        )
      : undefined

    if (!createdRecord) {
      ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'create'
      })
    }

    this.data = createdRecord
    this.changedData = undefined

    return this
  }

  /**
   * Permanently deletes this entity record from the database.
   *
   * Безвозвратно удаляет эту запись из базы данных.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  async delete(): Promise<this> {
    if (!this.hasId()) {
      return this
    }

    const deleted = await CmsDbQuery.delete(
      this.databaseInstance.get(),
      this.getBaseTable(),
      this.getWhereId(),
      this.errorGroup
    )

    if (!deleted) {
      ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'delete',
        details: { id: this.getId() }
      })
    }

    return this.reset()
  }

  /**
   * Checks whether this entity record exists in the database.
   *
   * Проверяет наличие этой записи в базе данных.
   * @returns True if record exists in the database / True, если запись существует в базе данных
   */
  async existsInDatabase(): Promise<boolean> {
    if (!this.hasId()) {
      return false
    }

    return CmsDbQuery.has(
      this.databaseInstance.get(),
      this.getBaseTable(),
      this.getWhereId(),
      this.errorGroup
    )
  }

  /**
   * Loads an entity record by positive integer identifier from the database into the local snapshot.
   * Throws `cms-verification:invalidId` when `id` is not a positive safe integer.
   *
   * Загружает запись сущности по положительному целочисленному идентификатору из базы данных в локальный снимок.
   * Выбрасывает ошибку `cms-verification:invalidId`, если `id` не является положительным целым числом.
   * @param id Record identifier / Идентификатор записи
   * @returns Current item instance / Текущий экземпляр сущности
   */
  async load(id: number): Promise<this> {
    CmsVerification.isPositiveInteger(id)

    this.data = await CmsDbQuery.findOne<TData>(
      this.databaseInstance.get(),
      this.getBaseTable(),
      this.getWhereId(id),
      undefined,
      this.errorGroup
    )
    this.changedData = undefined
    this.relation?.reset()

    return this
  }

  /**
   * Reloads this entity's data from the database.
   *
   * Перезагружает данные этой записи из базы данных.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  async reload(): Promise<this> {
    if (!this.hasId()) {
      return this.reset()
    }

    return this.load(this.getId())
  }

  /**
   * Persists the current record snapshot to the database by updating an existing record or creating a new one.
   *
   * Сохраняет текущий снимок записи в базу данных: обновляет существующую запись при наличии ID или создаёт новую.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  async save(): Promise<this> {
    if (this.hasId()) {
      return this.update()
    }

    return this.create()
  }

  /**
   * Returns a plain object representation of the entity record for JSON serialization.
   *
   * Возвращает объект с данными записи сущности для сериализации в JSON.
   * @returns Entity record snapshot or undefined / Копия записи сущности или undefined
   */
  async toJSON(): Promise<TData | undefined> {
    return this.getData()
  }

  /**
   * Returns a JSON string representation of the entity record.
   *
   * Возвращает JSON-строку с данными записи сущности.
   * @returns Serialized entity record / Сериализованная запись сущности
   */
  async toJSONString(): Promise<string> {
    return JSON.stringify(await this.toJSON() ?? {})
  }

  /**
   * Checks whether the local record snapshot has unsaved field changes recorded via `setData()`.
   *
   * Проверяет, содержит ли локальный снимок записи несохранённые изменения полей, внесённые через `setData()`.
   * @returns True if there are unsaved changes / True, если есть несохранённые изменения
   */
  protected hasChanges(): boolean {
    return hasKeys(this.changedData)
  }

  /**
   * Checks whether the local record snapshot exists and contains at least one field.
   *
   * Проверяет, существует ли локальный снимок записи и содержит ли он хотя бы одно поле.
   * @returns True if record snapshot is present and non-empty / True, если снимок записи существует и не пуст
   */
  protected hasData(): this is {
    getData(): TData
  } & TFilled & this {
    return hasKeys(this.data)
  }

  /**
   * Returns a shallow cloned snapshot of unsaved fields modified via `setData()`.
   *
   * Возвращает неглубокую копию несохранённых полей, изменённых через `setData()`.
   * @returns Modified fields snapshot or undefined / Копия изменённых полей или undefined
   */
  protected getChangedData(): Partial<TData> | undefined {
    return hasKeys<Partial<TData>>(this.changedData) ? { ...this.changedData } : undefined
  }

  /**
   * Returns the list of column names forbidden for modification in the current record state.
   *
   * Возвращает список имён колонок, запрещённых к изменению для текущего состояния записи.
   * @returns List of forbidden column names / Список запрещённых имён колонок
   */
  protected getForbiddenColumns(): readonly string[] {
    return this.hasId()
      ? this.getForbiddenUpdateColumns()
      : this.getForbiddenCreateColumns()
  }

  /**
   * Returns the lazily initialized CmsDbRelation helper for loading and caching related entity items.
   *
   * Возвращает лениво инициализируемый экземпляр CmsDbRelation для загрузки и кэширования связанных сущностей.
   * @returns CmsDbRelation helper instance / Экземпляр CmsDbRelation
   */
  protected getRelation(): CmsDbRelation {
    if (!this.relation) {
      this.relation = new CmsDbRelation(
        () => this.getId(),
        this.databaseInstance,
        this.errorGroup
      )
    }

    return this.relation
  }

  /**
   * Builds a Drizzle equality predicate matching the specified or current item ID on the bound table.
   *
   * Формирует SQL-условие равенства по указанному или текущему идентификатору элемента в привязанной таблице.
   * @param id Record identifier; defaults to the current item ID / Идентификатор записи; по умолчанию текущий ID элемента
   * @returns SQL equality predicate / SQL-условие равенства по ID
   */
  protected getWhereId(id: number = this.getId() ?? 0): SQL {
    CmsVerification.isPositiveInteger(id)

    return eq(this.getBaseTable().id, id)
  }

  /**
   * Filters out forbidden columns, prototype pollution keys, and undefined values from partial record data before updating the local snapshot.
   *
   * Исключает запрещённые колонки, ключи прототипа и значения undefined из частичных данных записи перед обновлением локального снимка.
   * @param data Optional partial or full entity record data / Необязательные частичные или полные данные записи сущности
   * @returns Filtered partial entity record data / Отфильтрованные частичные данные записи сущности
   */
  private filterAllowedData(data?: Partial<TData>): Partial<TData> {
    const allowedData: Record<string, unknown> = {}

    if (!isObjectNotArray(data)) {
      return allowedData as Partial<TData>
    }

    const entries = Object.entries(data)
    if (entries.length === 0) {
      return allowedData as Partial<TData>
    }

    const forbiddenColumnSet = new Set(this.getForbiddenColumns())

    for (const [key, value] of entries) {
      if (
        value === undefined
        || isPrototypeKey(key)
        || forbiddenColumnSet.has(key)
      ) {
        continue
      }

      allowedData[key] = value
    }

    return allowedData as Partial<TData>
  }
}

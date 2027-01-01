import {
  count,
  eq,
  type SQL,
  type InferInsertModel,
  type InferSelectModel
} from 'drizzle-orm'
import type { PgTable, SelectedFields } from 'drizzle-orm/pg-core'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import {
  ErrorCenterThrow,
  isObjectNotArray
} from '@dxtmisha/functional-basic'

import { toOrderBy } from '../functions/to/toOrderBy'
import { CMS_DB_ERROR_GROUP } from '../media/errors/cmsDbErrorCauseList'
import { CmsVerification } from './CmsVerification'
import type {
  CmsDb,
  CmsDbExecutor,
  CmsDbFindOptions,
  CmsDbRelationFindOptions,
  CmsIdTable
} from '../types/cmsDbTypes'

/**
 * Static utility class for executing CMS Drizzle PostgreSQL queries with centralized ErrorCenterThrow error handling.
 *
 * Статический вспомогательный класс для выполнения запросов Drizzle PostgreSQL в CMS с централизованной обработкой ошибок через ErrorCenterThrow.
 */
export class CmsDbQuery {
  /**
   * Checks whether at least one record matching a SQL predicate exists in the specified table.
   *
   * Проверяет существование хотя бы одной записи в указанной таблице по SQL-предикату.
   * @param executor Database or transaction executor / Исполнитель БД или транзакции
   * @param table Drizzle table schema / Схема таблицы Drizzle
   * @param whereCondition SQL predicate / SQL-условие поиска
   * @param errorGroup Optional ErrorCenter error group / Необязательная группа ошибок ErrorCenter
   * @returns True if a matching record exists, otherwise false / True, если подходящая запись существует, иначе false
   */
  static async has(
    executor: CmsDbExecutor,
    table: CmsIdTable,
    whereCondition: SQL | undefined,
    errorGroup?: string
  ): Promise<boolean> {
    const found = await this.findOne<{ id: number }>(
      executor,
      table,
      whereCondition,
      { id: table.id },
      errorGroup
    )

    return Boolean(found)
  }

  /**
   * Updates records matching a SQL predicate in the specified table and returns the first updated row.
   * Routes database exceptions through ErrorCenterThrow.
   *
   * Обновляет записи в указанной таблице по SQL-предикату и возвращает первую обновлённую строку.
   * Перенаправляет исключения БД через ErrorCenterThrow.
   * @param executor Database or transaction executor / Исполнитель БД или транзакции
   * @param table Drizzle table schema / Схема таблицы Drizzle
   * @param whereCondition SQL predicate / SQL-условие поиска
   * @param values Partial column values to set / Частичные значения колонок для обновления
   * @param errorGroup Optional ErrorCenter error group / Необязательная группа ошибок ErrorCenter
   * @returns Updated record or undefined / Обновлённая запись или undefined
   */
  static async update<
    TRecord = unknown,
    TTable extends CmsIdTable = CmsIdTable
  >(
    executor: CmsDbExecutor,
    table: TTable,
    whereCondition: SQL | undefined,
    values: Partial<InferInsertModel<TTable>>,
    errorGroup?: string
  ): Promise<TRecord | undefined> {
    if (
      !whereCondition
      || !isObjectNotArray(values)
      || !Object.values(values).some(value => value !== undefined)
    ) {
      return undefined
    }

    return this.execute(
      async () => {
        const targetTable: PgTable = table
        const updatedRows = await executor
          .update(targetTable)
          .set(values as Record<string, unknown>)
          .where(whereCondition)
          .returning()

        return updatedRows[0] as TRecord | undefined
      },
      'update',
      errorGroup
    )
  }

  /**
   * Counts records matching an optional SQL predicate in the specified table.
   * Routes database exceptions through ErrorCenterThrow.
   *
   * Подсчитывает количество записей в указанной таблице по необязательному SQL-предикату.
   * Перенаправляет исключения БД через ErrorCenterThrow.
   * @param executor Database or transaction executor / Исполнитель БД или транзакции
   * @param table Drizzle table schema / Схема таблицы Drizzle
   * @param whereCondition Optional SQL predicate / Необязательное SQL-условие поиска
   * @param errorGroup Optional ErrorCenter error group / Необязательная группа ошибок ErrorCenter
   * @returns Number of matching records / Количество найденных записей
   */
  static async count(
    executor: CmsDbExecutor,
    table: CmsIdTable,
    whereCondition?: SQL,
    errorGroup?: string
  ): Promise<number> {
    return this.execute(
      async () => {
        const countRows = await executor
          .select({ count: count() })
          .from(table)
          .where(whereCondition)

        return countRows[0]?.count ?? 0
      },
      'count',
      errorGroup
    )
  }

  /**
   * Creates a Drizzle PostgreSQL database instance for CMS.
   * Routes connection initialization exceptions through ErrorCenterThrow.
   *
   * Создаёт экземпляр базы данных Drizzle PostgreSQL для CMS.
   * Перенаправляет исключения инициализации подключения через ErrorCenterThrow.
   * @param connectionString PostgreSQL connection URI / Строка подключения к PostgreSQL
   * @returns Typed Drizzle database instance / Типизированный экземпляр базы данных Drizzle
   */
  static create(connectionString: string): CmsDb {
    try {
      const client = postgres(connectionString)

      return drizzle({ client })
    } catch (error) {
      return ErrorCenterThrow.handle(
        {
          group: CMS_DB_ERROR_GROUP,
          code: 'connection'
        },
        error
      )
    }
  }

  /**
   * Deletes records matching a SQL predicate in the specified table and returns whether any rows were deleted.
   * Routes database exceptions through ErrorCenterThrow.
   *
   * Удаляет записи в указанной таблице по SQL-предикату и возвращает признак того, была ли удалена хотя бы одна запись.
   * Перенаправляет исключения БД через ErrorCenterThrow.
   * @param executor Database or transaction executor / Исполнитель БД или транзакции
   * @param table Drizzle table schema / Схема таблицы Drizzle
   * @param whereCondition SQL predicate / SQL-условие поиска
   * @param errorGroup Optional ErrorCenter error group / Необязательная группа ошибок ErrorCenter
   * @returns True if at least one record was deleted, otherwise false / True, если удалена хотя бы одна запись, иначе false
   */
  static async delete(
    executor: CmsDbExecutor,
    table: CmsIdTable,
    whereCondition: SQL | undefined,
    errorGroup?: string
  ): Promise<boolean> {
    if (!whereCondition) {
      return false
    }

    return this.execute(
      async () => {
        const deletedRows = await executor
          .delete(table)
          .where(whereCondition)
          .returning({ id: table.id })

        return deletedRows.length > 0
      },
      'delete',
      errorGroup
    )
  }

  /**
   * Executes an asynchronous database operation and routes any thrown error through ErrorCenterThrow.
   *
   * Выполняет асинхронную операцию с базой данных и перенаправляет любое исключение через ErrorCenterThrow.
   * @param callback Async database query callback / Асинхронный колбэк запроса к базе данных
   * @param code ErrorCenter error code / Код ошибки ErrorCenter
   * @param group ErrorCenter error group / Группа ошибок ErrorCenter
   * @returns Query result / Результат запроса
   */
  static async execute<TResult>(
    callback: () => PromiseLike<TResult>,
    code: string = 'query',
    group: string = CMS_DB_ERROR_GROUP
  ): Promise<TResult> {
    try {
      return await callback()
    } catch (error) {
      return ErrorCenterThrow.handle(
        {
          group,
          code
        },
        error
      )
    }
  }

  /**
   * Queries multiple entity records matching an optional SQL predicate in the specified table.
   * Routes database exceptions through ErrorCenterThrow.
   *
   * Загружает список записей в указанной таблице по необязательному SQL-предикату.
   * Перенаправляет исключения БД через ErrorCenterThrow.
   * @param executor Database or transaction executor / Исполнитель БД или транзакции
   * @param table Drizzle table schema / Схема таблицы Drizzle
   * @param whereCondition Optional SQL predicate / Необязательное SQL-условие поиска
   * @param options Query projection, ordering, and pagination options / Параметры колонок, сортировки и пагинации
   * @param errorGroup Optional ErrorCenter error group / Необязательная группа ошибок ErrorCenter
   * @returns List of matching records / Список найденных записей
   */
  static async find<TRecord = unknown>(
    executor: CmsDbExecutor,
    table: CmsIdTable,
    whereCondition?: SQL,
    options: CmsDbFindOptions = {},
    errorGroup?: string
  ): Promise<TRecord[]> {
    return this.execute(
      async () => {
        const orderByList = toOrderBy(table, options.orderBy)

        const baseQuery = (options.select ? executor.select(options.select) : executor.select())
          .from(table)
          .where(whereCondition)
          .orderBy(...orderByList)

        return await this.applyOffset(
          this.applyLimit(baseQuery, options.limit),
          options.offset
        ) as TRecord[]
      },
      'read',
      errorGroup
    )
  }

  /**
   * Queries target table records linked to a source entity through a junction relation table.
   * Routes database exceptions through ErrorCenterThrow.
   *
   * Загружает записи целевой таблицы, связанные с исходной сущностью через связующую таблицу.
   * Перенаправляет исключения БД через ErrorCenterThrow.
   * @param executor Database or transaction executor / Исполнитель БД или транзакции
   * @param options Junction relation query options / Параметры запроса через связующую таблицу
   * @param errorGroup Optional ErrorCenter error group / Необязательная группа ошибок ErrorCenter
   * @returns List of related target table records / Список связанных записей целевой таблицы
   */
  static async findByRelation<
    TTargetTable extends CmsIdTable = CmsIdTable,
    TRecord = InferSelectModel<TTargetTable>
  >(
    executor: CmsDbExecutor,
    options: CmsDbRelationFindOptions<TTargetTable>,
    errorGroup?: string
  ): Promise<TRecord[]> {
    if (!CmsVerification.isPositiveInteger(options.sourceId, false)) {
      return []
    }

    return this.execute(
      async () => {
        const targetTable: PgTable = options.targetTable
        const orderByList = toOrderBy(options.targetTable, options.orderBy)
        const rows = await executor
          .select({ record: targetTable })
          .from(options.relationTable)
          .innerJoin(
            targetTable,
            eq(options.targetColumn, options.targetTable.id)
          )
          .where(eq(options.sourceColumn, options.sourceId))
          .orderBy(...orderByList)

        return rows.map(row => row.record as TRecord)
      },
      'read',
      errorGroup
    )
  }

  /**
   * Finds a single entity record matching a SQL predicate in the specified table.
   * Routes database exceptions through ErrorCenterThrow.
   *
   * Находит одну запись в указанной таблице по SQL-предикату.
   * Перенаправляет исключения БД через ErrorCenterThrow.
   * @param executor Database or transaction executor / Исполнитель БД или транзакции
   * @param table Drizzle table schema / Схема таблицы Drizzle
   * @param whereCondition SQL predicate / SQL-условие поиска
   * @param select Optional selected columns map / Необязательный набор выбираемых колонок
   * @param errorGroup Optional ErrorCenter error group / Необязательная группа ошибок ErrorCenter
   * @returns Found record or undefined / Найденная запись или undefined
   */
  static async findOne<TRecord = unknown>(
    executor: CmsDbExecutor,
    table: CmsIdTable,
    whereCondition: SQL | undefined,
    select?: SelectedFields,
    errorGroup?: string
  ): Promise<TRecord | undefined> {
    if (!whereCondition) {
      return undefined
    }

    return this.execute(
      async () => {
        const foundRows = await (select ? executor.select(select) : executor.select())
          .from(table)
          .where(whereCondition)
          .limit(1)

        return foundRows[0] as TRecord | undefined
      },
      'read',
      errorGroup
    )
  }

  /**
   * Inserts a new record into the specified table and returns the inserted row.
   * Routes database exceptions through ErrorCenterThrow.
   *
   * Вставляет новую запись в указанную таблицу и возвращает вставленную строку.
   * Перенаправляет исключения БД через ErrorCenterThrow.
   * @param executor Database or transaction executor / Исполнитель БД или транзакции
   * @param table Drizzle table schema / Схема таблицы Drizzle
   * @param values Insert column values / Значения колонок для вставки
   * @param errorGroup Optional ErrorCenter error group / Необязательная группа ошибок ErrorCenter
   * @returns Inserted record or undefined / Вставленная запись или undefined
   */
  static async insert<
    TRecord = unknown,
    TTable extends CmsIdTable = CmsIdTable
  >(
    executor: CmsDbExecutor,
    table: TTable,
    values: Partial<InferInsertModel<TTable>>,
    errorGroup?: string
  ): Promise<TRecord | undefined> {
    return this.execute(
      async () => {
        const targetTable: PgTable = table
        const insertedRows = await executor
          .insert(targetTable)
          .values(values as Record<string, unknown>)
          .returning()

        return insertedRows[0] as TRecord | undefined
      },
      'create',
      errorGroup
    )
  }

  /**
   * Applies an optional `limit` clause to a Drizzle select query.
   *
   * Применяет необязательное ограничение `limit` к запросу выборки Drizzle.
   * @param query Drizzle select query / Запрос выборки Drizzle
   * @param limit Maximum number of records to return / Максимальное количество возвращаемых записей
   * @returns Query with applied limit or original query / Запрос с применённым лимитом или исходный запрос
   */
  private static applyLimit<
    TQuery extends { limit(limit: number): unknown }
  >(
    query: TQuery,
    limit?: number
  ): TQuery | ReturnType<TQuery['limit']> {
    if (limit !== undefined) {
      return query.limit(limit) as ReturnType<TQuery['limit']>
    }

    return query
  }

  /**
   * Applies an optional `offset` clause to a Drizzle select query.
   *
   * Применяет необязательное смещение `offset` к запросу выборки Drizzle.
   * @param query Drizzle select query / Запрос выборки Drizzle
   * @param offset Number of records to skip / Количество пропускаемых записей
   * @returns Query with applied offset or original query / Запрос с применённым смещением или исходный запрос
   */
  private static applyOffset<
    TQuery extends { offset(offset: number): unknown }
  >(
    query: TQuery,
    offset?: number
  ): TQuery | ReturnType<TQuery['offset']> {
    if (offset !== undefined) {
      return query.offset(offset) as ReturnType<TQuery['offset']>
    }

    return query
  }
}

import { getTableColumns } from 'drizzle-orm'
import type { PgColumn, PgTable } from 'drizzle-orm/pg-core'

/**
 * Resolves the property key of a column defined on a Drizzle PostgreSQL table.
 *
 * Возвращает имя свойства колонки в схеме таблицы Drizzle PostgreSQL.
 * @param table Drizzle PostgreSQL table schema / Схема таблицы Drizzle PostgreSQL
 * @param targetColumn Column reference to locate / Искомая колонка таблицы
 * @returns Column property key if found on the table, otherwise undefined / Имя свойства колонки в таблице или undefined
 */
export function toColumnKey(
  table: PgTable,
  targetColumn: PgColumn
): string | undefined {
  return Object.entries(getTableColumns(table))
    .find(([, column]) => column === targetColumn || column.name === targetColumn.name)?.[0]
}

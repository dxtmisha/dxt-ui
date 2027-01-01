import { inArray, type InferInsertModel, type InferSelectModel } from 'drizzle-orm'
import { uniqueArray } from '@dxtmisha/functional-basic'
import type {
  CmsDbCodeTable,
  CmsDbExecutor
} from '../../types/cmsDbTypes'

/**
 * Seeds records idempotently into a code-indexed CMS table and returns persisted rows matching the input codes.
 *
 * Идемпотентно добавляет записи в таблицу CMS с уникальным кодом `code` и возвращает сохранённые строки по переданным кодам.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @param table Drizzle table containing a unique `code` column / Таблица Drizzle с уникальной колонкой `code`
 * @param items List of records with `code` to seed / Список записей с полем `code` для инициализации
 * @returns List of persisted records matching the input codes / Список сохранённых записей по переданным кодам
 */
export async function seedCmsByCode<
  TTable extends CmsDbCodeTable,
  TItem extends InferInsertModel<TTable> & { code: string } = InferInsertModel<TTable> & { code: string }
>(
  database: CmsDbExecutor,
  table: TTable,
  items: readonly TItem[]
): Promise<InferSelectModel<TTable>[]> {
  if (items.length === 0) {
    return []
  }

  await database
    .insert(table)
    .values([...items])
    .onConflictDoNothing({ target: table.code })

  const codes = uniqueArray(items.map(item => item.code))

  return await database
    .select()
    .from(table as CmsDbCodeTable)
    .where(inArray(table.code, codes)) as InferSelectModel<TTable>[]
}

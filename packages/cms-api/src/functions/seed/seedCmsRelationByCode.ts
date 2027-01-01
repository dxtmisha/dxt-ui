import { inArray, type InferInsertModel } from 'drizzle-orm'
import type { PgTable } from 'drizzle-orm/pg-core'
import { uniqueArray } from '@dxtmisha/functional-basic'

import { toColumnKey } from '../to/toColumnKey'
import type {
  CmsDbCodeTable,
  CmsDbExecutor,
  CmsSeedRelationByCodeOptions
} from '../../types/cmsDbTypes'

/**
 * Links source IDs with existing code-indexed target records idempotently through a junction table.
 *
 * Идемпотентно связывает идентификаторы исходных записей с целевыми записями по их кодам через связующую таблицу.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @param options Junction table, columns, target code table, and links / Связующая таблица, колонки, целевая кодовая таблица и список связей
 * @returns Promise that resolves after linking valid relation records / Промис, завершающийся после связывания найденных записей
 */
export async function seedCmsRelationByCode<
  TRelationTable extends PgTable = PgTable,
  TTargetTable extends CmsDbCodeTable = CmsDbCodeTable
>(
  database: CmsDbExecutor,
  options: CmsSeedRelationByCodeOptions<TRelationTable, TTargetTable>
): Promise<void> {
  const { relationTable, sourceColumn, targetColumn, targetTable, links } = options
  const targetCodes = uniqueArray(links.flatMap(link => link.targetCodes))
  if (targetCodes.length === 0) {
    return
  }

  const sourceKey = toColumnKey(relationTable, sourceColumn)
  const targetKey = toColumnKey(relationTable, targetColumn)
  if (!sourceKey || !targetKey) {
    return
  }

  const targets = await database
    .select({ id: targetTable.id, code: targetTable.code })
    .from(targetTable as CmsDbCodeTable)
    .where(inArray(targetTable.code, targetCodes)) as Array<{ id: number, code: string }>

  const targetIdByCode = new Map(targets.map(target => [target.code, target.id]))
  const seenPairs = new Set<string>()
  const rows: InferInsertModel<TRelationTable>[] = []

  for (const link of links) {
    for (const code of link.targetCodes) {
      const targetId = targetIdByCode.get(code)
      if (targetId === undefined) {
        continue
      }

      const pairKey = `${link.sourceId}:${targetId}`
      if (!seenPairs.has(pairKey)) {
        seenPairs.add(pairKey)
        rows.push({
          [sourceKey]: link.sourceId,
          [targetKey]: targetId
        } as InferInsertModel<TRelationTable>)
      }
    }
  }

  if (rows.length > 0) {
    await database
      .insert(relationTable as PgTable)
      .values(rows)
      .onConflictDoNothing({ target: [sourceColumn, targetColumn] })
  }
}

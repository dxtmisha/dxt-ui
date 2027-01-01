import {
  eq,
  type SQL,
  type InferSelectModel
} from 'drizzle-orm'

import { CmsDbListSystemStatusAbstract } from './CmsDbListSystemStatusAbstract'
import { CmsVerification } from '../CmsVerification'
import type { CmsDbCreatedOriginAbstract } from './CmsDbCreatedOriginAbstract'
import type {
  CmsDbCreatedOriginData,
  CmsIdTable
} from '../../types/cmsDbTypes'

/**
 * Abstract base class extending CmsDbListSystemStatusAbstract with `createdOrigin` code filtering for CMS entity lists.
 *
 * Абстрактный базовый класс, расширяющий CmsDbListSystemStatusAbstract фильтрацией по коду источника создания `createdOrigin` для списков сущностей CMS.
 */
export abstract class CmsDbListCreatedOriginAbstract<
  TTable extends CmsIdTable = CmsIdTable,
  TData extends CmsDbCreatedOriginData = CmsDbCreatedOriginData,
  TItem extends CmsDbCreatedOriginAbstract<TTable, TData> = CmsDbCreatedOriginAbstract<TTable, TData>,
  TListRow extends object = InferSelectModel<TTable>
> extends CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow> {
  /** Active normalized `createdOrigin` filter for list queries, or undefined when unfiltered / Активный нормализованный фильтр `createdOrigin` или undefined без фильтрации */
  protected createdOrigin?: string

  /**
   * Returns the active `createdOrigin` filter code, or undefined when unfiltered.
   *
   * Возвращает активный код фильтра `createdOrigin` или undefined при отсутствии фильтрации.
   * @returns Creation origin code filter or undefined / Код фильтра источника создания или undefined
   */
  getCreatedOrigin(): string | undefined {
    return this.createdOrigin
  }

  /**
   * Returns the combined SQL WHERE predicate including the active `createdOrigin` filter when set.
   *
   * Возвращает объединённый SQL-предикат WHERE с учётом активного фильтра `createdOrigin`, если он задан.
   * @returns Combined SQL predicate or undefined / Объединённый SQL-предикат или undefined
   */
  override getWhereCondition(): SQL | undefined {
    return this.combineWhereConditions(
      super.getWhereCondition(),
      this.getCreatedOriginCondition()
    )
  }

  /**
   * Sets and normalizes the `createdOrigin` filter code via `CmsVerification.normalizeCode()`, or clears it when empty or invalid.
   *
   * Устанавливает и нормализует код фильтра `createdOrigin` через `CmsVerification.normalizeCode()` или сбрасывает его при пустом или некорректном значении.
   * @param createdOrigin Target creation origin code filter / Целевой код фильтра источника создания
   * @returns Current list instance / Текущий экземпляр списка
   */
  setCreatedOrigin(createdOrigin?: string): this {
    const normalizedCode = CmsVerification.normalizeCode(createdOrigin, false)

    this.createdOrigin = normalizedCode.length > 0 ? normalizedCode : undefined

    return this
  }

  /**
   * Resets the active `createdOrigin` filter and clears inherited query state.
   *
   * Сбрасывает активный фильтр `createdOrigin` и очищает унаследованное состояние запроса.
   * @returns Current list instance / Текущий экземпляр списка
   */
  override reset(): this {
    this.createdOrigin = undefined

    return super.reset()
  }

  /**
   * Builds a Drizzle equality predicate for the active `createdOrigin` filter, or returns undefined when unfiltered or unsupported by the table.
   *
   * Формирует SQL-условие равенства для активного фильтра `createdOrigin` или возвращает undefined при отсутствии фильтра или колонки в таблице.
   * @returns SQL equality predicate or undefined / SQL-условие равенства или undefined
   */
  protected getCreatedOriginCondition(): SQL | undefined {
    const createdOriginColumn = this.getBaseTable().createdOrigin
    if (this.createdOrigin === undefined || !createdOriginColumn) {
      return undefined
    }

    return eq(createdOriginColumn, this.createdOrigin)
  }
}

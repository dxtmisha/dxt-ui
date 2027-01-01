import {
  eq,
  type SQL,
  type InferSelectModel
} from 'drizzle-orm'

import { CmsDbListAbstract } from './CmsDbListAbstract'
import type { CmsDbSystemStatusAbstract } from './CmsDbSystemStatusAbstract'
import {
  type CmsDbItemData,
  type CmsIdTable,
  CmsSystemStatus
} from '../../types/cmsDbTypes'

/** Set of valid CMS system statuses / Набор допустимых системных статусов CMS */
const SYSTEM_STATUS_SET = /* #__PURE__ */ new Set<unknown>(/* #__PURE__ */ Object.values(CmsSystemStatus))

/**
 * Abstract base class extending CmsDbListAbstract with `systemStatus` filtering for CMS entity lists.
 *
 * Абстрактный базовый класс, расширяющий CmsDbListAbstract фильтрацией по системному статусу `systemStatus` для списков сущностей CMS.
 */
export abstract class CmsDbListSystemStatusAbstract<
  TTable extends CmsIdTable = CmsIdTable,
  TData extends CmsDbItemData = CmsDbItemData,
  TItem extends CmsDbSystemStatusAbstract<TTable, TData> = CmsDbSystemStatusAbstract<TTable, TData>,
  TListRow extends object = InferSelectModel<TTable>
> extends CmsDbListAbstract<TTable, TData, TItem, TListRow> {
  /** Active system status filter for list queries, or undefined when unfiltered / Активный фильтр системного статуса для запросов списка или undefined без фильтрации */
  protected systemStatus?: CmsSystemStatus

  /**
   * Returns the active system status filter, or undefined when all statuses are included.
   *
   * Возвращает активный фильтр системного статуса или undefined, если включены все статусы.
   * @returns System status filter or undefined / Фильтр системного статуса или undefined
   */
  getSystemStatus(): CmsSystemStatus | undefined {
    return this.systemStatus
  }

  /**
   * Returns the combined SQL WHERE predicate including the active `systemStatus` filter when set.
   *
   * Возвращает объединённый SQL-предикат WHERE с учётом активного фильтра `systemStatus`, если он задан.
   * @returns Combined SQL predicate or undefined / Объединённый SQL-предикат или undefined
   */
  override getWhereCondition(): SQL | undefined {
    return this.combineWhereConditions(
      super.getWhereCondition(),
      this.getSystemStatusCondition()
    )
  }

  /**
   * Sets the system status filter for list queries, or clears it when undefined or invalid.
   *
   * Устанавливает фильтр по системному статусу для запросов списка или сбрасывает его при передаче undefined или недопустимого значения.
   * @param systemStatus Target system status filter / Целевой фильтр системного статуса
   * @returns Current list instance / Текущий экземпляр списка
   */
  setSystemStatus(systemStatus?: CmsSystemStatus): this {
    if (this.isSystemStatus(systemStatus)) {
      this.systemStatus = systemStatus
    } else {
      this.systemStatus = undefined
    }

    return this
  }

  /**
   * Resets the active `systemStatus` filter and clears inherited query state.
   *
   * Сбрасывает активный фильтр `systemStatus` и очищает унаследованное состояние запроса.
   * @returns Current list instance / Текущий экземпляр списка
   */
  override reset(): this {
    this.systemStatus = undefined

    return super.reset()
  }

  /**
   * Checks whether a value is a valid CMS system status (`'active'`, `'blocked'`, or `'deleted'`).
   *
   * Проверяет, является ли значение допустимым системным статусом CMS (`'active'`, `'blocked'` или `'deleted'`).
   * @param value Value to validate / Проверяемое значение
   * @returns True if the value is a valid system status / True, если значение является допустимым системным статусом
   */
  protected isSystemStatus(value: unknown): value is CmsSystemStatus {
    return SYSTEM_STATUS_SET.has(value)
  }

  /**
   * Builds a Drizzle equality predicate for the active `systemStatus` filter, or returns undefined when unfiltered.
   *
   * Формирует SQL-условие равенства для активного фильтра `systemStatus` или возвращает undefined при его отсутствии.
   * @returns SQL equality predicate or undefined / SQL-условие равенства или undefined
   */
  protected getSystemStatusCondition(): SQL | undefined {
    if (this.systemStatus === undefined) {
      return undefined
    }

    return eq(this.getBaseTable().systemStatus, this.systemStatus)
  }
}

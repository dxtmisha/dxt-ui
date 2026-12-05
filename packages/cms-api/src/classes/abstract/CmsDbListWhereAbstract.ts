import {
  and,
  type SQL
} from 'drizzle-orm'

import { CmsDbListOrderAbstract } from './CmsDbListOrderAbstract'
import type { CmsIdTable } from '../../types/cmsDbTypes'

/**
 * Abstract base class extending CmsDbListOrderAbstract with composable SQL `WHERE` filtering for CMS list queries.
 *
 * Абстрактный базовый класс, расширяющий CmsDbListOrderAbstract поддержкой композиционной фильтрации SQL `WHERE` для запросов списков CMS.
 */
export abstract class CmsDbListWhereAbstract<
  TTable extends CmsIdTable = CmsIdTable
> extends CmsDbListOrderAbstract<TTable> {
  /** List of SQL WHERE filter conditions combined via logical AND / Список SQL-условий фильтрации WHERE, объединяемых через логическое AND */
  protected whereConditions: SQL[] = []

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
   * Replaces the active SQL WHERE filter conditions with a single predicate, an array of predicates (ignoring undefined entries), or clears them when undefined.
   *
   * Заменяет активные SQL-условия фильтрации WHERE одним предикатом, массивом предикатов (игнорируя значения undefined) или очищает их при передаче undefined.
   * @param whereCondition SQL predicate, list of optional SQL predicates, or undefined / SQL-предикат, список необязательных SQL-предикатов или undefined
   * @returns Current list instance / Текущий экземпляр списка
   */
  setWhereCondition(whereCondition?: SQL | readonly (SQL | undefined)[]): this {
    this.whereConditions = this.toSqlList(whereCondition)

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
   * Resets active SQL `WHERE` filter conditions and clears inherited query state.
   *
   * Сбрасывает активные условия фильтрации SQL `WHERE` и очищает унаследованное состояние запроса.
   * @returns Current list instance / Текущий экземпляр списка
   */
  override reset(): this {
    this.whereConditions = []

    return super.reset()
  }

  /**
   * Combines two optional SQL predicates with logical `and(...)`, returning whichever predicate is defined when only one exists.
   *
   * Объединяет два необязательных SQL-предиката через логическое `and(...)`, возвращая единственный предикат при отсутствии второго.
   * @param baseCondition First SQL predicate / Первый SQL-предикат
   * @param nextCondition Second SQL predicate / Второй SQL-предикат
   * @returns Combined SQL predicate or undefined / Объединённый SQL-предикат или undefined
   */
  protected combineWhereConditions(
    baseCondition?: SQL,
    nextCondition?: SQL
  ): SQL | undefined {
    if (baseCondition && nextCondition) {
      return and(baseCondition, nextCondition)
    }

    return baseCondition ?? nextCondition
  }
}

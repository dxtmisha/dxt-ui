import type { SQL } from 'drizzle-orm'
import { toArray } from '@dxtmisha/functional-basic'

import { CmsDbListLimitAbstract } from './CmsDbListLimitAbstract'
import type { CmsIdTable } from '../../types/cmsDbTypes'

/**
 * Abstract base class extending CmsDbListLimitAbstract with composable SQL `ORDER BY` sorting for CMS list queries.
 *
 * Абстрактный базовый класс, расширяющий CmsDbListLimitAbstract поддержкой композиционной сортировки SQL `ORDER BY` для запросов списков CMS.
 */
export abstract class CmsDbListOrderAbstract<
  TTable extends CmsIdTable = CmsIdTable
> extends CmsDbListLimitAbstract<TTable> {
  /** List of SQL ORDER BY expressions applied to list queries / Список SQL-выражений сортировки ORDER BY для запросов списка */
  protected orderBy: SQL[] = []

  /**
   * Returns a cloned list of active SQL ORDER BY expressions, or undefined when default table ordering is used.
   *
   * Возвращает копию списка активных SQL-выражений сортировки ORDER BY или undefined при сортировке по умолчанию.
   * @returns List of SQL ORDER BY expressions or undefined / Список SQL-выражений сортировки или undefined
   */
  getOrderBy(): readonly SQL[] | undefined {
    if (this.orderBy.length === 0) {
      return undefined
    }

    return [...this.orderBy]
  }

  /**
   * Replaces the active SQL ORDER BY expressions with a single expression, an array of expressions (ignoring undefined entries), or clears them when undefined.
   *
   * Заменяет активные SQL-выражения сортировки ORDER BY одним выражением, массивом выражений (игнорируя значения undefined) или очищает их при передаче undefined.
   * @param orderBy SQL order-by expression, list of optional SQL expressions, or undefined / SQL-выражение сортировки, список необязательных SQL-выражений или undefined
   * @returns Current list instance / Текущий экземпляр списка
   */
  setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this {
    this.orderBy = this.toSqlList(orderBy)

    return this
  }

  /**
   * Appends a SQL ORDER BY expression to the active sorting list when defined.
   *
   * Добавляет SQL-выражение сортировки ORDER BY к активному списку сортировки, если оно задано.
   * @param orderBy Optional SQL order-by expression to append / Необязательное SQL-выражение сортировки для добавления
   * @returns Current list instance / Текущий экземпляр списка
   */
  addOrderBy(orderBy?: SQL): this {
    if (orderBy) {
      this.orderBy.push(orderBy)
    }

    return this
  }

  /**
   * Resets active SQL `ORDER BY` sorting expressions and clears inherited query state.
   *
   * Сбрасывает активные выражения сортировки SQL `ORDER BY` и очищает унаследованное состояние запроса.
   * @returns Current list instance / Текущий экземпляр списка
   */
  override reset(): this {
    this.orderBy = []

    return super.reset()
  }

  /**
   * Normalizes an optional SQL expression or array of optional SQL expressions into a dense `SQL[]` list.
   *
   * Преобразует необязательное SQL-выражение или массив необязательных SQL-выражений в плотный массив `SQL[]`.
   * @param value SQL expression, list of optional SQL expressions, or undefined / SQL-выражение, список необязательных SQL-выражений или undefined
   * @returns Filtered array of defined SQL expressions / Отфильтрованный массив SQL-выражений
   */
  protected toSqlList(value?: SQL | readonly (SQL | undefined)[]): SQL[] {
    if (value === undefined) {
      return []
    }

    const list: readonly (SQL | undefined)[] = toArray(value)

    return list.filter((item): item is SQL => item !== undefined)
  }
}

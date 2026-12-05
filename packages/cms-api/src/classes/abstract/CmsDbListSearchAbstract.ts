import {
  ilike,
  or,
  type SQL
} from 'drizzle-orm'
import type { PgColumn } from 'drizzle-orm/pg-core'
import { isString } from '@dxtmisha/functional-basic'

import { escapeCmsSearchPattern } from '../../functions/escapeCmsSearchPattern'
import { CmsDbListWhereAbstract } from './CmsDbListWhereAbstract'
import type { CmsIdTable } from '../../types/cmsDbTypes'

/**
 * Abstract base class extending CmsDbListWhereAbstract with case-insensitive SQL `ILIKE` text search (`search`) across subclass-defined columns.
 *
 * Абстрактный базовый класс, расширяющий CmsDbListWhereAbstract полнотекстовым поиском без учёта регистра SQL `ILIKE` (`search`) по заданным наследником колонкам.
 */
export abstract class CmsDbListSearchAbstract<
  TTable extends CmsIdTable = CmsIdTable
> extends CmsDbListWhereAbstract<TTable> {
  /** Active trimmed search term for list queries, or undefined when unfiltered / Активная очищенная строка поиска для запросов списка или undefined без поиска */
  protected search?: string

  /**
   * Returns the active trimmed search term, or undefined when unset.
   *
   * Возвращает активную очищенную строку поиска или undefined, если поиск не задан.
   * @returns Search term or undefined / Строка поиска или undefined
   */
  getSearch(): string | undefined {
    return this.search
  }

  /**
   * Returns the combined SQL WHERE predicate including the active `search` condition when set.
   *
   * Возвращает объединённый SQL-предикат WHERE с учётом активного условия поиска `search`, если оно задано.
   * @returns Combined SQL predicate or undefined / Объединённый SQL-предикат или undefined
   */
  override getWhereCondition(): SQL | undefined {
    return this.combineWhereConditions(
      super.getWhereCondition(),
      this.getSearchCondition()
    )
  }

  /**
   * Sets the search term for list queries (trimmed), or clears it when empty, whitespace-only, or non-string.
   *
   * Устанавливает строку поиска для запросов списка (с очисткой пробелов) или сбрасывает её, если строка пустая, состоит из пробелов или не является строкой.
   * @param search Search query string / Поисковый запрос
   * @returns Current list instance / Текущий экземпляр списка
   */
  setSearch(search?: string): this {
    const trimmedSearch = isString(search) ? search.trim() : ''

    this.search = trimmedSearch.length > 0 ? trimmedSearch : undefined

    return this
  }

  /**
   * Resets the active search term and clears inherited query state.
   *
   * Сбрасывает активный поисковый запрос и очищает унаследованное состояние запроса.
   * @returns Current list instance / Текущий экземпляр списка
   */
  override reset(): this {
    this.search = undefined

    return super.reset()
  }

  /**
   * Returns the list of Drizzle text columns searched via `ILIKE` when `search` is active.
   * Subclasses override this method to specify searchable columns for their table.
   *
   * Возвращает список текстовых колонок Drizzle для поиска через `ILIKE` при активном `search`.
   * Наследники переопределяют этот метод для задания колонок поиска своей таблицы.
   * @returns List of searchable Drizzle columns / Список колонок для поиска
   */
  protected getSearchColumns(): readonly PgColumn[] {
    return []
  }

  /**
   * Builds a case-insensitive SQL `OR (col ILIKE '%pattern%')` predicate for the active `search` term across `getSearchColumns()`.
   *
   * Формирует SQL-условие `OR (col ILIKE '%pattern%')` без учёта регистра для активного `search` по колонкам из `getSearchColumns()`.
   * @returns Search SQL predicate or undefined / SQL-предикат поиска или undefined
   */
  protected getSearchCondition(): SQL | undefined {
    if (!this.search) {
      return undefined
    }

    const columns = this.getSearchColumns()
    if (columns.length === 0) {
      return undefined
    }

    const pattern = `%${escapeCmsSearchPattern(this.search)}%`
    const searchPredicates = columns.map(column => ilike(column, pattern))

    if (searchPredicates.length === 1) {
      return searchPredicates[0]
    }

    return or(...searchPredicates)
  }
}

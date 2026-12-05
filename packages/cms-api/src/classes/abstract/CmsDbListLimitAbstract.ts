import {
  toLimit,
  toOffset
} from '@dxtmisha/functional-basic'

import { CmsDbListSelectAbstract } from './CmsDbListSelectAbstract'
import { CmsVerification } from '../CmsVerification'
import type { CmsIdTable } from '../../types/cmsDbTypes'

/**
 * Abstract base class extending CmsDbListSelectAbstract with pagination `limit`, `offset`, and 1-based `page` management for CMS list queries.
 *
 * Абстрактный базовый класс, расширяющий CmsDbListSelectAbstract управлением пагинацией (`limit`, `offset` и нумерацией страниц `page`) для запросов списков CMS.
 */
export abstract class CmsDbListLimitAbstract<
  TTable extends CmsIdTable = CmsIdTable
> extends CmsDbListSelectAbstract<TTable> {
  /** Maximum number of records per page / Максимальное количество записей на странице */
  protected limit: number = toLimit()

  /** Number of records to skip for pagination / Количество пропускаемых записей для пагинации */
  protected offset: number = toOffset()

  /**
   * Returns the current pagination limit.
   *
   * Возвращает текущий лимит выборки записей.
   * @returns Clamped positive integer limit / Ограниченный положительный целочисленный лимит
   */
  getLimit(): number {
    return this.limit
  }

  /**
   * Returns the current pagination offset.
   *
   * Возвращает текущее смещение выборки записей.
   * @returns Non-negative integer offset / Неотрицательное целочисленное смещение
   */
  getOffset(): number {
    return this.offset
  }

  /**
   * Returns the current 1-based page number derived from `offset` and `limit`.
   *
   * Возвращает текущий номер страницы (начиная с 1), вычисленный из `offset` и `limit`.
   * @returns 1-based page number / Номер страницы (начиная с 1)
   */
  getPage(): number {
    return Math.floor(this.offset / this.limit) + 1
  }

  /**
   * Sets and clamps the pagination limit using `toLimit()`.
   *
   * Устанавливает и ограничивает лимит выборки записей через `toLimit()`.
   * @param limit Requested maximum number of records / Запрошенное максимальное количество записей
   * @returns Current list instance / Текущий экземпляр списка
   */
  setLimit(limit?: number): this {
    this.limit = toLimit(limit)

    return this
  }

  /**
   * Sets and normalizes the pagination offset using `toOffset()`.
   *
   * Устанавливает и нормализует смещение выборки записей через `toOffset()`.
   * @param offset Requested number of records to skip / Запрошенное количество пропускаемых записей
   * @returns Current list instance / Текущий экземпляр списка
   */
  setOffset(offset?: number): this {
    this.offset = toOffset(offset)

    return this
  }

  /**
   * Sets the current 1-based page number and optionally updates the pagination limit, computing `offset` as `(page - 1) * limit`.
   *
   * Устанавливает номер текущей страницы (начиная с 1) и при необходимости обновляет лимит, вычисляя `offset` как `(page - 1) * limit`.
   * @param page Requested 1-based page number (defaults to `1` when invalid or `< 1`) / Запрошенный номер страницы (по умолчанию `1`)
   * @param limit Optional page size limit passed to `setLimit()` / Необязательный лимит записей на странице
   * @returns Current list instance / Текущий экземпляр списка
   */
  setPage(
    page: number = 1,
    limit?: number
  ): this {
    if (limit !== undefined) {
      this.setLimit(limit)
    }

    const normalizedPage = CmsVerification.normalizePage(page)

    this.offset = toOffset((normalizedPage - 1) * this.limit)

    return this
  }

  /**
   * Advances pagination forward by `step` pages (defaults to `1`).
   *
   * Переключает пагинацию вперёд на `step` страниц (по умолчанию `1`).
   * @param step Number of pages to advance (defaults to `1`) / Количество страниц для перехода вперёд (по умолчанию `1`)
   * @returns Current list instance / Текущий экземпляр списка
   */
  nextPage(step: number = 1): this {
    return this.setPage(this.getPage() + CmsVerification.normalizePage(step))
  }

  /**
   * Moves pagination backward by `step` pages (defaults to `1`), clamping at page `1`.
   *
   * Переключает пагинацию назад на `step` страниц (по умолчанию `1`) с ограничением не ниже `1`.
   * @param step Number of pages to move back (defaults to `1`) / Количество страниц для перехода назад (по умолчанию `1`)
   * @returns Current list instance / Текущий экземпляр списка
   */
  prevPage(step: number = 1): this {
    return this.setPage(this.getPage() - CmsVerification.normalizePage(step))
  }

  /**
   * Resets pagination `limit` and `offset` to their defaults and clears inherited query state.
   *
   * Сбрасывает `limit` и `offset` к значениям по умолчанию и очищает унаследованное состояние запроса.
   * @returns Current list instance / Текущий экземпляр списка
   */
  override reset(): this {
    this.limit = toLimit()
    this.offset = toOffset()

    return super.reset()
  }
}

import type { SelectedFields } from 'drizzle-orm/pg-core'

import { CmsDbAbstract } from './CmsDbAbstract'
import type { CmsIdTable } from '../../types/cmsDbTypes'

/**
 * Abstract base class extending CmsDbAbstract with column selection state (`select`) for CMS list queries.
 *
 * Абстрактный базовый класс, расширяющий CmsDbAbstract управлением списком выбираемых колонок (`select`) для запросов коллекций CMS.
 */
export abstract class CmsDbListSelectAbstract<
  TTable extends CmsIdTable = CmsIdTable
> extends CmsDbAbstract<TTable> {
  /** Optional selected columns map for list queries / Необязательный набор выбираемых колонок для запросов списка */
  protected select?: SelectedFields

  /**
   * Returns the selected columns map for list queries, or undefined when all table columns are selected.
   *
   * Возвращает карту выбираемых колонок для запросов списка или undefined, если выбираются все колонки таблицы.
   * @returns Selected columns map or undefined / Набор выбираемых колонок или undefined
   */
  getSelect(): SelectedFields | undefined {
    return this.select
  }

  /**
   * Sets the selected columns map for list queries, or resets it to select all table columns when undefined.
   *
   * Задаёт карту выбираемых колонок для запросов списка или сбрасывает её для выборки всех колонок таблицы при передаче undefined.
   * @param select Optional selected columns map / Необязательный набор выбираемых колонок
   * @returns Current list instance / Текущий экземпляр списка
   */
  setSelect(select?: SelectedFields): this {
    this.select = select

    return this
  }

  /**
   * Resets column selection state to default (all columns, or subclass public defaults via `setSelect(undefined)`).
   *
   * Сбрасывает выборку колонок к состоянию по умолчанию (все колонки или публичный набор наследника через `setSelect(undefined)`).
   * @returns Current list instance / Текущий экземпляр списка
   */
  reset(): this {
    return this.setSelect(undefined)
  }
}

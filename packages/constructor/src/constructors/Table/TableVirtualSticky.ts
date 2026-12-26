import { computed } from 'vue'
import { isArray, isObjectNotArray } from '@dxtmisha/functional'

import type { PaginationInclude } from '../../classes/PaginationInclude'
import type { TableRecordInclude } from '../TableRecord'
import type { TableColumns } from './TableColumns'
import { TableVirtual } from './TableVirtual'

import type { TableProps } from './props'

/**
 * Tracks row indices that must remain mounted in the DOM during table virtualization
 * because they are referenced in `props.stickyTop` or contain a cell with `stickyTop: true`.
 *
 * Отслеживает индексы строк, которые должны оставаться смонтированными в DOM при виртуализации таблицы,
 * так как они указаны в `props.stickyTop` или содержат ячейку с `stickyTop: true`.
 */
export class TableVirtualSticky {
  /**
   * Constructor for TableVirtualSticky.
   *
   * Конструктор для TableVirtualSticky.
   * @param props table properties / свойства таблицы
   * @param columns lazy getter for TableColumns helper / ленивый геттер помощника колонок TableColumns
   * @param pagination lazy getter for PaginationInclude helper / ленивый геттер помощника пагинации PaginationInclude
   * @param tableRecord lazy getter for TableRecordInclude helper / ленивый геттер помощника строк TableRecordInclude
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly columns: () => TableColumns | undefined,
    protected readonly pagination: () => PaginationInclude | undefined,
    protected readonly tableRecord: () => TableRecordInclude | undefined
  ) {}

  /** Sorted indices of rows that must remain mounted for stickyTop positioning / Отсортированные индексы строк, которые должны оставаться в DOM для stickyTop */
  readonly indices = computed<number[]>(() => {
    const list = this.pagination()?.list ?? []

    if (!TableVirtual.is(this.props, list.length)) {
      return []
    }

    const columnList = this.columns()?.list ?? []
    const stickyTopKeys = isArray(this.props.stickyTop) && this.props.stickyTop.length > 0
      ? new Set(this.props.stickyTop)
      : undefined
    const result: number[] = []

    for (let rowIndex = 0; rowIndex < list.length; rowIndex++) {
      const row = list[rowIndex]

      if (
        (stickyTopKeys && stickyTopKeys.has(this.getRowKey(rowIndex, row)))
        || this.isCellStickyTop(row, columnList)
      ) {
        result.push(rowIndex)
      }
    }

    return result
  })

  /** Set lookup of stickyTop row indices for O(1) membership checks / Набор индексов строк stickyTop для проверок за O(1) */
  readonly indexSet = computed<Set<number>>(() => new Set(this.indices.value))

  /**
   * Checks whether the given row index must remain mounted as a sticky row.
   *
   * Проверяет, должна ли строка с указанным индексом оставаться смонтированной как липкая.
   * @param rowIndex zero-based row index / индекс строки с нуля
   * @returns true if the row is sticky / true, если строка является липкой
   */
  isSticky(rowIndex: number): boolean {
    return this.indexSet.value.has(rowIndex)
  }

  /**
   * Checks whether there are any stickyTop rows in the active list.
   *
   * Проверяет, есть ли в активном списке липкие строки stickyTop.
   * @returns true if at least one sticky row exists / true, если есть хотя бы одна липкая строка
   */
  hasSticky(): boolean {
    return this.indexSet.value.size > 0
  }

  /**
   * Checks whether any own cell object in the row specifies `stickyTop: true`.
   *
   * Проверяет, задаёт ли какая-либо собственная ячейка строки свойство `stickyTop: true`.
   * @param row row record object / объект записи строки
   * @param columns active column keys / активные ключи колонок
   * @returns true when at least one column cell has `stickyTop` enabled / true, если хотя бы одна ячейка имеет `stickyTop`
   */
  protected isCellStickyTop(
    row: unknown,
    columns: readonly string[]
  ): boolean {
    if (!isObjectNotArray(row)) {
      return false
    }

    for (let columnIndex = 0; columnIndex < columns.length; columnIndex++) {
      const column = columns[columnIndex]

      if (
        column !== undefined
        && Object.hasOwn(row, column)
      ) {
        const cell = row[column]

        if (
          isObjectNotArray(cell)
          && Object.hasOwn(cell, 'stickyTop')
          && Boolean(cell.stickyTop)
        ) {
          return true
        }
      }
    }

    return false
  }

  /**
   * Resolves the unique row key matching `TableRecordInclude.getKey`.
   *
   * Разрешает уникальный ключ строки идентично `TableRecordInclude.getKey`.
   * @param rowIndex zero-based row index / индекс строки с нуля
   * @param row row record item / данные записи строки
   * @returns resolved string key / разрешённый строковый ключ
   */
  protected getRowKey(
    rowIndex: number,
    row: unknown
  ): string {
    const recordInclude = this.tableRecord()

    if (recordInclude) {
      return recordInclude.getKey(`item-${rowIndex}`, row)
    }

    return `item-${rowIndex}`
  }
}

import { computed } from 'vue'
import { isObjectNotArray } from '@dxtmisha/functional'

import type { PaginationInclude } from '../../classes/PaginationInclude'
import type { TableColumns } from './TableColumns'

import type { TableVirtualGroup } from './basicTypes'

/**
 * Resolves row groups joined by `rowspan` cells, so that virtualization never mounts a part of a group:
 * a spacer inside a group would be covered by the merged cell and shift the following cells.
 *
 * Определяет группы строк, связанных ячейками `rowspan`, чтобы виртуализация никогда не монтировала часть группы:
 * распорка внутри группы попала бы под объединённую ячейку и сдвинула бы следующие ячейки.
 */
export class TableVirtualGroups {
  /**
   * Constructor for TableVirtualGroups.
   *
   * Конструктор для TableVirtualGroups.
   * @param columns lazy getter for TableColumns helper / ленивый геттер помощника колонок TableColumns
   * @param pagination lazy getter for PaginationInclude helper / ленивый геттер помощника пагинации PaginationInclude
   */
  constructor(
    protected readonly columns: () => TableColumns | undefined,
    protected readonly pagination: () => PaginationInclude | undefined
  ) {}

  /** Multi-row groups by the index of every row they contain / Многострочные группы по индексу каждой входящей в них строки */
  readonly map = computed<Map<number, TableVirtualGroup>>(() => {
    const list = this.pagination()?.list ?? []
    const columnList = this.columns()?.list ?? []
    const result = new Map<number, TableVirtualGroup>()
    let start = 0
    let end = 0

    for (let rowIndex = 0; rowIndex < list.length; rowIndex++) {
      if (rowIndex > end) {
        start = rowIndex
        end = rowIndex
      }

      const rowEnd = rowIndex + this.getRowSpan(list[rowIndex], columnList) - 1
      end = Math.max(end, Math.min(rowEnd, list.length - 1))

      if (rowIndex === end && end > start) {
        const group: TableVirtualGroup = { start, end }

        for (let groupIndex = start; groupIndex <= end; groupIndex++) {
          result.set(groupIndex, group)
        }
      }
    }

    return result
  })

  /**
   * Checks whether the list contains at least one multi-row group.
   *
   * Проверяет, есть ли в списке хотя бы одна многострочная группа.
   * @returns true if any cell spans several rows / true, если какая-либо ячейка объединяет несколько строк
   */
  has(): boolean {
    return this.map.value.size > 0
  }

  /**
   * Returns the first row of the group containing the given row.
   *
   * Возвращает первую строку группы, в которую входит указанная строка.
   * @param rowIndex zero-based row index / индекс строки с нуля
   * @returns first row index of the group, or the row itself outside any group / индекс первой строки группы или самой строки вне групп
   */
  getStart(rowIndex: number): number {
    return this.map.value.get(rowIndex)?.start ?? rowIndex
  }

  /**
   * Returns the last row of the group containing the given row.
   *
   * Возвращает последнюю строку группы, в которую входит указанная строка.
   * @param rowIndex zero-based row index / индекс строки с нуля
   * @returns last row index of the group, or the row itself outside any group / индекс последней строки группы или самой строки вне групп
   */
  getEnd(rowIndex: number): number {
    return this.map.value.get(rowIndex)?.end ?? rowIndex
  }

  /**
   * Returns the largest number of rows covered by a cell of the row.
   *
   * Возвращает наибольшее количество строк, занимаемое ячейкой этой строки.
   * @param row row record object / объект записи строки
   * @param columns active column keys / активные ключи колонок
   * @returns row span, `1` when no cell spans several rows / высота объединения, `1`, если объединения нет
   */
  protected getRowSpan(
    row: unknown,
    columns: readonly string[]
  ): number {
    let result = 1

    if (!isObjectNotArray(row)) {
      return result
    }

    for (let columnIndex = 0; columnIndex < columns.length; columnIndex++) {
      const column = columns[columnIndex]

      if (
        column !== undefined
        && Object.hasOwn(row, column)
      ) {
        const cell = row[column]

        if (isObjectNotArray(cell)) {
          const rowspan = Math.floor(Number(cell.rowspan))

          if (Number.isFinite(rowspan) && rowspan > result) {
            result = rowspan
          }
        }
      }
    }

    return result
  }
}

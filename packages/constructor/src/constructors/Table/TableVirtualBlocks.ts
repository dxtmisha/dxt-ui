import type { TableVirtualGroups } from './TableVirtualGroups'
import type { TableVirtualHeights } from './TableVirtualHeights'
import type { TableVirtualSticky } from './TableVirtualSticky'
import type { TableVirtualViewport } from './TableVirtualViewport'
import type { TableVirtualWindow } from './TableVirtualWindow'

import type { TableVirtualBlock, TableVirtualSpacerPosition } from './basicTypes'

/**
 * Builds the ordered array of virtual spacer and row render blocks for the active viewport window,
 * keeping `stickyTop` rows (with their whole `rowspan` groups) mounted with exact top, middle, and bottom spacer heights.
 *
 * Формирует упорядоченный массив блоков распорок и строк для активного окна видимости,
 * удерживая `stickyTop`-строки (вместе с их группами `rowspan`) смонтированными с точными высотами верхней, средних и нижней распорок.
 */
export class TableVirtualBlocks {
  /**
   * Constructor for TableVirtualBlocks.
   *
   * Конструктор для TableVirtualBlocks.
   * @param virtualGroups lazy getter for TableVirtualGroups helper / ленивый геттер помощника групп строк TableVirtualGroups
   * @param virtualHeights lazy getter for TableVirtualHeights helper / ленивый геттер помощника высот строк TableVirtualHeights
   * @param virtualSticky lazy getter for TableVirtualSticky helper / ленивый геттер помощника липких строк TableVirtualSticky
   * @param virtualViewport lazy getter for TableVirtualViewport helper / ленивый геттер помощника вьюпорта TableVirtualViewport
   * @param virtualWindow lazy getter for TableVirtualWindow helper / ленивый геттер помощника окна TableVirtualWindow
   */
  constructor(
    protected readonly virtualGroups: () => TableVirtualGroups | undefined,
    protected readonly virtualHeights: () => TableVirtualHeights | undefined,
    protected readonly virtualSticky: () => TableVirtualSticky | undefined,
    protected readonly virtualViewport: () => TableVirtualViewport | undefined,
    protected readonly virtualWindow: () => TableVirtualWindow | undefined
  ) {}

  /**
   * Builds the ordered virtual render blocks for the given paginated list and columns.
   *
   * Формирует упорядоченные виртуальные блоки рендеринга для переданного списка и колонок.
   * @param list paginated data rows / пагинированный список строк данных
   * @param columns resolved column keys / разрешённые ключи колонок
   * @returns ordered virtual render blocks or undefined / упорядоченные блоки рендеринга или undefined
   */
  build(
    list: readonly unknown[],
    columns: readonly string[]
  ): TableVirtualBlock[] | undefined {
    const totalCount = list.length

    if (totalCount === 0 || columns.length === 0) {
      return undefined
    }

    const heights = this.virtualHeights()
    const virtualWindow = this.virtualWindow()

    if (!heights || !virtualWindow) {
      return undefined
    }

    heights.ensure(list)

    // Subscribe render pass to height calibrations and active window bounds
    void heights.layoutVersion.value

    // Short-circuit on isMeasured() so SSR and initial unmeasured render never allocate virtualViewport
    const isMeasured = heights.isMeasured() && Boolean(this.virtualViewport()?.isTracking())
    const { start, end } = virtualWindow.getBounds(totalCount, isMeasured)

    const stickyRows = this.getStickyRows()
    const blocks: TableVirtualBlock[] = []
    let cursor = 0
    let stickyCursor = 0

    while (
      stickyCursor < stickyRows.length
      && (stickyRows[stickyCursor] ?? totalCount) < start
    ) {
      const stickyIndex = stickyRows[stickyCursor] as number

      this.pushSpacer(
        blocks,
        heights,
        cursor,
        stickyIndex,
        `spacer-${cursor}`,
        cursor === 0 ? 'top' : 'middle'
      )

      blocks.push({
        type: 'row',
        index: stickyIndex,
        item: list[stickyIndex]
      })

      cursor = stickyIndex + 1
      stickyCursor += 1
    }

    this.pushSpacer(
      blocks,
      heights,
      cursor,
      start,
      'spacer-top',
      cursor === 0 ? 'top' : 'middle'
    )

    const windowFirst = Math.max(cursor, start)

    for (let rowIndex = windowFirst; rowIndex <= end; rowIndex++) {
      blocks.push({
        type: 'row',
        index: rowIndex,
        item: list[rowIndex]
      })
    }

    cursor = Math.max(cursor, end + 1)

    while (
      stickyCursor < stickyRows.length
      && (stickyRows[stickyCursor] ?? -1) < cursor
    ) {
      stickyCursor += 1
    }

    while (stickyCursor < stickyRows.length) {
      const stickyIndex = stickyRows[stickyCursor] as number

      this.pushSpacer(
        blocks,
        heights,
        cursor,
        stickyIndex,
        `spacer-${cursor}`,
        'middle'
      )

      blocks.push({
        type: 'row',
        index: stickyIndex,
        item: list[stickyIndex]
      })

      cursor = stickyIndex + 1
      stickyCursor += 1
    }

    this.pushSpacer(
      blocks,
      heights,
      cursor,
      totalCount,
      'spacer-bottom',
      'bottom'
    )

    return blocks
  }

  /**
   * Returns the sticky row indices extended to whole `rowspan` groups.
   *
   * Возвращает индексы липких строк, дополненные до целых групп `rowspan`.
   * @returns sorted row indices that stay mounted / отсортированные индексы строк, которые остаются смонтированными
   */
  protected getStickyRows(): readonly number[] {
    const indices = this.virtualSticky()?.indices.value ?? []
    const virtualGroups = this.virtualGroups()

    if (!virtualGroups?.has()) {
      return indices
    }

    const result: number[] = []
    let nextIndex = 0

    for (const stickyIndex of indices) {
      const end = virtualGroups.getEnd(stickyIndex)

      for (let rowIndex = Math.max(nextIndex, virtualGroups.getStart(stickyIndex)); rowIndex <= end; rowIndex++) {
        result.push(rowIndex)
      }

      nextIndex = Math.max(nextIndex, end + 1)
    }

    return result
  }

  /**
   * Appends a spacer block when the half-open row slice has a positive pixel height.
   *
   * Добавляет блок распорки, если полуинтервал строк имеет положительную высоту в пикселях.
   * @param blocks target render blocks list / целевой список блоков рендеринга
   * @param heights Fenwick height index / индекс высот на дереве Фенвика
   * @param startRow inclusive start row index / начальный индекс строки (включительно)
   * @param endRowExclusive exclusive end row index / конечный индекс строки (не включительно)
   * @param key stable VNode key / стабильный ключ VNode
   * @param position spacer position role / позиционная роль распорки
   */
  protected pushSpacer(
    blocks: TableVirtualBlock[],
    heights: TableVirtualHeights,
    startRow: number,
    endRowExclusive: number,
    key: string,
    position: TableVirtualSpacerPosition
  ): void {
    if (endRowExclusive <= startRow) {
      return
    }

    const height = Math.round(heights.getRangeHeight(startRow, endRowExclusive))

    if (height > 0) {
      blocks.push({
        type: 'spacer',
        key,
        position,
        height
      })
    }
  }
}

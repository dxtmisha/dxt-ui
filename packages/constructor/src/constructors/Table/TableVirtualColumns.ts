import type { Ref } from 'vue'
import { DesignLifecycleAbstract, isDomRuntime } from '@dxtmisha/functional'

import type { TableProps } from './props'

/**
 * Stabilizes auto-sized `<colgroup><col>` widths on native HTML `<table>` elements during virtual scrolling
 * so column boundaries never jitter horizontally when rows mount or unmount.
 *
 * Стабилизирует авто-ширину `<colgroup><col>` в нативных HTML-таблицах `<table>` при виртуальном скролле,
 * исключая горизонтальное дрожание границ колонок при монтировании и размонтировании строк.
 */
export class TableVirtualColumns extends DesignLifecycleAbstract {
  /** Auto-stabilized widths by column key for native HTML tables / Авто-стабилизированные ширины по ключу колонки для нативных HTML-таблиц */
  protected readonly columnWidths = new Map<string, string>()

  /**
   * Constructor for TableVirtualColumns.
   *
   * Конструктор для TableVirtualColumns.
   * @param props table properties / свойства таблицы
   * @param element table root element reference / ссылка на корневой элемент таблицы
   * @param itemsElement items section container element reference / ссылка на контейнер секции строк
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly itemsElement: Ref<HTMLElement | undefined>
  ) {
    super()
  }

  /**
   * Returns the auto-stabilized CSS width for a column.
   *
   * Возвращает авто-стабилизированную CSS-ширину колонки.
   * @param column column key name / имя ключа колонки
   * @returns stabilized CSS width (e.g. `'160px'`) or undefined / стабилизированная ширина или undefined
   */
  getWidth(column: string): string | undefined {
    return this.columnWidths.get(column)
  }

  /**
   * Measures a reference row and stabilizes auto-sized `<colgroup><col>` inline widths monotonically.
   * A new inline width reflows the rows, so the caller has to know whether one was applied.
   *
   * Измеряет эталонную строку и монотонно стабилизирует inline-ширины автоматически настраиваемых элементов `<colgroup><col>`.
   * Новая inline-ширина переносит строки заново, поэтому вызывающему нужно знать, применялась ли она.
   * @returns true when a column got a wider inline width / true, если колонке задана большая inline-ширина
   */
  update(): boolean {
    const tableElement = this.element.value

    if (
      !isDomRuntime()
      || !tableElement?.isConnected
      || tableElement.tagName !== 'TABLE'
    ) {
      return false
    }

    const colgroup = tableElement.querySelector<HTMLElement>(':scope > colgroup')

    if (!colgroup) {
      return false
    }

    const colElements = Array.from(colgroup.children).filter(
      (child): child is HTMLElement => child.tagName === 'COL'
    )

    if (colElements.length === 0) {
      return false
    }

    let referenceRow: Element | undefined
    const itemsContainer = this.itemsElement.value

    if (itemsContainer) {
      for (let childIndex = 0; childIndex < itemsContainer.children.length; childIndex++) {
        const candidateRow = itemsContainer.children[childIndex] as HTMLElement

        if (
          candidateRow.dataset.virtualIndex !== undefined
          && candidateRow.children.length === colElements.length
          && Array.from(candidateRow.children).every(
            cell => !cell.hasAttribute('colspan') && !(cell as HTMLElement).className.includes('--none')
          )
        ) {
          referenceRow = candidateRow
          break
        }
      }
    }

    if (!referenceRow) {
      return false
    }

    const measuredWidths = Array.from(referenceRow.children).map(
      cell => Math.ceil(cell.getBoundingClientRect().width)
    )

    let isWidened = false

    for (let columnIndex = 0; columnIndex < colElements.length; columnIndex++) {
      const colElement = colElements[columnIndex]
      const measuredWidth = measuredWidths[columnIndex] ?? 0

      if (!colElement || measuredWidth <= 0) {
        continue
      }

      const columnName = colElement.dataset.col

      if (this.hasExplicitWidth(columnName)) {
        continue
      }

      const previousEntry = columnName ? this.columnWidths.get(columnName) : undefined
      const previousWidth = previousEntry
        ? (Number.parseFloat(previousEntry) || 0)
        : (colElement.dataset.virtualWidth ? (Number.parseFloat(colElement.style.width) || 0) : 0)

      if (measuredWidth > previousWidth + 1) {
        const nextWidth = `${measuredWidth}px`

        if (columnName) {
          this.columnWidths.set(columnName, nextWidth)
        }

        colElement.dataset.virtualWidth = 'auto'
        colElement.style.width = nextWidth
        isWidened = true
      }
    }

    return isWidened
  }

  /**
   * Clears auto-stabilized inline widths from `<colgroup><col>` elements.
   * Widths declared in `columnsWidth` are applied by render and are kept.
   *
   * Очищает автоматически стабилизированные inline-ширины у элементов `<colgroup><col>`.
   * Ширины, заданные в `columnsWidth`, устанавливаются рендером и сохраняются.
   */
  reset(): void {
    this.columnWidths.clear()
    const tableElement = this.element.value

    if (!isDomRuntime() || !tableElement || tableElement.tagName !== 'TABLE') {
      return
    }

    tableElement.querySelectorAll<HTMLElement>(':scope > colgroup > col[data-virtual-width]').forEach((colElement) => {
      delete colElement.dataset.virtualWidth

      if (!this.hasExplicitWidth(colElement.dataset.col)) {
        colElement.style.removeProperty('width')
      }
    })
  }

  /**
   * Clears stabilized column inline widths on unmount.
   *
   * Очищает стабилизированные inline-ширины колонок при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.reset()
  }

  /**
   * Checks whether `columnsWidth` declares a non-empty width for the column.
   *
   * Проверяет, задана ли для колонки непустая ширина в `columnsWidth`.
   * @param column column key name / имя ключа колонки
   * @returns true when the width is set from outside / true, если ширина задана извне
   */
  protected hasExplicitWidth(column?: string): boolean {
    const explicitWidths = this.props.columnsWidth

    return Boolean(
      column
      && explicitWidths
      && Object.hasOwn(explicitWidths, column)
      && explicitWidths[column] !== undefined
      && String(explicitWidths[column]).trim() !== ''
    )
  }
}

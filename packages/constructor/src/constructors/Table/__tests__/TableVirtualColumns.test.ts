// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'

import { TableVirtualColumns } from '../TableVirtualColumns'
import type { TableProps } from '../props'

function createRect(width: number, height: number = 40): DOMRect {
  return {
    top: 0,
    bottom: height,
    left: 0,
    right: width,
    width,
    height,
    x: 0,
    y: 0,
    toJSON: () => ({})
  }
}

describe('TableVirtualColumns', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }

    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  function setupColumns(initialProps: TableProps = {}, tagName: 'table' | 'div' = 'table') {
    const scope = effectScope()
    const props = reactive<TableProps>(initialProps)
    const tableElement = document.createElement(tagName)
    document.body.appendChild(tableElement)

    const colgroup = document.createElement('colgroup')
    const colId = document.createElement('col')
    colId.dataset.col = 'id'
    const colName = document.createElement('col')
    colName.dataset.col = 'name'
    colgroup.append(colId, colName)
    tableElement.appendChild(colgroup)

    const itemsContainer = document.createElement(tagName === 'table' ? 'tbody' : 'div')
    tableElement.appendChild(itemsContainer)

    const elementRef = ref<HTMLElement | undefined>(tableElement)
    const itemsRef = ref<HTMLElement | undefined>(itemsContainer)

    let virtualColumns!: TableVirtualColumns
    scope.run(() => {
      virtualColumns = new TableVirtualColumns(props, elementRef, itemsRef)
    })

    cleanups.push(() => {
      virtualColumns.onUnmounted()
      scope.stop()
      tableElement.remove()
    })

    return { props, tableElement, colId, colName, itemsContainer, virtualColumns }
  }

  it('should stabilize auto columns monotonically, preserve explicit columnsWidth, and skip colspan/--none rows', () => {
    const { colId, colName, itemsContainer, virtualColumns } = setupColumns({
      columnsWidth: { id: 80 }
    })
    colId.style.width = '80px'

    // Skipped row with colspan
    const spannedRow = document.createElement('tr')
    spannedRow.dataset.virtualIndex = '0'
    const spannedCell = document.createElement('td')
    spannedCell.setAttribute('colspan', '2')
    spannedRow.appendChild(spannedCell)
    itemsContainer.appendChild(spannedRow)

    // Skipped row with --none cell
    const noneRow = document.createElement('tr')
    noneRow.dataset.virtualIndex = '1'
    const noneCell = document.createElement('td')
    noneCell.className = 'd1-table__cell--none'
    noneRow.append(document.createElement('td'), noneCell)
    itemsContainer.appendChild(noneRow)

    virtualColumns.update()
    expect(virtualColumns.getWidth('name')).toBeUndefined()

    // Valid reference row
    const validRow = document.createElement('tr')
    validRow.dataset.virtualIndex = '2'
    const cellId = document.createElement('td')
    const cellName = document.createElement('td')
    let measuredNameWidth = 220
    vi.spyOn(cellId, 'getBoundingClientRect').mockReturnValue(createRect(80))
    vi.spyOn(cellName, 'getBoundingClientRect').mockImplementation(() => createRect(measuredNameWidth))
    validRow.append(cellId, cellName)
    itemsContainer.appendChild(validRow)

    virtualColumns.update()
    expect(colId.dataset.virtualWidth).toBeUndefined()
    expect(colId.style.width).toBe('80px')
    expect(colName.dataset.virtualWidth).toBe('auto')
    expect(colName.style.width).toBe('220px')
    expect(virtualColumns.getWidth('name')).toBe('220px')

    // Smaller or +1px width must NOT shrink or churn stabilized width
    measuredNameWidth = 180
    virtualColumns.update()
    expect(virtualColumns.getWidth('name')).toBe('220px')

    measuredNameWidth = 221
    virtualColumns.update()
    expect(virtualColumns.getWidth('name')).toBe('220px')

    // Growth beyond +1px updates width
    measuredNameWidth = 300
    virtualColumns.update()
    expect(virtualColumns.getWidth('name')).toBe('300px')
    expect(colName.style.width).toBe('300px')
  })

  it('should report whether a column got a wider inline width', () => {
    const { colName, itemsContainer, virtualColumns } = setupColumns()
    expect(virtualColumns.update()).toBe(false)

    const row = document.createElement('tr')
    row.dataset.virtualIndex = '0'
    const cellId = document.createElement('td')
    const cellName = document.createElement('td')
    let measuredNameWidth = 200
    vi.spyOn(cellId, 'getBoundingClientRect').mockReturnValue(createRect(80))
    vi.spyOn(cellName, 'getBoundingClientRect').mockImplementation(() => createRect(measuredNameWidth))
    row.append(cellId, cellName)
    itemsContainer.appendChild(row)

    expect(virtualColumns.update()).toBe(true)
    expect(virtualColumns.update()).toBe(false)

    measuredNameWidth = 260
    expect(virtualColumns.update()).toBe(true)
    expect(colName.style.width).toBe('260px')
  })

  it('should keep an explicit columnsWidth applied by render when reset drops a stabilized width', () => {
    const { props, colName, itemsContainer, virtualColumns } = setupColumns()
    const row = document.createElement('tr')
    row.dataset.virtualIndex = '0'
    const cellId = document.createElement('td')
    const cellName = document.createElement('td')
    vi.spyOn(cellId, 'getBoundingClientRect').mockReturnValue(createRect(100))
    vi.spyOn(cellName, 'getBoundingClientRect').mockReturnValue(createRect(240))
    row.append(cellId, cellName)
    itemsContainer.appendChild(row)

    virtualColumns.update()
    expect(colName.style.width).toBe('240px')

    // Render applies the new explicit width before the post-flush watcher calls reset()
    props.columnsWidth = { name: 420 }
    colName.style.width = '420px'
    virtualColumns.reset()

    expect(colName.style.width).toBe('420px')
    expect(colName.dataset.virtualWidth).toBeUndefined()
    expect(virtualColumns.getWidth('name')).toBeUndefined()
  })

  it('should skip non-TABLE elements and clear inline widths on reset and onUnmounted', () => {
    const flexSetup = setupColumns({}, 'div')
    const flexRow = document.createElement('div')
    flexRow.dataset.virtualIndex = '0'
    flexRow.append(document.createElement('div'), document.createElement('div'))
    flexSetup.itemsContainer.appendChild(flexRow)

    flexSetup.virtualColumns.update()
    expect(flexSetup.virtualColumns.getWidth('name')).toBeUndefined()

    const tableSetup = setupColumns()
    const row = document.createElement('tr')
    row.dataset.virtualIndex = '0'
    const cellA = document.createElement('td')
    const cellB = document.createElement('td')
    vi.spyOn(cellA, 'getBoundingClientRect').mockReturnValue(createRect(100))
    vi.spyOn(cellB, 'getBoundingClientRect').mockReturnValue(createRect(240))
    row.append(cellA, cellB)
    tableSetup.itemsContainer.appendChild(row)

    tableSetup.virtualColumns.update()
    expect(tableSetup.colName.style.width).toBe('240px')

    tableSetup.virtualColumns.reset()
    expect(tableSetup.virtualColumns.getWidth('name')).toBeUndefined()
    expect(tableSetup.colName.dataset.virtualWidth).toBeUndefined()
    expect(tableSetup.colName.style.width).toBe('')

    tableSetup.virtualColumns.update()
    expect(tableSetup.colName.style.width).toBe('240px')

    tableSetup.virtualColumns.onUnmounted()
    expect(tableSetup.colName.dataset.virtualWidth).toBeUndefined()
    expect(tableSetup.colName.style.width).toBe('')
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { PaginationInclude } from '../../../classes/PaginationInclude'
import { TableRecordInclude } from '../../TableRecord'
import { TableColumns } from '../TableColumns'
import { TableVirtual } from '../TableVirtual'
import { TableVirtualBlocks } from '../TableVirtualBlocks'
import { TableVirtualGroups } from '../TableVirtualGroups'
import { TableVirtualColumns } from '../TableVirtualColumns'
import { TableVirtualHeights } from '../TableVirtualHeights'
import { TableVirtualScrollAnchor } from '../TableVirtualScrollAnchor'
import { TableVirtualSticky } from '../TableVirtualSticky'
import { TableVirtualViewport } from '../TableVirtualViewport'
import { TableVirtualWindow } from '../TableVirtualWindow'
import type { TableProps } from '../props'
import type { TableVirtualRowBlock, TableVirtualSpacerBlock } from '../basicTypes'

type RowFixture = {
  id: number
  name: string | { label: string, stickyTop?: boolean }
}

function generateRows(count: number): RowFixture[] {
  const rows: RowFixture[] = []

  for (let index = 0; index < count; index++) {
    rows.push({
      id: index + 1,
      name: `Row ${index + 1}`
    })
  }

  return rows
}

function createRect(top: number, height: number, width: number = 800): DOMRect {
  return {
    top,
    bottom: top + height,
    left: 0,
    right: width,
    width,
    height,
    x: 0,
    y: top,
    toJSON: () => ({})
  }
}

describe('TableVirtual', () => {
  const naming = new DesignName('d1.table')
  const cleanups: Array<() => void> = []

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }

    document.body.innerHTML = ''
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function setupVirtual(initialProps: TableProps) {
    const scope = effectScope()
    const props = reactive<TableProps>(initialProps)

    const wrapper = document.createElement('div')
    Object.defineProperty(wrapper, 'clientWidth', { configurable: true, get: () => 900 })
    document.body.appendChild(wrapper)

    const tableElement = document.createElement('table')
    wrapper.appendChild(tableElement)

    const colgroup = document.createElement('colgroup')
    const colId = document.createElement('col')
    colId.dataset.col = 'id'
    const colName = document.createElement('col')
    colName.dataset.col = 'name'
    colgroup.append(colId, colName)
    tableElement.appendChild(colgroup)

    const itemsContainer = document.createElement('tbody')
    tableElement.appendChild(itemsContainer)

    const elementRef = ref<HTMLElement | undefined>(tableElement)
    const itemsRef = ref<HTMLElement | undefined>(itemsContainer)

    let columns!: TableColumns
    let pagination!: PaginationInclude<RowFixture>
    let tableRecord!: TableRecordInclude
    let virtual!: TableVirtual
    let virtualBlocks!: TableVirtualBlocks
    let virtualColumns!: TableVirtualColumns
    let virtualGroups!: TableVirtualGroups
    let virtualHeights!: TableVirtualHeights
    let virtualScrollAnchor!: TableVirtualScrollAnchor
    let virtualSticky!: TableVirtualSticky
    let virtualViewport!: TableVirtualViewport
    let virtualWindow!: TableVirtualWindow

    scope.run(() => {
      columns = new TableColumns(props)
      pagination = new PaginationInclude<RowFixture>(props)
      tableRecord = new TableRecordInclude(props, naming)
      virtualColumns = new TableVirtualColumns(props, elementRef, itemsRef)
      virtualGroups = new TableVirtualGroups(
        () => columns,
        () => pagination as unknown as PaginationInclude
      )
      virtualHeights = new TableVirtualHeights(props, itemsRef)
      virtualSticky = new TableVirtualSticky(
        props,
        () => columns,
        () => pagination as unknown as PaginationInclude,
        () => tableRecord
      )
      virtualViewport = new TableVirtualViewport(
        elementRef,
        () => virtual
      )
      virtualScrollAnchor = new TableVirtualScrollAnchor(
        props,
        () => virtualSticky,
        () => virtualViewport,
        itemsRef
      )
      virtualWindow = new TableVirtualWindow(
        props,
        () => pagination as unknown as PaginationInclude,
        () => virtualGroups,
        () => virtualHeights,
        () => virtualScrollAnchor,
        () => virtualViewport,
        itemsRef
      )
      virtualBlocks = new TableVirtualBlocks(
        () => virtualGroups,
        () => virtualHeights,
        () => virtualSticky,
        () => virtualViewport,
        () => virtualWindow
      )
      virtual = new TableVirtual(
        props,
        elementRef,
        () => pagination as unknown as PaginationInclude,
        () => virtualBlocks,
        () => virtualColumns,
        () => virtualHeights,
        () => virtualScrollAnchor,
        () => virtualViewport,
        () => virtualWindow,
        itemsRef
      )
    })

    const cleanup = (): void => {
      virtual.onUnmounted()
      virtualViewport.onUnmounted()
      virtualColumns.onUnmounted()
      scope.stop()
      wrapper.remove()
    }
    cleanups.push(cleanup)

    return {
      props,
      wrapper,
      tableElement,
      colgroup,
      colId,
      colName,
      itemsContainer,
      columns,
      pagination,
      virtual,
      virtualBlocks,
      virtualColumns,
      virtualHeights,
      virtualScrollAnchor,
      virtualSticky,
      virtualViewport,
      virtualWindow,
      cleanup
    }
  }

  describe('Predicates and parsePixelHeight boundary handling', () => {
    it('should activate only when lazy is not false and count exceeds THRESHOLD (64)', () => {
      expect(TableVirtual.is({}, 0)).toBe(false)
      expect(TableVirtual.is({}, 64)).toBe(false)
      expect(TableVirtual.is({}, 65)).toBe(true)
      expect(TableVirtual.is({ lazy: true }, 65)).toBe(true)
      expect(TableVirtual.is({ lazy: false }, 10000)).toBe(false)
      expect(TableVirtual.is({ lazy: true }, () => 10000)).toBe(true)
      expect(TableVirtual.is({ lazy: false }, () => 10000)).toBe(false)
    })

    it.each([
      { input: undefined, expected: undefined },
      { input: 0, expected: undefined },
      { input: -24, expected: undefined },
      { input: Number.NaN, expected: undefined },
      { input: Number.POSITIVE_INFINITY, expected: undefined },
      { input: '', expected: undefined },
      { input: '   ', expected: undefined },
      { input: '3rem', expected: undefined },
      { input: 'calc(2rem + 4px)', expected: undefined },
      { input: 44, expected: 44 },
      { input: '52', expected: 52 },
      { input: ' 60px ', expected: 60 },
      { input: '0px', expected: undefined },
      { input: '-12px', expected: undefined }
    ])('should parse defaultHeight=$input as $expected', ({ input, expected }) => {
      expect(TableVirtualHeights.parsePixelHeight(input)).toBe(expected)
    })

    it('should stay side-effect-free before onMounted', () => {
      const addListenerSpy = vi.spyOn(window, 'addEventListener')
      const { virtual } = setupVirtual({
        columns: ['id', 'name'],
        list: generateRows(10000)
      })

      expect(addListenerSpy).not.toHaveBeenCalled()
      expect(virtual.isActive()).toBe(true)
    })
  })

  describe('10,000-row Fenwick windowing, scroll positions, and height conservation', () => {
    it('should slice 10,000 rows with exact total height at top, middle, and bottom scroll positions', () => {
      const rows = generateRows(10000)
      const { virtual, itemsContainer, pagination, columns } = setupVirtual({
        columns: ['id', 'name'],
        keyValue: 'id',
        defaultHeight: 50,
        list: rows
      })

      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 })

      // 1. At top (scroll = 0): no top spacer so row 0 stays :first-child, 40 initial rows + bottom spacer
      const initialBlocks = virtual.getBlocks(pagination.list, columns.list)!
      expect(initialBlocks).toBeDefined()
      expect(initialBlocks[0]).toEqual({
        type: 'row',
        index: 0,
        item: rows[0]
      })

      const initialRows = initialBlocks.filter((block): block is TableVirtualRowBlock => block.type === 'row')
      const initialSpacers = initialBlocks.filter((block): block is TableVirtualSpacerBlock => block.type === 'spacer')
      expect(initialRows).toHaveLength(TableVirtualWindow.INITIAL_COUNT)
      expect(initialSpacers).toHaveLength(1)
      expect(initialSpacers[0]).toEqual({
        type: 'spacer',
        key: 'spacer-bottom',
        position: 'bottom',
        height: (10000 - TableVirtualWindow.INITIAL_COUNT) * 50
      })

      // Mount and scroll midway to offset 250,000px (row ~5,000)
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-250000, 500000))
      virtual.onMounted()

      const midBlocks = virtual.getBlocks(pagination.list, columns.list)!
      const midRows = midBlocks.filter((block): block is TableVirtualRowBlock => block.type === 'row')
      const midSpacers = midBlocks.filter((block): block is TableVirtualSpacerBlock => block.type === 'spacer')

      expect(midRows.length).toBeLessThan(80)
      expect(midRows.some(row => row.index === 5000)).toBe(true)
      expect(midSpacers).toHaveLength(2)
      expect(midSpacers[0]?.position).toBe('top')
      expect(midSpacers[1]?.position).toBe('bottom')

      const totalMidHeight = midSpacers.reduce((acc, spacer) => acc + spacer.height, 0) + midRows.length * 50
      expect(totalMidHeight).toBe(10000 * 50)

      // Scroll to very bottom (offset 499,500px -> row 9,999): no bottom spacer
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-499500, 500000))
      window.dispatchEvent(new Event('scroll'))
      vi.advanceTimersByTime(32)

      const endBlocks = virtual.getBlocks(pagination.list, columns.list)!
      const endRows = endBlocks.filter((block): block is TableVirtualRowBlock => block.type === 'row')
      const endSpacers = endBlocks.filter((block): block is TableVirtualSpacerBlock => block.type === 'spacer')

      expect(endRows[endRows.length - 1]?.index).toBe(9999)
      expect(endSpacers).toHaveLength(1)
      expect(endSpacers[0]?.position).toBe('top')
      expect(endSpacers[0]!.height + endRows.length * 50).toBe(10000 * 50)
    })

    it('should keep stickyTop rows (prop keys and cell-level stickyTop) mounted in ascending order with exact middle spacers', () => {
      const rows = generateRows(10000)
      rows[12] = {
        id: 13,
        name: { label: 'Pinned Cell Row 13', stickyTop: true }
      }

      const { virtual, itemsContainer, pagination, columns } = setupVirtual({
        columns: ['id', 'name'],
        keyValue: 'id',
        stickyTop: ['5', '9500'],
        defaultHeight: 40,
        list: rows
      })

      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 500 })
      // Scrolled to middle around row 4,000 (offset 160,000px)
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-160000, 400000))
      virtual.onMounted()

      const blocks = virtual.getBlocks(pagination.list, columns.list)!
      const renderedRows = blocks.filter((block): block is TableVirtualRowBlock => block.type === 'row')
      const renderedSpacers = blocks.filter((block): block is TableVirtualSpacerBlock => block.type === 'spacer')
      const renderedIndices = renderedRows.map(row => row.index)

      // Row 4 (id='5'), Row 12 (cell stickyTop), and Row 9499 (id='9500') must all stay rendered!
      expect(renderedIndices).toContain(4)
      expect(renderedIndices).toContain(12)
      expect(renderedIndices).toContain(9499)

      // Strictly ascending with zero duplicates
      for (let position = 1; position < renderedIndices.length; position++) {
        expect(renderedIndices[position]!).toBeGreaterThan(renderedIndices[position - 1]!)
      }

      // First spacer before index 4 must be exactly 4 * 40 = 160px
      expect(blocks[0]).toEqual({
        type: 'spacer',
        key: 'spacer-0',
        position: 'top',
        height: 4 * 40
      })
      expect(blocks[1]).toMatchObject({ type: 'row', index: 4 })

      // Spacer between index 4 and index 12 must be (12 - 5) * 40 = 280px
      expect(blocks[2]).toEqual({
        type: 'spacer',
        key: 'spacer-5',
        position: 'middle',
        height: 7 * 40
      })
      expect(blocks[3]).toMatchObject({ type: 'row', index: 12 })

      // Total conserved height across all spacers + rendered rows === 10000 * 40
      const totalHeight = renderedSpacers.reduce((acc, spacer) => acc + spacer.height, 0)
        + renderedRows.length * 40
      expect(totalHeight).toBe(400000)
    })

    it('should calibrate default height from DOM rows, update variable row heights, stabilize <col> widths, and clean up on unmount', async () => {
      const rows = generateRows(200)
      const { virtual, virtualColumns, wrapper, itemsContainer, colId, colName, pagination, columns, cleanup } = setupVirtual({
        columns: ['id', 'name'],
        columnsWidth: { id: 80 },
        list: rows
      })

      colId.style.width = '80px'

      // Populate two mock rendered DOM rows inside itemsContainer
      const firstRow = document.createElement('tr')
      firstRow.dataset.virtualIndex = '0'
      Object.defineProperty(firstRow, 'offsetHeight', { configurable: true, get: () => 40 })

      const firstCellId = document.createElement('td')
      vi.spyOn(firstCellId, 'getBoundingClientRect').mockReturnValue(createRect(0, 40, 80))
      const firstCellName = document.createElement('td')
      vi.spyOn(firstCellName, 'getBoundingClientRect').mockReturnValue(createRect(80, 40, 260))
      firstRow.append(firstCellId, firstCellName)

      const tallRow = document.createElement('tr')
      tallRow.dataset.virtualIndex = '1'
      Object.defineProperty(tallRow, 'offsetHeight', { configurable: true, get: () => 100 })
      tallRow.append(document.createElement('td'), document.createElement('td'))

      itemsContainer.append(firstRow, tallRow)
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(0, 8000))

      virtual.onMounted()
      vi.advanceTimersByTime(32)
      await nextTick()

      // Calibrated average of (40 + 100) / 2 = 70px for unmeasured rows, 40px for row 0, 100px for row 1
      const blocks = virtual.getBlocks(pagination.list, columns.list)!
      const renderedRows = blocks.filter((block): block is TableVirtualRowBlock => block.type === 'row')
      const spacers = blocks.filter((block): block is TableVirtualSpacerBlock => block.type === 'spacer')

      expect(spacers).toHaveLength(1)
      expect(spacers[0]?.height).toBe((200 - renderedRows.length) * 70)

      // Explicit columnsWidth ('id': 80) untouched; auto column ('name') stabilized to 260px
      expect(colId.dataset.virtualWidth).toBeUndefined()
      expect(colId.style.width).toBe('80px')
      expect(colName.dataset.virtualWidth).toBe('auto')
      expect(colName.style.width).toBe('260px')
      expect(virtualColumns.getWidth('name')).toBe('260px')

      // Responsive container resize clears stabilized width so layout can reflow
      Object.defineProperty(wrapper, 'clientWidth', { configurable: true, get: () => 360 })
      virtual.update()
      expect(colName.dataset.virtualWidth).toBeUndefined()
      expect(colName.style.width).toBe('')

      // Re-stabilize and verify full cleanup on unmount
      virtual.update()
      expect(colName.dataset.virtualWidth).toBe('auto')

      const removeWindowSpy = vi.spyOn(window, 'removeEventListener')
      cleanup()
      expect(removeWindowSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })
      expect(colName.dataset.virtualWidth).toBeUndefined()
      expect(colName.style.width).toBe('')
    })

    it('should compensate upward scroll drift on unmeasured variable-height rows when overflow-anchor is absent (Safari/WebKit) and skip when drift is 0', async () => {
      const rows = generateRows(10000)
      const { virtual, itemsContainer } = setupVirtual({
        columns: ['id', 'name'],
        defaultHeight: 48,
        list: rows
      })

      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 })
      const scrollBySpy = vi.spyOn(window, 'scrollBy').mockImplementation(() => {})

      // Start scrolled deep at row ~5,000 (offset 240,000px)
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-240000, 480000))
      virtual.onMounted()
      await nextTick()

      // Mount a visible anchor row (index 5004) inside itemsContainer at viewport top = 92px
      const anchorRow = document.createElement('tr')
      anchorRow.dataset.virtualIndex = '5004'
      let simulatedAnchorTop = 92
      Object.defineProperty(anchorRow, 'offsetHeight', { configurable: true, get: () => 84 })
      vi.spyOn(anchorRow, 'getBoundingClientRect').mockImplementation(() => createRect(simulatedAnchorTop, 84))
      itemsContainer.appendChild(anchorRow)

      // Scroll UP by 600px so unmeasured rows above previous windowStart enter the DOM
      // Simulate Safari/WebKit (no CSS overflow-anchor): tall newly mounted rows push anchorRow down by +420px to 512px
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-239400, 480000))
      virtual.updateWindow()
      simulatedAnchorTop = 512
      await nextTick()

      expect(scrollBySpy).toHaveBeenCalledTimes(1)
      expect(scrollBySpy).toHaveBeenCalledWith({ top: 420, behavior: 'instant' })

      // When native CSS overflow-anchor already kept anchorRow at top (drift === 0), scrollBy must NOT double-fire
      scrollBySpy.mockClear()
      simulatedAnchorTop = 92
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-238200, 480000))
      virtual.updateWindow()
      await nextTick()

      expect(scrollBySpy).not.toHaveBeenCalled()
    })

    it('should keep the visible row in place when a wider column reflows the rows', async () => {
      const { virtual, itemsContainer, colName } = setupVirtual({
        columns: ['id', 'name'],
        list: generateRows(200)
      })

      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 })
      const scrollBySpy = vi.spyOn(window, 'scrollBy').mockImplementation(() => {})
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-400, 9600))

      const row = document.createElement('tr')
      row.dataset.virtualIndex = '10'
      Object.defineProperty(row, 'offsetHeight', { configurable: true, get: () => 48 })
      // Widening the `name` column rewraps the rows above and pushes this row 40px down
      vi.spyOn(row, 'getBoundingClientRect').mockImplementation(() => createRect(colName.style.width ? 140 : 100, 48))

      const cellId = document.createElement('td')
      vi.spyOn(cellId, 'getBoundingClientRect').mockReturnValue(createRect(0, 48, 80))
      const cellName = document.createElement('td')
      vi.spyOn(cellName, 'getBoundingClientRect').mockReturnValue(createRect(80, 48, 260))
      row.append(cellId, cellName)
      itemsContainer.appendChild(row)

      virtual.onMounted()
      vi.advanceTimersByTime(32)
      await nextTick()

      expect(colName.style.width).toBe('260px')
      expect(scrollBySpy).toHaveBeenCalledTimes(1)
      expect(scrollBySpy).toHaveBeenCalledWith({ top: 40, behavior: 'instant' })
    })

    it('should invalidate wrapped row heights and recalibrate defaultRowHeight on container width resize even when defaultHeight prop was set', async () => {
      const rows = generateRows(500)
      const { virtual, wrapper, itemsContainer, pagination, columns } = setupVirtual({
        columns: ['id', 'name'],
        defaultHeight: 48,
        list: rows
      })

      let currentRowHeight = 50
      const sampleRowA = document.createElement('tr')
      sampleRowA.dataset.virtualIndex = '0'
      Object.defineProperty(sampleRowA, 'offsetHeight', { configurable: true, get: () => currentRowHeight })

      const sampleRowB = document.createElement('tr')
      sampleRowB.dataset.virtualIndex = '1'
      Object.defineProperty(sampleRowB, 'offsetHeight', { configurable: true, get: () => currentRowHeight + 30 })

      itemsContainer.append(sampleRowA, sampleRowB)
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(0, 25000))

      virtual.onMounted()
      vi.advanceTimersByTime(32)
      await nextTick()

      // Initial calibration at 900px width: average of (50 + 80) / 2 = 65px
      let blocks = virtual.getBlocks(pagination.list, columns.list)!
      let renderedCount = blocks.filter(block => block.type === 'row').length
      let bottomSpacer = blocks.find((block): block is TableVirtualSpacerBlock => block.type === 'spacer')!
      expect(bottomSpacer.height).toBe((500 - renderedCount) * 65)

      // Narrow container to 360px -> rows wrap text and grow to 110px and 140px (avg 125px), window shrinks to MIN_MOUNTED_COUNT (12)
      currentRowHeight = 110
      Object.defineProperty(wrapper, 'clientWidth', { configurable: true, get: () => 360 })
      virtual.update()
      vi.advanceTimersByTime(32)
      await nextTick()

      blocks = virtual.getBlocks(pagination.list, columns.list)!
      renderedCount = blocks.filter(block => block.type === 'row').length
      bottomSpacer = blocks.find((block): block is TableVirtualSpacerBlock => block.type === 'spacer')!
      expect(renderedCount).toBe(TableVirtualWindow.MIN_MOUNTED_COUNT)
      expect(bottomSpacer.height).toBe((500 - renderedCount) * 125)
    })

    it('should preserve the pre-resize visible row anchor when browser width reflow expands overscan rows before resize runs', async () => {
      const rows = generateRows(2000)
      const { virtual, wrapper, itemsContainer } = setupVirtual({
        columns: ['id', 'name'],
        defaultHeight: 50,
        list: rows
      })

      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 })
      const scrollBySpy = vi.spyOn(window, 'scrollBy').mockImplementation(() => {})

      // Mount scrolled at row ~1,000 (offset 50,000px) with overscan row 990 (-420px) and visible row 1002 (+110px)
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-50000, 100000))

      let overscanTop = -420
      let overscanHeight = 50
      const overscanRow = document.createElement('tr')
      overscanRow.dataset.virtualIndex = '990'
      Object.defineProperty(overscanRow, 'offsetHeight', { configurable: true, get: () => overscanHeight })
      vi.spyOn(overscanRow, 'getBoundingClientRect').mockImplementation(() => createRect(overscanTop, overscanHeight))

      let visibleRowTop = 110
      let visibleRowHeight = 60
      const visibleRow = document.createElement('tr')
      visibleRow.dataset.virtualIndex = '1002'
      Object.defineProperty(visibleRow, 'offsetHeight', { configurable: true, get: () => visibleRowHeight })
      vi.spyOn(visibleRow, 'getBoundingClientRect').mockImplementation(() => createRect(visibleRowTop, visibleRowHeight))

      itemsContainer.append(overscanRow, visibleRow)

      virtual.onMounted()
      vi.advanceTimersByTime(32)
      await nextTick()

      // Simulate browser width reflow to 390px BEFORE resize rAF fires:
      // overscan rows expand and push overscanRow INTO viewport (top=40px) and visibleRow BELOW viewport (top=980px)!
      Object.defineProperty(wrapper, 'clientWidth', { configurable: true, get: () => 390 })
      overscanHeight = 160
      visibleRowHeight = 180
      overscanTop = 40
      visibleRowTop = 980

      // Frame 1 detects width change and holds pre-resize anchor (row 1002 at top=110px);
      // Frame 2 recalibrates heights and post-flush watcher restores row 1002 by drift (980 - 110 = 870px)
      virtual.update()
      vi.advanceTimersByTime(32)
      await nextTick()

      expect(scrollBySpy).toHaveBeenCalledWith({ top: 870, behavior: 'instant' })
    })

    it('should observe parent container resize and recalibrate heights when wrapper width changes without window resize', async () => {
      const resizeCallbacks = new Map<Element, ResizeObserverCallback>()
      const originalResizeObserver = globalThis.ResizeObserver

      class MockResizeObserver {
        protected readonly callback: ResizeObserverCallback

        constructor(callback: ResizeObserverCallback) {
          this.callback = callback
        }

        observe(target: Element): void {
          resizeCallbacks.set(target, this.callback)
        }

        unobserve(target: Element): void {
          resizeCallbacks.delete(target)
        }

        disconnect(): void {
          // noop
        }
      }

      globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver

      try {
        const rows = generateRows(300)
        const { virtual, wrapper, itemsContainer, pagination, columns } = setupVirtual({
          columns: ['id', 'name'],
          defaultHeight: 48,
          list: rows
        })

        let currentRowHeight = 50
        const sampleRow = document.createElement('tr')
        sampleRow.dataset.virtualIndex = '0'
        Object.defineProperty(sampleRow, 'offsetHeight', { configurable: true, get: () => currentRowHeight })
        itemsContainer.appendChild(sampleRow)
        vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(0, 15000))

        virtual.onMounted()
        vi.advanceTimersByTime(32)
        await nextTick()

        expect(resizeCallbacks.has(wrapper)).toBe(true)

        let blocks = virtual.getBlocks(pagination.list, columns.list)!
        let renderedCount = blocks.filter(block => block.type === 'row').length
        let bottomSpacer = blocks.find((block): block is TableVirtualSpacerBlock => block.type === 'spacer')!
        expect(bottomSpacer.height).toBe((300 - renderedCount) * 50)

        // Resize only the wrapper container (simulating collapsible sidebar) without firing window resize
        currentRowHeight = 120
        Object.defineProperty(wrapper, 'clientWidth', { configurable: true, get: () => 420 })
        resizeCallbacks.get(wrapper)?.([], {} as ResizeObserver)
        vi.advanceTimersByTime(32)
        await nextTick()
        vi.advanceTimersByTime(32)
        await nextTick()

        blocks = virtual.getBlocks(pagination.list, columns.list)!
        renderedCount = blocks.filter(block => block.type === 'row').length
        bottomSpacer = blocks.find((block): block is TableVirtualSpacerBlock => block.type === 'spacer')!
        expect(bottomSpacer.height).toBe((300 - renderedCount) * 120)
      } finally {
        if (originalResizeObserver === undefined) {
          delete (globalThis as { ResizeObserver?: typeof ResizeObserver }).ResizeObserver
        } else {
          globalThis.ResizeObserver = originalResizeObserver
        }
      }
    })

    it('should preserve calibrated defaultRowHeight when list is replaced (sort/filter) and reset calibration when defaultHeight prop changes', async () => {
      const initialRows = generateRows(500)
      const { virtual, props, itemsContainer, pagination, columns } = setupVirtual({
        columns: ['id', 'name'],
        defaultHeight: 48,
        list: initialRows
      })

      let currentRowHeight = 110
      const sampleRow = document.createElement('tr')
      sampleRow.dataset.virtualIndex = '0'
      Object.defineProperty(sampleRow, 'offsetHeight', { configurable: true, get: () => currentRowHeight })
      itemsContainer.appendChild(sampleRow)
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(0, 55000))

      virtual.onMounted()
      vi.advanceTimersByTime(32)
      await nextTick()

      // Initial calibration: 110px average and MIN_MOUNTED_COUNT (12)
      let blocks = virtual.getBlocks(pagination.list, columns.list)!
      let renderedRows = blocks.filter(block => block.type === 'row')
      let bottomSpacer = blocks.find((block): block is TableVirtualSpacerBlock => block.type === 'spacer')!
      expect(renderedRows).toHaveLength(TableVirtualWindow.MIN_MOUNTED_COUNT)
      expect(bottomSpacer.height).toBe((500 - TableVirtualWindow.MIN_MOUNTED_COUNT) * 110)

      // Replace list (simulating sort/filter) — must NOT collapse back to 48px or expand to INITIAL_COUNT (40)
      props.list = [...initialRows].reverse()
      await nextTick()

      blocks = virtual.getBlocks(pagination.list, columns.list)!
      renderedRows = blocks.filter(block => block.type === 'row')
      bottomSpacer = blocks.find((block): block is TableVirtualSpacerBlock => block.type === 'spacer')!
      expect(renderedRows).toHaveLength(TableVirtualWindow.MIN_MOUNTED_COUNT)
      expect(bottomSpacer.height).toBe((500 - TableVirtualWindow.MIN_MOUNTED_COUNT) * 110)

      // If density changes after list swap, next rAF still recalibrates defaultRowHeight
      currentRowHeight = 80
      vi.advanceTimersByTime(32)
      await nextTick()

      blocks = virtual.getBlocks(pagination.list, columns.list)!
      renderedRows = blocks.filter(block => block.type === 'row')
      bottomSpacer = blocks.find((block): block is TableVirtualSpacerBlock => block.type === 'spacer')!
      expect(bottomSpacer.height).toBe((500 - renderedRows.length) * 80)

      // Changing defaultHeight prop resets calibration immediately back to new prop value (before measurement runs)
      props.defaultHeight = 64
      await nextTick()

      blocks = virtual.getBlocks(pagination.list, columns.list)!
      renderedRows = blocks.filter(block => block.type === 'row')
      bottomSpacer = blocks.find((block): block is TableVirtualSpacerBlock => block.type === 'spacer')!
      expect(renderedRows.length).toBeGreaterThanOrEqual(TableVirtualWindow.INITIAL_COUNT)
      expect(bottomSpacer.height).toBe((500 - renderedRows.length) * 64)
    })

    it('should invalidate measured flags and re-measure row heights when columnsWidth changes', async () => {
      const rows = generateRows(300)
      const { virtual, props, itemsContainer, pagination, columns } = setupVirtual({
        columns: ['id', 'name'],
        columnsWidth: { id: 60, name: '1fr' },
        defaultHeight: 48,
        list: rows
      })

      let currentRowHeight = 52
      const sampleRow = document.createElement('div')
      sampleRow.dataset.virtualIndex = '0'
      Object.defineProperty(sampleRow, 'offsetHeight', { configurable: true, get: () => currentRowHeight })
      itemsContainer.appendChild(sampleRow)
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(0, 15000))

      virtual.onMounted()
      vi.advanceTimersByTime(32)
      await nextTick()

      let blocks = virtual.getBlocks(pagination.list, columns.list)!
      let renderedCount = blocks.filter(block => block.type === 'row').length
      let bottomSpacer = blocks.find((block): block is TableVirtualSpacerBlock => block.type === 'spacer')!
      expect(bottomSpacer.height).toBe((300 - renderedCount) * 52)

      // Narrow column causes text wrapping -> taller rows when columnsWidth updates
      currentRowHeight = 104
      props.columnsWidth = { id: 60, name: 160 }
      await nextTick()
      vi.advanceTimersByTime(32)
      await nextTick()

      blocks = virtual.getBlocks(pagination.list, columns.list)!
      renderedCount = blocks.filter(block => block.type === 'row').length
      bottomSpacer = blocks.find((block): block is TableVirtualSpacerBlock => block.type === 'spacer')!
      expect(bottomSpacer.height).toBe((300 - renderedCount) * 104)
    })

    it('should respect virtualThreshold, virtualInitialCount, virtualMinCount, virtualOverscan, and virtualChunkSize with safe fallbacks', async () => {
      expect(TableVirtual.getThreshold()).toBe(TableVirtual.THRESHOLD)
      expect(TableVirtual.getThreshold({ virtualThreshold: 0 })).toBe(0)
      expect(TableVirtual.getThreshold({ virtualThreshold: 20.9 })).toBe(20)
      expect(TableVirtual.getThreshold({ virtualThreshold: -5 })).toBe(TableVirtual.THRESHOLD)
      expect(TableVirtual.getThreshold({ virtualThreshold: Number.NaN })).toBe(TableVirtual.THRESHOLD)
      expect(TableVirtual.getThreshold({ virtualThreshold: Number.POSITIVE_INFINITY })).toBe(TableVirtual.THRESHOLD)

      expect(TableVirtual.is({ virtualThreshold: 120 }, 100)).toBe(false)
      expect(TableVirtual.is({ virtualThreshold: 20 }, 21)).toBe(true)
      expect(TableVirtual.is({ virtualThreshold: 0 }, 1)).toBe(true)

      const rows = generateRows(200)
      const { virtual, props, itemsContainer, pagination, columns } = setupVirtual({
        columns: ['id', 'name'],
        defaultHeight: 50,
        list: rows,
        virtualInitialCount: 15,
        virtualThreshold: 20,
        virtualMinCount: 20,
        virtualOverscan: 0,
        virtualChunkSize: 10
      })

      // Before DOM measurement: exact virtualInitialCount (15) rows rendered
      let blocks = virtual.getBlocks(pagination.list, columns.list)!
      expect(blocks.filter(block => block.type === 'row')).toHaveLength(15)

      // Update virtualInitialCount up to 80 before measurement -> 80 rows rendered
      props.virtualInitialCount = 80
      await nextTick()
      blocks = virtual.getBlocks(pagination.list, columns.list)!
      expect(blocks.filter(block => block.type === 'row')).toHaveLength(80)

      // Invalid virtualInitialCount values fall back to default INITIAL_COUNT (40)
      props.virtualInitialCount = 0
      await nextTick()
      blocks = virtual.getBlocks(pagination.list, columns.list)!
      expect(blocks.filter(block => block.type === 'row')).toHaveLength(TableVirtualWindow.INITIAL_COUNT)

      // Mount with sample measured row: virtualMinCount (20) and virtualChunkSize (10) apply
      const sampleRow = document.createElement('tr')
      sampleRow.dataset.virtualIndex = '0'
      Object.defineProperty(sampleRow, 'offsetHeight', { configurable: true, get: () => 50 })
      itemsContainer.appendChild(sampleRow)
      vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-2000, 10000))

      virtual.onMounted()
      vi.advanceTimersByTime(32)
      await nextTick()

      blocks = virtual.getBlocks(pagination.list, columns.list)!
      let rowBlocks = blocks.filter(block => block.type === 'row')
      expect(rowBlocks.length).toBeGreaterThanOrEqual(20)
      expect((rowBlocks[0] as { index: number }).index % 10).toBe(0)

      // Larger virtualOverscan expands window immediately
      const countWithoutOverscan = rowBlocks.length
      props.virtualOverscan = 1200
      await nextTick()
      vi.advanceTimersByTime(32)
      await nextTick()
      blocks = virtual.getBlocks(pagination.list, columns.list)!
      rowBlocks = blocks.filter(block => block.type === 'row')
      expect(rowBlocks.length).toBeGreaterThan(countWithoutOverscan)

      // Invalid virtualMinCount falls back cleanly to MIN_MOUNTED_COUNT (12)
      props.virtualMinCount = -1
      props.virtualOverscan = 0
      await nextTick()
      vi.advanceTimersByTime(32)
      await nextTick()
      blocks = virtual.getBlocks(pagination.list, columns.list)!
      expect(blocks.filter(block => block.type === 'row').length).toBeGreaterThanOrEqual(TableVirtualWindow.MIN_MOUNTED_COUNT)

      // Raising virtualThreshold above list length disables virtualization cleanly
      props.virtualThreshold = 250
      await nextTick()
      expect(virtual.getBlocks(pagination.list, columns.list)).toBeUndefined()
    })
  })
})

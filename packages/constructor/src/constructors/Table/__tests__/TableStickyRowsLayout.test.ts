// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest'
import { ref } from 'vue'

import { TableStickyRowsLayout } from '../TableStickyRowsLayout'

const setLayout = (element: HTMLElement, top: number, height: number, offsetParent: HTMLElement | null = null): void => {
  Object.defineProperty(element, 'offsetTop', { configurable: true, get: () => top })
  Object.defineProperty(element, 'offsetHeight', { configurable: true, get: () => height })
  Object.defineProperty(element, 'offsetParent', { configurable: true, get: () => offsetParent })
}

const setScroll = (element: HTMLElement, scrollHeight: number, clientHeight: number): void => {
  Object.defineProperty(element, 'scrollHeight', { configurable: true, get: () => scrollHeight })
  Object.defineProperty(element, 'clientHeight', { configurable: true, get: () => clientHeight })
}

describe('TableStickyRowsLayout', () => {
  beforeEach(() => {
    vi.stubGlobal('CSS', { supports: () => true })
  })

  afterEach(() => {
    document.body.innerHTML = ''
    document.body.removeAttribute('style')
    document.documentElement.removeAttribute('style')
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('should detect isScrollable and isBlocked accurately', () => {
    const parent = document.createElement('div')
    const table = document.createElement('table')
    parent.appendChild(table)
    document.body.appendChild(parent)
    setScroll(parent, 500, 500)

    const layout = new TableStickyRowsLayout({ stickyScrollBottom: true }, ref<HTMLElement>())

    expect(layout.isScrollable(parent)).toBe(false)
    expect(layout.isBlocked(table, parent)).toBe(true)
    expect(layout.isBlocked(table, window)).toBe(false)

    setScroll(parent, 800, 500)
    expect(layout.isScrollable(parent)).toBe(true)
    expect(layout.isBlocked(table, parent)).toBe(false)
  })

  it('should detect when script fallback is required', () => {
    const layout = new TableStickyRowsLayout({}, ref<HTMLElement>())
    expect(layout.isScriptRequired(window)).toBe(false)

    // Non-scrollable element scroller
    const scroller = document.createElement('div')
    setScroll(scroller, 300, 300)
    expect(layout.isScriptRequired(scroller)).toBe(true)

    setScroll(scroller, 600, 300)
    expect(layout.isScriptRequired(scroller)).toBe(false)

    // Root + body overflow traps scroll
    document.documentElement.style.overflowY = 'auto'
    document.body.style.overflowY = 'auto'
    expect(layout.isScriptRequired(window)).toBe(true)
    document.documentElement.style.overflowY = ''
    document.body.style.overflowY = ''

    // Quirks Mode
    Object.defineProperty(document, 'compatMode', { configurable: true, get: () => 'BackCompat' })
    expect(layout.isScriptRequired(window)).toBe(true)
    Reflect.deleteProperty(document, 'compatMode')

    // Missing CSS.supports
    vi.stubGlobal('CSS', { supports: () => false })
    expect(layout.isScriptRequired(window)).toBe(true)
  })

  it('should compute header offset for native sticky and held headers', () => {
    const header = document.createElement('thead')
    header.style.position = 'relative'
    header.style.top = '12px'
    header.style.scrollMarginTop = '20px'
    setLayout(header, 0, 36)
    document.body.appendChild(header)

    const layout = new TableStickyRowsLayout({}, ref<HTMLElement | undefined>(header))

    expect(layout.getHeaderOffset()).toBeUndefined()
    expect(layout.getHeaderOffset(header)).toBe(56)

    header.style.position = 'sticky'
    expect(layout.getHeaderOffset()).toBe(48)
  })

  it('should accumulate offsetTop across offsetParent chain and format getRange', () => {
    const outer = document.createElement('div')
    const inner = document.createElement('div')
    setLayout(outer, 120, 500)
    setLayout(inner, 45, 200, outer)

    const layout = new TableStickyRowsLayout({}, ref<HTMLElement>())

    expect(layout.getOffsetTop(inner)).toBe(165)
    expect(layout.getRange(30, window)).toBe('cover calc(100dvh + 30px)')

    const container = document.createElement('div')
    expect(layout.getRange(30, container)).toBe('exit-crossing 30px')

    Object.defineProperty(document.documentElement, 'scrollWidth', { configurable: true, get: () => 1200 })
    onTestFinished(() => {
      Reflect.deleteProperty(document.documentElement, 'scrollWidth')
    })
    expect(layout.getRange(30, window)).toBe('exit-crossing 30px')
  })

  it('should collect only own stickyTop rows and batch-measure offsets', () => {
    const table = document.createElement('div')
    table.setAttribute('role', 'table')
    const row = document.createElement('div')
    row.setAttribute('role', 'row')
    row.style.scrollMarginTop = '10px'
    const cell = document.createElement('div')
    cell.dataset.stickyTop = 'active'
    setLayout(row, 160, 40)

    const nestedTable = document.createElement('div')
    nestedTable.setAttribute('role', 'table')
    const nestedRow = document.createElement('div')
    nestedRow.setAttribute('role', 'row')
    const nestedCell = document.createElement('div')
    nestedCell.dataset.stickyTop = 'active'
    nestedRow.appendChild(nestedCell)
    nestedTable.appendChild(nestedRow)
    cell.appendChild(nestedTable)
    row.appendChild(cell)
    table.appendChild(row)
    document.body.appendChild(table)

    const layout = new TableStickyRowsLayout({}, ref<HTMLElement>())
    const rows = layout.getRows(table)

    expect(rows).toEqual([row])
    expect(layout.measureRows(rows, 100, 1000)).toEqual([
      { element: row, start: 50, distance: 900 }
    ])
    expect(layout.measureRows(rows, 100, 1000, 24)).toEqual([
      { element: row, start: 36, distance: 900 }
    ])
  })
})

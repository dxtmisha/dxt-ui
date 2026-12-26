// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { TableStickyRowsHolder } from '../TableStickyRowsHolder'
import { TableStickyRowsLayout } from '../TableStickyRowsLayout'

const setLayout = (element: HTMLElement, top: number, height: number): void => {
  Object.defineProperty(element, 'offsetTop', { configurable: true, get: () => top })
  Object.defineProperty(element, 'offsetHeight', { configurable: true, get: () => height })
  Object.defineProperty(element, 'offsetParent', { configurable: true, get: () => null })
}

describe('TableStickyRowsHolder', () => {
  const naming = new DesignName('dxt.table')
  const property = (name: string): string => naming.getStyle(`sticky-row-${name}`)

  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  function setupHolder() {
    const subject = document.createElement('div')
    const table = document.createElement('div')
    const header = document.createElement('div')
    const row = document.createElement('div')
    table.append(header, row)
    subject.appendChild(table)
    document.body.appendChild(subject)

    setLayout(subject, 100, 1020)
    setLayout(table, 100, 1000)
    setLayout(header, 100, 30)
    setLayout(row, 160, 40)

    const headerRef = ref<HTMLElement | undefined>(header)
    const layout = new TableStickyRowsLayout({ headerTop: true, stickyScrollBottom: true }, headerRef)
    const holder = new TableStickyRowsHolder(naming, () => layout, headerRef)

    return { subject, table, header, row, headerRef, holder }
  }

  it('should apply native mode and clear stale top variable when switching to timeline', () => {
    const { subject, table, header, row, holder } = setupHolder()

    holder.holdByBrowser([row], 40)
    expect(row.dataset.stickyRow).toBe('native')
    expect(row.style.getPropertyValue(property('top'))).toBe('40px')

    holder.holdRows('timeline', [row], subject, window, table, 40)
    expect(row.dataset.stickyRow).toBe('timeline')
    expect(row.style.getPropertyValue(property('top'))).toBe('')
    expect(row.style.getPropertyValue(property('distance'))).toBe('900px')
    expect(subject.dataset.stickyRows).toBe('active')
    expect(holder.getHeader()).toBe(header)
    expect(header.dataset.stickyHeader).toBe('timeline')
  })

  it('should clamp shift updates in script mode for window and custom scroller and clean stale shift on switch', () => {
    const { subject, table, header, row, holder } = setupHolder()

    // Window scroller
    holder.holdRows('script', [row], subject, window, table, 40)
    vi.spyOn(subject, 'getBoundingClientRect').mockReturnValue({ top: -200 } as DOMRect)
    holder.updateShift()
    expect(row.style.getPropertyValue(property('shift'))).toBe('180px')
    expect(header.style.getPropertyValue(property('shift'))).toBe('210px')

    // Custom scroller
    const customScroller = document.createElement('div')
    vi.spyOn(customScroller, 'getBoundingClientRect').mockReturnValue({ top: 50 } as DOMRect)
    holder.holdRows('script', [row], subject, customScroller, table, 40)
    holder.updateShift()
    expect(row.style.getPropertyValue(property('shift'))).toBe('230px')

    // Switch back to timeline cleans shift vars
    holder.holdRows('timeline', [row], subject, window, table, 40)
    expect(row.style.getPropertyValue(property('shift'))).toBe('')
    expect(header.style.getPropertyValue(property('shift'))).toBe('')
  })

  it('should preserve running header animation on re-measure, release replaced header, and restore on unmount', () => {
    const { subject, table, header, row, headerRef, holder } = setupHolder()

    holder.holdRows('timeline', [row], subject, window, table, 40)
    const removeSpy = vi.spyOn(header.style, 'removeProperty')
    holder.holdRows('timeline', [row], subject, window, table, 40)
    expect(removeSpy).not.toHaveBeenCalled()

    const nextHeader = document.createElement('div')
    setLayout(nextHeader, 100, 30)
    table.appendChild(nextHeader)
    headerRef.value = nextHeader

    holder.holdRows('timeline', [row], subject, window, table, 40)
    expect(header.dataset.stickyHeader).toBeUndefined()
    expect(nextHeader.dataset.stickyHeader).toBe('timeline')
    expect(holder.getHeader()).toBe(nextHeader)

    holder.onUnmounted()
    expect(row.dataset.stickyRow).toBeUndefined()
    expect(nextHeader.dataset.stickyHeader).toBeUndefined()
    expect(subject.dataset.stickyRows).toBeUndefined()
    expect(holder.getHeader()).toBeUndefined()
  })
})

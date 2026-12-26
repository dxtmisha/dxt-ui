// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'

import { PaginationInclude } from '../../../classes/PaginationInclude'
import { TableColumns } from '../TableColumns'
import { TableVirtualGroups } from '../TableVirtualGroups'
import { TableVirtualHeights } from '../TableVirtualHeights'
import type { TableVirtualScrollAnchor } from '../TableVirtualScrollAnchor'
import type { TableVirtualViewport } from '../TableVirtualViewport'
import { TableVirtualWindow } from '../TableVirtualWindow'
import type { TableProps } from '../props'

function createRect(top: number, height: number): DOMRect {
  return {
    top,
    bottom: top + height,
    left: 0,
    right: 800,
    width: 800,
    height,
    x: 0,
    y: top,
    toJSON: () => ({})
  }
}

describe('TableVirtualWindow', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }

    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  function setupWindow(initialProps: TableProps = {}) {
    const scope = effectScope()
    const props = reactive<TableProps>(initialProps)
    const itemsContainer = document.createElement('tbody')
    document.body.appendChild(itemsContainer)
    const itemsRef = ref<HTMLElement | undefined>(itemsContainer)

    const setPending = vi.fn()
    const updateLastVisible = vi.fn()
    const capture = vi.fn(() => ({ occludedTop: 0, rowIndex: 100, top: 80 }))

    const mockAnchor = {
      capture,
      setPending,
      updateLastVisible
    } as unknown as TableVirtualScrollAnchor
    const mockViewport = {
      getVisibleBounds: () => ({ visibleTop: 0, visibleBottom: 600 })
    } as unknown as TableVirtualViewport

    let pagination!: PaginationInclude
    let heights!: TableVirtualHeights
    let virtualWindow!: TableVirtualWindow

    scope.run(() => {
      const columns = new TableColumns(props)

      pagination = new PaginationInclude(props)

      const virtualGroups = new TableVirtualGroups(
        () => columns,
        () => pagination
      )

      heights = new TableVirtualHeights(props, itemsRef)
      virtualWindow = new TableVirtualWindow(
        props,
        () => pagination,
        () => virtualGroups,
        () => heights,
        () => mockAnchor,
        () => mockViewport,
        itemsRef
      )
    })

    cleanups.push(() => {
      scope.stop()
      itemsContainer.remove()
    })

    return {
      props,
      itemsContainer,
      heights,
      virtualWindow,
      capture,
      setPending,
      updateLastVisible
    }
  }

  it('should normalize config options with safe fallbacks for invalid values', () => {
    const { props, virtualWindow } = setupWindow()

    expect(TableVirtualWindow.CHUNK_SIZE).toBe(6)
    expect(TableVirtualWindow.INITIAL_COUNT).toBe(40)
    expect(TableVirtualWindow.MIN_MOUNTED_COUNT).toBe(12)
    expect(TableVirtualWindow.OVERSCAN_PX).toBe(640)

    expect(virtualWindow.getChunkSize()).toBe(6)
    expect(virtualWindow.getInitialCount()).toBe(40)
    expect(virtualWindow.getMinMountedCount()).toBe(12)
    expect(virtualWindow.getOverscanPixels()).toBe(640)

    props.virtualChunkSize = 10.9
    props.virtualInitialCount = 25.7
    props.virtualMinCount = 15.2
    props.virtualOverscan = 0
    expect(virtualWindow.getChunkSize()).toBe(10)
    expect(virtualWindow.getInitialCount()).toBe(25)
    expect(virtualWindow.getMinMountedCount()).toBe(15)
    expect(virtualWindow.getOverscanPixels()).toBe(0)

    props.virtualChunkSize = 0
    props.virtualInitialCount = -3
    props.virtualMinCount = Number.NaN
    props.virtualOverscan = Number.POSITIVE_INFINITY
    expect(virtualWindow.getChunkSize()).toBe(6)
    expect(virtualWindow.getInitialCount()).toBe(40)
    expect(virtualWindow.getMinMountedCount()).toBe(12)
    expect(virtualWindow.getOverscanPixels()).toBe(640)
  })

  it('should clamp getBounds for measured and unmeasured states and support syncInitialEnd/reset', () => {
    const { props, virtualWindow } = setupWindow({ virtualInitialCount: 20, virtualMinCount: 10 })

    expect(virtualWindow.start.value).toBe(0)
    expect(virtualWindow.end.value).toBe(19)
    expect(virtualWindow.getBounds(100, false)).toEqual({ start: 0, end: 19 })
    expect(virtualWindow.getBounds(10, true)).toEqual({ start: 0, end: 9 })

    virtualWindow.start.value = 95
    virtualWindow.end.value = 120
    expect(virtualWindow.getBounds(100, true)).toEqual({ start: 90, end: 99 })

    props.virtualInitialCount = 30
    virtualWindow.syncInitialEnd()
    expect(virtualWindow.end.value).toBe(29)

    virtualWindow.reset()
    expect(virtualWindow.start.value).toBe(0)
    expect(virtualWindow.end.value).toBe(29)
  })

  it('should quantize window updates, capture anchor when scrolling up over unmeasured rows, and reset when inactive', () => {
    const list = Array.from({ length: 500 }, (_, index) => ({ id: index }))
    const { itemsContainer, virtualWindow, capture, setPending, updateLastVisible } = setupWindow({
      defaultHeight: 50,
      virtualChunkSize: 10,
      virtualOverscan: 0,
      virtualMinCount: 12,
      list
    })

    // Start scrolled deep to row ~100 (offset 5,000px)
    vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-5000, 25000))
    virtualWindow.update(true)
    expect(virtualWindow.start.value).toBe(100)
    expect(virtualWindow.end.value % 10).toBe(9)
    expect(updateLastVisible).toHaveBeenCalledWith(0, 600)

    // Scroll up into unmeasured rows -> captures pending scroll anchor
    vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-4000, 25000))
    virtualWindow.update(true)
    expect(virtualWindow.start.value).toBe(80)
    expect(capture).toHaveBeenCalledWith(0, 600)
    expect(setPending).toHaveBeenCalledWith({ occludedTop: 0, rowIndex: 100, top: 80 })

    // Deactivating resets window to initial unmeasured range
    virtualWindow.update(false)
    expect(virtualWindow.start.value).toBe(0)
    expect(virtualWindow.end.value).toBe(TableVirtualWindow.INITIAL_COUNT - 1)
  })

  it('should widen the rendered window to whole rowspan groups', () => {
    const list = Array.from({ length: 500 }, (_, index) => ({
      id: index,
      status: index % 4 === 0 ? { label: 'Group', rowspan: 4 } : '*none'
    }))
    const { itemsContainer, virtualWindow } = setupWindow({
      columns: ['id', 'status'],
      defaultHeight: 50,
      virtualChunkSize: 10,
      virtualOverscan: 0,
      virtualMinCount: 12,
      list
    })

    // Offset 5,500px -> raw row 110 sits in the middle of the group 108..111
    vi.spyOn(itemsContainer, 'getBoundingClientRect').mockReturnValue(createRect(-5500, 25000))
    virtualWindow.update(true)

    expect(virtualWindow.start.value).toBe(108)
    expect(virtualWindow.end.value % 4).toBe(3)
    expect(virtualWindow.getBounds(500, true)).toEqual({
      start: 108,
      end: virtualWindow.end.value
    })

    virtualWindow.start.value = 6
    virtualWindow.end.value = 25
    expect(virtualWindow.getBounds(500, true)).toEqual({ start: 4, end: 27 })
  })
})

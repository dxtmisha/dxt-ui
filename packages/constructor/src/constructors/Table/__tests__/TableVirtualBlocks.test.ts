// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, effectScope, reactive, ref } from 'vue'

import { PaginationInclude } from '../../../classes/PaginationInclude'
import { TableColumns } from '../TableColumns'
import { TableVirtualBlocks } from '../TableVirtualBlocks'
import { TableVirtualGroups } from '../TableVirtualGroups'
import { TableVirtualHeights } from '../TableVirtualHeights'
import type { TableVirtualSticky } from '../TableVirtualSticky'
import type { TableVirtualViewport } from '../TableVirtualViewport'
import { TableVirtualWindow } from '../TableVirtualWindow'
import type { TableVirtualRowBlock, TableVirtualSpacerBlock } from '../basicTypes'
import type { TableProps } from '../props'

describe('TableVirtualBlocks', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }

    vi.restoreAllMocks()
  })

  function setupBlocks(options: {
    props?: TableProps
    stickyIndices?: number[]
    isTracking?: boolean
    start?: number
    end?: number
  } = {}) {
    const scope = effectScope()
    const props = reactive<TableProps>(options.props ?? { defaultHeight: 40 })
    const itemsContainer = document.createElement('tbody')
    document.body.appendChild(itemsContainer)
    const itemsRef = ref<HTMLElement | undefined>(itemsContainer)
    const viewportGetter = vi.fn<() => TableVirtualViewport | undefined>(() => ({
      isTracking: () => options.isTracking ?? false
    } as unknown as TableVirtualViewport))
    const stickyLookup = computed(() => options.stickyIndices ?? [])
    const mockSticky = {
      indices: stickyLookup
    } as unknown as TableVirtualSticky

    let heights!: TableVirtualHeights
    let virtualWindow!: TableVirtualWindow
    let virtualBlocks!: TableVirtualBlocks
    let virtualGroups!: TableVirtualGroups

    scope.run(() => {
      const columns = new TableColumns(props)
      const pagination = new PaginationInclude(props)

      virtualGroups = new TableVirtualGroups(
        () => columns,
        () => pagination
      )
      heights = new TableVirtualHeights(props, itemsRef)
      virtualWindow = new TableVirtualWindow(
        props,
        () => undefined,
        () => virtualGroups,
        () => heights,
        () => undefined,
        viewportGetter,
        itemsRef
      )

      if (options.start !== undefined) {
        virtualWindow.start.value = options.start
      }

      if (options.end !== undefined) {
        virtualWindow.end.value = options.end
      }

      virtualBlocks = new TableVirtualBlocks(
        () => virtualGroups,
        () => heights,
        () => mockSticky,
        viewportGetter,
        () => virtualWindow
      )
    })

    cleanups.push(() => {
      scope.stop()
      itemsContainer.remove()
    })

    return { heights, itemsContainer, virtualWindow, virtualBlocks, viewportGetter }
  }

  it('should return undefined for empty list or empty columns', () => {
    const { virtualBlocks } = setupBlocks()

    expect(virtualBlocks.build([], ['id'])).toBeUndefined()
    expect(virtualBlocks.build([{ id: 1 }], [])).toBeUndefined()
  })

  it('should short-circuit before calling virtualViewport when heights are unmeasured (SSR safety)', () => {
    const rows = Array.from({ length: 100 }, (_, index) => ({ id: index }))
    const { virtualBlocks, viewportGetter } = setupBlocks({ props: { defaultHeight: 50 } })

    const blocks = virtualBlocks.build(rows, ['id'])!
    expect(viewportGetter).not.toHaveBeenCalled()
    expect(blocks.filter(block => block.type === 'row')).toHaveLength(TableVirtualWindow.INITIAL_COUNT)
    expect(blocks[blocks.length - 1]).toEqual({
      type: 'spacer',
      key: 'spacer-bottom',
      position: 'bottom',
      height: (100 - TableVirtualWindow.INITIAL_COUNT) * 50
    })
  })

  it('should place sticky rows before, inside, and after the active window with exact spacers and no duplicates', () => {
    const rows = Array.from({ length: 100 }, (_, index) => ({ id: index }))
    const { heights, itemsContainer, virtualBlocks } = setupBlocks({
      props: { defaultHeight: 40, virtualMinCount: 5 },
      stickyIndices: [0, 5, 42, 90, 99],
      isTracking: true,
      start: 40,
      end: 44
    })

    // Measure a DOM row so heights.isMeasured() === true
    heights.ensure(rows)
    const sampleRow = document.createElement('tr')
    sampleRow.dataset.virtualIndex = '40'
    Object.defineProperty(sampleRow, 'offsetHeight', { configurable: true, get: () => 40 })
    itemsContainer.appendChild(sampleRow)
    heights.updateMeasured()

    const blocks = virtualBlocks.build(rows, ['id'])!
    const rowBlocks = blocks.filter((block): block is TableVirtualRowBlock => block.type === 'row')
    const spacerBlocks = blocks.filter((block): block is TableVirtualSpacerBlock => block.type === 'spacer')

    expect(rowBlocks.map(block => block.index)).toEqual([0, 5, 40, 41, 42, 43, 44, 90, 99])
    expect(spacerBlocks).toEqual([
      { type: 'spacer', key: 'spacer-1', position: 'middle', height: 4 * 40 },
      { type: 'spacer', key: 'spacer-top', position: 'middle', height: 34 * 40 },
      { type: 'spacer', key: 'spacer-45', position: 'middle', height: 45 * 40 },
      { type: 'spacer', key: 'spacer-91', position: 'middle', height: 8 * 40 }
    ])
  })

  it('should omit zero-height spacers when sticky row sits adjacent to window edge', () => {
    const rows = Array.from({ length: 100 }, (_, index) => ({ id: index }))
    const { virtualBlocks } = setupBlocks({
      props: { defaultHeight: 40, virtualInitialCount: 5 },
      stickyIndices: [0, 1],
      start: 2,
      end: 6
    })

    const blocks = virtualBlocks.build(rows, ['id'])!
    const spacerBlocks = blocks.filter((block): block is TableVirtualSpacerBlock => block.type === 'spacer')

    expect(spacerBlocks).toHaveLength(1)
    expect(spacerBlocks[0]?.position).toBe('bottom')
  })

  it('should keep rowspan groups of the window and of sticky rows whole, with spacers only between groups', () => {
    const rows = Array.from({ length: 100 }, (_, index) => ({
      id: index,
      status: index % 4 === 0 ? { label: `Group ${index}`, rowspan: 4 } : '*none'
    }))
    const { virtualBlocks } = setupBlocks({
      props: { columns: ['id', 'status'], defaultHeight: 40, list: rows, virtualInitialCount: 5 },
      stickyIndices: [0, 1, 93],
      start: 42,
      end: 46
    })

    const blocks = virtualBlocks.build(rows, ['id', 'status'])!
    const rowBlocks = blocks.filter((block): block is TableVirtualRowBlock => block.type === 'row')
    const spacerBlocks = blocks.filter((block): block is TableVirtualSpacerBlock => block.type === 'spacer')

    expect(rowBlocks.map(block => block.index)).toEqual([
      0,
      1,
      2,
      3,
      40,
      41,
      42,
      43,
      44,
      45,
      46,
      47,
      92,
      93,
      94,
      95
    ])
    expect(spacerBlocks.map(block => block.height)).toEqual([36 * 40, 44 * 40, 4 * 40])
  })
})

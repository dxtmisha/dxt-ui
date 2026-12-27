// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, effectScope, reactive, ref } from 'vue'

import { TableVirtualScrollAnchor } from '../TableVirtualScrollAnchor'
import type { TableVirtualSticky } from '../TableVirtualSticky'
import type { TableVirtualViewport } from '../TableVirtualViewport'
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

describe('TableVirtualScrollAnchor', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }

    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  function setupAnchor(options: {
    props?: TableProps
    stickyIndices?: number[]
    scroller?: HTMLElement | Window
    visibleBounds?: { visibleTop: number, visibleBottom: number }
  } = {}) {
    const scope = effectScope()
    const props = reactive<TableProps>(options.props ?? {})
    const tableElement = document.createElement('table')
    const headerElement = document.createElement('thead')
    const itemsContainer = document.createElement('tbody')
    tableElement.append(headerElement, itemsContainer)
    document.body.appendChild(tableElement)

    const itemsRef = ref<HTMLElement | undefined>(itemsContainer)
    const stickyLookup = computed(() => new Set(options.stickyIndices ?? []))
    const mockSticky = {
      indexSet: stickyLookup
    } as unknown as TableVirtualSticky
    const mockViewport = {
      getVisibleBounds: () => options.visibleBounds ?? { visibleTop: 0, visibleBottom: 600 },
      getActiveScroller: () => options.scroller ?? window
    } as unknown as TableVirtualViewport

    let scrollAnchor!: TableVirtualScrollAnchor
    scope.run(() => {
      scrollAnchor = new TableVirtualScrollAnchor(
        props,
        () => mockSticky,
        () => mockViewport,
        itemsRef
      )
    })

    cleanups.push(() => {
      scope.stop()
      tableElement.remove()
    })

    return { props, headerElement, itemsContainer, scrollAnchor }
  }

  it('should capture the first visible non-sticky row below sticky header and sticky rows', () => {
    const { headerElement, itemsContainer, scrollAnchor } = setupAnchor({
      props: { headerTop: true },
      stickyIndices: [10]
    })

    vi.spyOn(headerElement, 'getBoundingClientRect').mockReturnValue(createRect(0, 60))

    const stickyRow = document.createElement('tr')
    stickyRow.dataset.virtualIndex = '10'
    vi.spyOn(stickyRow, 'getBoundingClientRect').mockReturnValue(createRect(60, 40))

    const coveredRow = document.createElement('tr')
    coveredRow.dataset.virtualIndex = '20'
    vi.spyOn(coveredRow, 'getBoundingClientRect').mockReturnValue(createRect(50, 40))

    const visibleRow = document.createElement('tr')
    visibleRow.dataset.virtualIndex = '21'
    vi.spyOn(visibleRow, 'getBoundingClientRect').mockReturnValue(createRect(120, 50))

    itemsContainer.append(stickyRow, coveredRow, visibleRow)

    expect(scrollAnchor.capture()).toEqual({
      occludedTop: 100,
      rowIndex: 21,
      top: 120
    })
  })

  it('should restore drift >= 1px on window and custom scroll container, and ignore drift < 1px', () => {
    const scrollBySpy = vi.spyOn(window, 'scrollBy').mockImplementation(() => {})
    const { itemsContainer, scrollAnchor } = setupAnchor()

    const row = document.createElement('tr')
    row.dataset.virtualIndex = '50'
    let rowTop = 100
    vi.spyOn(row, 'getBoundingClientRect').mockImplementation(() => createRect(rowTop, 48))
    itemsContainer.appendChild(row)

    scrollAnchor.setPending({ occludedTop: 0, rowIndex: 50, top: 100 })
    expect(scrollAnchor.hasPending()).toBe(true)

    rowTop = 240
    expect(scrollAnchor.restorePending()).toBe(true)
    expect(scrollAnchor.hasPending()).toBe(false)
    expect(scrollBySpy).toHaveBeenCalledWith({ top: 140, behavior: 'instant' })

    // Sub-pixel drift is ignored
    scrollBySpy.mockClear()
    rowTop = 100.5
    scrollAnchor.restore({ occludedTop: 0, rowIndex: 50, top: 100 })
    expect(scrollBySpy).not.toHaveBeenCalled()

    // Custom scroller element adjustment
    const customScroller = document.createElement('div')
    // jsdom does not implement Element.scrollBy
    const customScrollBySpy = vi.fn()
    customScroller.scrollBy = customScrollBySpy
    const customSetup = setupAnchor({ scroller: customScroller })
    const customRow = document.createElement('tr')
    customRow.dataset.virtualIndex = '5'
    vi.spyOn(customRow, 'getBoundingClientRect').mockReturnValue(createRect(175, 48))
    customSetup.itemsContainer.appendChild(customRow)

    customSetup.scrollAnchor.restore({ occludedTop: 0, rowIndex: 5, top: 100 })
    expect(customScrollBySpy).toHaveBeenCalledWith({ top: 75, behavior: 'instant' })
  })

  it('should manage getPendingOrLast, updateLastVisible, resetPending, and reset', () => {
    const { itemsContainer, scrollAnchor } = setupAnchor()

    const row = document.createElement('tr')
    row.dataset.virtualIndex = '7'
    vi.spyOn(row, 'getBoundingClientRect').mockReturnValue(createRect(80, 48))
    itemsContainer.appendChild(row)

    scrollAnchor.updateLastVisible(0, 600)
    expect(scrollAnchor.getPendingOrLast()).toEqual({
      occludedTop: 0,
      rowIndex: 7,
      top: 80
    })

    const explicitPending = { occludedTop: 0, rowIndex: 9, top: 120 }
    scrollAnchor.setPending(explicitPending)
    expect(scrollAnchor.getPendingOrLast()).toEqual(explicitPending)

    // updateLastVisible must not overwrite while pendingAnchor is active
    scrollAnchor.updateLastVisible(0, 600)
    expect(scrollAnchor.getPendingOrLast()).toEqual(explicitPending)

    scrollAnchor.resetPending()
    expect(scrollAnchor.hasPending()).toBe(false)
    expect(scrollAnchor.getPendingOrLast()).toEqual({
      occludedTop: 0,
      rowIndex: 7,
      top: 80
    })

    scrollAnchor.reset()
    expect(scrollAnchor.hasPending()).toBe(false)
  })
})

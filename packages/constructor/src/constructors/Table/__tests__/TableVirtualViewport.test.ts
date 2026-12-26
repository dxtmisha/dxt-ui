// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, ref } from 'vue'

import { TableVirtualViewport } from '../TableVirtualViewport'
import type { TableVirtual } from '../TableVirtual'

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

describe('TableVirtualViewport', () => {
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

  function setupViewport(options: {
    scrollableWrapper?: boolean
    wrapperWidth?: number
  } = {}) {
    const scope = effectScope()
    const wrapper = document.createElement('div')
    let wrapperWidth = options.wrapperWidth ?? 800

    Object.defineProperty(wrapper, 'clientWidth', { configurable: true, get: () => wrapperWidth })

    if (options.scrollableWrapper) {
      wrapper.style.overflowY = 'auto'
      Object.defineProperty(wrapper, 'scrollHeight', { configurable: true, get: () => 2000 })
      Object.defineProperty(wrapper, 'clientHeight', { configurable: true, get: () => 400 })
      vi.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue(createRect(100, 400))
    }

    const tableElement = document.createElement('table')
    wrapper.appendChild(tableElement)
    document.body.appendChild(wrapper)

    const onFlush = vi.fn()
    const mockVirtual = {
      getFallbackViewportHeight: () => 960,
      onFlush
    } as unknown as TableVirtual

    const elementRef = ref<HTMLElement | undefined>(tableElement)
    let viewport!: TableVirtualViewport
    scope.run(() => {
      viewport = new TableVirtualViewport(elementRef, () => mockVirtual)
    })

    cleanups.push(() => {
      viewport.onUnmounted()
      scope.stop()
      wrapper.remove()
    })

    return {
      wrapper,
      tableElement,
      viewport,
      onFlush,
      setWrapperWidth: (width: number) => {
        wrapperWidth = width
      }
    }
  }

  it('should discover scrollable ancestors, clip visible bounds, and pick active scroller', () => {
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 })
    const { wrapper, viewport } = setupViewport({ scrollableWrapper: true })

    expect(viewport.getScrollContainers()).toEqual([wrapper, window])

    viewport.startTracking()
    expect(viewport.isTracking()).toBe(true)
    expect(viewport.getActiveScroller()).toBe(wrapper)
    expect(viewport.getVisibleBounds()).toEqual({
      visibleTop: 100,
      visibleBottom: 500
    })

    // Collapsed container falls back to virtual.getFallbackViewportHeight()
    vi.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue(createRect(900, 100))
    expect(viewport.getVisibleBounds()).toEqual({
      visibleTop: 900,
      visibleBottom: 1700
    })
  })

  it('should detect container width changes > 1px and reset cached width cleanly', () => {
    const { viewport, setWrapperWidth } = setupViewport({ wrapperWidth: 900 })

    expect(viewport.getContainerWidth()).toBe(900)
    expect(viewport.hasContainerWidthChanged()).toBe(false)

    setWrapperWidth(901)
    expect(viewport.hasContainerWidthChanged()).toBe(false)

    setWrapperWidth(640)
    expect(viewport.hasContainerWidthChanged()).toBe(true)
    expect(viewport.hasContainerWidthChanged()).toBe(false)

    viewport.resetContainerWidth()
    setWrapperWidth(480)
    expect(viewport.hasContainerWidthChanged()).toBe(false)
  })

  it('should coalesce schedule and scheduleMeasure into a single animation frame calling onFlush', () => {
    const { viewport, onFlush } = setupViewport()

    viewport.schedule()
    viewport.scheduleMeasure()
    expect(onFlush).not.toHaveBeenCalled()

    vi.advanceTimersByTime(32)
    expect(onFlush).toHaveBeenCalledTimes(1)
    expect(onFlush).toHaveBeenCalledWith(true, true)

    onFlush.mockClear()
    viewport.startTracking()
    window.dispatchEvent(new Event('scroll'))
    vi.advanceTimersByTime(32)
    expect(onFlush).toHaveBeenCalledWith(false, true)

    onFlush.mockClear()
    const removeWindowSpy = vi.spyOn(window, 'removeEventListener')
    viewport.stopTracking()
    expect(viewport.isTracking()).toBe(false)
    expect(removeWindowSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })

    window.dispatchEvent(new Event('scroll'))
    vi.advanceTimersByTime(32)
    expect(onFlush).not.toHaveBeenCalled()
  })
})

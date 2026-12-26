// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'

import { MotionScrollObserver } from '../MotionScrollObserver'
import { MotionScrollState } from '../MotionScrollState'
import type { MotionScrollProps } from '../props'

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void

describe('MotionScrollObserver', () => {
  const originalIntersectionObserver = window.IntersectionObserver

  afterEach(() => {
    vi.unstubAllGlobals()
    if (originalIntersectionObserver) {
      window.IntersectionObserver = originalIntersectionObserver
    } else {
      delete (window as { IntersectionObserver?: unknown }).IntersectionObserver
    }
  })

  it('should fall back to passive scroll listener when IntersectionObserver is unavailable', async () => {
    delete (window as { IntersectionObserver?: unknown }).IntersectionObserver

    const frameQueue: FrameRequestCallback[] = []
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      frameQueue.push(callback)
      return frameQueue.length
    })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())

    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<MotionScrollProps>({
      page: 0,
      minPage: -2,
      maxPage: 2
    })
    const container = document.createElement('div')
    const sentinelTop = document.createElement('div')
    const sentinelBottom = document.createElement('div')
    document.body.appendChild(container)

    try {
      Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 600 })
      Object.defineProperty(container, 'clientHeight', { configurable: true, value: 200 })

      const state = scope.run(() => new MotionScrollState(props, emits))!
      const observer = scope.run(() => new MotionScrollObserver(
        props,
        ref(container),
        ref(sentinelTop),
        ref(sentinelBottom),
        () => state
      ))!

      observer.onMounted()

      // Trigger previous shift near top edge (scrollTop <= 128)
      container.scrollTop = 100
      container.dispatchEvent(new Event('scroll'))
      expect(state.getPage()).toBe(-1)
      expect(emits).toHaveBeenCalledWith('reachTop', {
        page: -1,
        previousPage: 0,
        direction: 'previous'
      })

      // Flush compensation frame so re-entrancy guard clears
      await nextTick()
      frameQueue.shift()?.(0)

      // Trigger next shift near bottom edge (remaining = 600 - 300 - 200 = 100 <= 128)
      container.scrollTop = 300
      container.dispatchEvent(new Event('scroll'))
      expect(state.getPage()).toBe(0)
      expect(emits).toHaveBeenCalledWith('reachBottom', {
        page: 0,
        previousPage: -1,
        direction: 'next'
      })

      observer.onUnmounted()
      state.stopAll()
      scope.stop()
    } finally {
      container.remove()
    }
  })

  it('should disconnect and block shifts when disabled toggles, and reconnect with new threshold', async () => {
    let observerCallback: ObserverCallback | undefined
    const observedMargins: string[] = []
    const disconnectSpy = vi.fn<() => void>()

    vi.stubGlobal('IntersectionObserver', class MockIntersectionObserver {
      constructor(callback: ObserverCallback, options?: IntersectionObserverInit) {
        observerCallback = callback
        observedMargins.push(options?.rootMargin ?? '')
      }

      observe(): void {}
      unobserve(): void {}
      disconnect(): void {
        disconnectSpy()
      }
    })

    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<MotionScrollProps>({
      page: 0,
      minPage: -2,
      maxPage: 2,
      threshold: '64px 0px',
      disabled: false
    })
    const container = document.createElement('div')
    const sentinelTop = document.createElement('div')
    const sentinelBottom = document.createElement('div')

    const state = scope.run(() => new MotionScrollState(props, emits))!
    const observer = scope.run(() => new MotionScrollObserver(
      props,
      ref(container),
      ref(sentinelTop),
      ref(sentinelBottom),
      () => state
    ))!

    observer.onMounted()
    expect(observedMargins).toEqual(['64px 0px'])

    // Toggle disabled -> disconnects observer and blocks callbacks
    props.disabled = true
    await nextTick()
    expect(disconnectSpy).toHaveBeenCalled()

    observerCallback?.([{ isIntersecting: true, target: sentinelBottom } as unknown as IntersectionObserverEntry])
    expect(state.getPage()).toBe(0)

    // Re-enable with updated threshold
    props.disabled = false
    props.threshold = '200px 0px'
    await nextTick()
    expect(observedMargins).toContain('200px 0px')

    // Process initial observer snapshot before triggering real intersection
    observerCallback?.([
      { isIntersecting: true, target: sentinelTop } as unknown as IntersectionObserverEntry,
      { isIntersecting: false, target: sentinelBottom } as unknown as IntersectionObserverEntry
    ])
    expect(state.getPage()).toBe(0)

    observerCallback?.([{ isIntersecting: true, target: sentinelBottom } as unknown as IntersectionObserverEntry])
    expect(state.getPage()).toBe(1)

    observer.onUnmounted()
    state.stopAll()
    scope.stop()
  })

  it('should skip scrollTop compensation when preserveScroll is false', async () => {
    let observerCallback: ObserverCallback | undefined
    const frameQueue: FrameRequestCallback[] = []

    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      frameQueue.push(callback)
      return frameQueue.length
    })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())
    vi.stubGlobal('IntersectionObserver', class MockIntersectionObserver {
      constructor(callback: ObserverCallback) {
        observerCallback = callback
      }

      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    })

    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<MotionScrollProps>({
      page: 0,
      minPage: -2,
      maxPage: 2,
      preserveScroll: false
    })
    const container = document.createElement('div')
    const sentinelTop = document.createElement('div')
    const sentinelBottom = document.createElement('div')

    Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 400 })
    container.scrollTop = 20

    const state = scope.run(() => new MotionScrollState(props, emits))!
    const observer = scope.run(() => new MotionScrollObserver(
      props,
      ref(container),
      ref(sentinelTop),
      ref(sentinelBottom),
      () => state
    ))!

    observer.onMounted()
    // Initial snapshot at mount scrollTop = 20 should not shift
    observerCallback?.([
      { isIntersecting: true, target: sentinelTop } as unknown as IntersectionObserverEntry,
      { isIntersecting: false, target: sentinelBottom } as unknown as IntersectionObserverEntry
    ])
    await nextTick()
    expect(state.getPage()).toBe(0)

    observerCallback?.([{ isIntersecting: true, target: sentinelTop } as unknown as IntersectionObserverEntry])
    await nextTick()

    expect(state.getPage()).toBe(-1)
    expect(frameQueue).toHaveLength(0)

    Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 650 })
    expect(container.scrollTop).toBe(20)

    observer.onUnmounted()
    state.stopAll()
    scope.stop()
  })

  it('should scroll to valid page markers, top, and bottom while ignoring non-finite pages', () => {
    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<MotionScrollProps>({
      page: 0
    })
    const container = document.createElement('div')
    const marker = document.createElement('div')
    marker.setAttribute('data-motion-scroll-page', '3')
    Object.defineProperty(marker, 'offsetTop', { configurable: true, value: 240 })
    Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 900 })
    container.appendChild(marker)

    const state = scope.run(() => new MotionScrollState(props, emits))!
    const observer = scope.run(() => new MotionScrollObserver(
      props,
      ref(container),
      ref(undefined),
      ref(undefined),
      () => state
    ))!

    container.scrollTop = 50
    observer.scrollToPage(Number.NaN)
    expect(container.scrollTop).toBe(50)

    observer.scrollToPage(Number.POSITIVE_INFINITY)
    expect(container.scrollTop).toBe(50)

    observer.scrollToPage(3.9)
    expect(container.scrollTop).toBe(240)

    // Nested positioned ancestor (offsetParent !== container) uses getBoundingClientRect delta
    const positionedParent = document.createElement('div')
    const nestedMarker = document.createElement('div')
    nestedMarker.setAttribute('data-motion-scroll-page', '4')
    Object.defineProperty(nestedMarker, 'offsetParent', { configurable: true, value: positionedParent })
    Object.defineProperty(container, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ top: 100, bottom: 300, left: 0, right: 300, width: 300, height: 200, x: 0, y: 100, toJSON: () => ({}) })
    })
    Object.defineProperty(nestedMarker, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ top: 450, bottom: 550, left: 0, right: 300, width: 300, height: 100, x: 0, y: 450, toJSON: () => ({}) })
    })
    positionedParent.appendChild(nestedMarker)
    container.appendChild(positionedParent)
    container.scrollTop = 50
    observer.scrollToPage(4)
    expect(container.scrollTop).toBe(400)

    observer.scrollToBottom()
    expect(container.scrollTop).toBe(900)

    observer.scrollToTop()
    expect(container.scrollTop).toBe(0)

    observer.onUnmounted()
    state.stopAll()
    scope.stop()
  })

  it('should suppress initial mount intersections when scroll has not moved and allow scrolled first callback', () => {
    let observerCallback: ObserverCallback | undefined

    vi.stubGlobal('IntersectionObserver', class MockIntersectionObserver {
      constructor(callback: ObserverCallback) {
        observerCallback = callback
      }

      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    })

    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<MotionScrollProps>({
      page: 0,
      minPage: -2,
      maxPage: 2
    })
    const container = document.createElement('div')
    const sentinelTop = document.createElement('div')
    const sentinelBottom = document.createElement('div')
    container.scrollTop = 0

    const state = scope.run(() => new MotionScrollState(props, emits))!
    const observer = scope.run(() => new MotionScrollObserver(
      props,
      ref(container),
      ref(sentinelTop),
      ref(sentinelBottom),
      () => state
    ))!

    observer.onMounted()

    // Both sentinels intersecting on mount without scrolling emit nothing
    observerCallback?.([
      { isIntersecting: true, target: sentinelTop } as unknown as IntersectionObserverEntry,
      { isIntersecting: true, target: sentinelBottom } as unknown as IntersectionObserverEntry
    ])
    expect(state.getPage()).toBe(0)
    expect(emits).not.toHaveBeenCalled()

    // Subsequent top and bottom intersections shift normally
    observerCallback?.([{ isIntersecting: true, target: sentinelTop } as unknown as IntersectionObserverEntry])
    expect(state.getPage()).toBe(-1)

    observer.onUnmounted()

    // If user scrolls down before the first callback fires, shift immediately
    container.scrollTop = 0
    state.setPage(0, false)
    emits.mockClear()

    observer.onMounted()
    container.scrollTop = 300
    observerCallback?.([
      { isIntersecting: false, target: sentinelTop } as unknown as IntersectionObserverEntry,
      { isIntersecting: true, target: sentinelBottom } as unknown as IntersectionObserverEntry
    ])
    expect(state.getPage()).toBe(1)
    expect(emits).toHaveBeenCalledWith('reachBottom', {
      page: 1,
      previousPage: 0,
      direction: 'next'
    })

    observer.onUnmounted()
    state.stopAll()
    scope.stop()
  })

  it('should compensate scrollTop via visible anchor in both directions when sliding window mutates DOM', async () => {
    let observerCallback: ObserverCallback | undefined
    const frameQueue: FrameRequestCallback[] = []

    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      frameQueue.push(callback)
      return frameQueue.length
    })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())
    vi.stubGlobal('IntersectionObserver', class MockIntersectionObserver {
      constructor(callback: ObserverCallback) {
        observerCallback = callback
      }

      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    })

    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<MotionScrollProps>({
      page: 2,
      minPage: 0,
      maxPage: 5,
      preserveScroll: true
    })
    const container = document.createElement('div')
    const sentinelTop = document.createElement('div')
    const sentinelBottom = document.createElement('div')
    const anchorElement = document.createElement('div')
    anchorElement.setAttribute('data-motion-scroll-page', '2')
    container.appendChild(anchorElement)

    let anchorTop = 150
    Object.defineProperty(container, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ top: 100, bottom: 500, left: 0, right: 400, width: 400, height: 400, x: 0, y: 100, toJSON: () => ({}) })
    })
    Object.defineProperty(anchorElement, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ top: anchorTop, bottom: anchorTop + 200, left: 0, right: 400, width: 400, height: 200, x: 0, y: anchorTop, toJSON: () => ({}) })
    })

    container.scrollTop = 1000
    const state = scope.run(() => new MotionScrollState(props, emits))!
    const observer = scope.run(() => new MotionScrollObserver(
      props,
      ref(container),
      ref(sentinelTop),
      ref(sentinelBottom),
      () => state
    ))!

    observer.onMounted()
    // Initial snapshot does not shift
    observerCallback?.([
      { isIntersecting: false, target: sentinelTop } as unknown as IntersectionObserverEntry,
      { isIntersecting: false, target: sentinelBottom } as unknown as IntersectionObserverEntry
    ])

    // Shift NEXT while trimming 700px from top (anchor shifts up 150 -> -550)
    observerCallback?.([{ isIntersecting: true, target: sentinelBottom } as unknown as IntersectionObserverEntry])
    await nextTick()
    expect(state.getPage()).toBe(3)
    anchorTop = -550
    frameQueue.shift()?.(0)
    expect(container.scrollTop).toBe(300)

    // Shift PREVIOUS while prepending 400px at top and trimming bottom (net scrollHeight drops, anchor shifts down)
    Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 900 })
    anchorTop = 150
    observerCallback?.([{ isIntersecting: true, target: sentinelTop } as unknown as IntersectionObserverEntry])
    await nextTick()
    expect(state.getPage()).toBe(2)
    Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 600 })
    anchorTop = 550
    frameQueue.shift()?.(0)
    expect(container.scrollTop).toBe(700)

    observer.onUnmounted()
    state.stopAll()
    scope.stop()
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import type { CarouselSelected } from '../CarouselSelected'
import { CarouselTrack } from '../CarouselTrack'
import type { CarouselProps } from '../props'
import type { CarouselEmits } from '../types'

describe('CarouselTrack', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).reverse().forEach(scope => scope.stop())
    document.body.innerHTML = ''
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  const createTrack = (customProps: Partial<CarouselProps> = {}) => {
    const scope = effectScope()
    scopes.push(scope)
    const props = reactive<CarouselProps>({ ...customProps })
    const trackElement = ref<HTMLDivElement>()
    const emits = vi.fn()
    const onMetricsChange = vi.fn()
    const syncFromScroll = vi.fn()
    const clamp = vi.fn()
    const selectedIndex = ref(1)

    let track!: CarouselTrack
    scope.run(() => {
      track = new CarouselTrack(
        props,
        trackElement,
        () => ({
          get: () => selectedIndex.value,
          syncFromScroll,
          clamp
        } as unknown as CarouselSelected),
        () => Math.max(1, track.getTotal()),
        onMetricsChange,
        emits as unknown as ConstrEmit<CarouselEmits>
      )
    })

    return { track, props, trackElement, emits, onMetricsChange, syncFromScroll, clamp, selectedIndex }
  }

  it('measures DOM slide children, calls clamp on mount, and computes overflow/edges', () => {
    const { track, trackElement, onMetricsChange, clamp, emits } = createTrack()
    const element = document.createElement('div')
    element.appendChild(document.createElement('div'))
    element.appendChild(document.createElement('div'))
    element.appendChild(document.createElement('div'))
    Object.defineProperty(element, 'scrollWidth', { value: 900, configurable: true })
    Object.defineProperty(element, 'clientWidth', { value: 300, configurable: true })
    element.scrollLeft = 0
    document.body.appendChild(element)
    trackElement.value = element

    track.onMounted()

    expect(track.getTotal()).toBe(3)
    expect(onMetricsChange).toHaveBeenCalled()
    expect(clamp).toHaveBeenCalledTimes(1)
    expect(track.isOverflow.value).toBe(true)
    expect(track.isStart.value).toBe(true)
    expect(track.isEnd.value).toBe(false)
    expect(track.progress.value).toBe(0)

    element.scrollLeft = 600
    element.dispatchEvent(new Event('scroll'))
    expect(track.isStart.value).toBe(false)
    expect(track.isEnd.value).toBe(true)
    expect(track.progress.value).toBe(1)
    expect(emits).toHaveBeenCalledWith('reachEnd')

    element.scrollLeft = 0
    element.dispatchEvent(new Event('scroll'))
    expect(emits).toHaveBeenCalledWith('reachStart')

    track.onUnmounted()
  })

  it('prefers props.list.length over DOM count for SSR determinism', () => {
    const { track } = createTrack({ list: [{ value: 1 }, { value: 2 }, { value: 3 }, { value: 4 }] })
    expect(track.getTotal()).toBe(4)
  })

  it('scrolls to slide smoothly or instantly and syncs active slide on scrollend', () => {
    vi.useFakeTimers()
    const { track, trackElement, syncFromScroll } = createTrack({ smooth: false })
    const element = document.createElement('div')
    const scrollTo = vi.fn()
    element.scrollTo = scrollTo

    for (let index = 0; index < 3; index++) {
      const slide = document.createElement('div')
      slide.getBoundingClientRect = () => ({
        left: index * 300,
        right: (index + 1) * 300,
        top: 0,
        bottom: 200,
        width: 300,
        height: 200,
        x: index * 300,
        y: 0,
        toJSON: () => ({})
      })
      element.appendChild(slide)
    }

    element.getBoundingClientRect = () => ({
      left: 0,
      right: 300,
      top: 0,
      bottom: 200,
      width: 300,
      height: 200,
      x: 0,
      y: 0,
      toJSON: () => ({})
    })
    Object.defineProperty(element, 'clientWidth', { value: 300, configurable: true })
    Object.defineProperty(element, 'scrollWidth', { value: 900, configurable: true })
    document.body.appendChild(element)
    trackElement.value = element

    track.onMounted()
    track.scrollToSlide(2)
    expect(scrollTo).toHaveBeenCalledWith({ left: 300, behavior: 'auto' })

    // Clear programmatic target and verify scrollend detects nearest slide
    vi.advanceTimersByTime(100)
    element.dispatchEvent(new Event('scrollend'))
    expect(syncFromScroll).toHaveBeenCalledWith(1)

    track.onUnmounted()
  })

  it('computes vertical scroll progress and scrollToSlide top coordinates', () => {
    const { track, trackElement } = createTrack({ vertical: true, smooth: false })
    const element = document.createElement('div')
    const scrollTo = vi.fn()
    element.scrollTo = scrollTo

    const slide1 = document.createElement('div')
    slide1.getBoundingClientRect = () => ({ left: 0, right: 300, top: 0, bottom: 200, width: 300, height: 200, x: 0, y: 0, toJSON: () => ({}) })
    const slide2 = document.createElement('div')
    slide2.getBoundingClientRect = () => ({ left: 0, right: 300, top: 200, bottom: 400, width: 300, height: 200, x: 0, y: 200, toJSON: () => ({}) })
    element.appendChild(slide1)
    element.appendChild(slide2)
    element.getBoundingClientRect = () => ({ left: 0, right: 300, top: 0, bottom: 200, width: 300, height: 200, x: 0, y: 0, toJSON: () => ({}) })
    Object.defineProperty(element, 'clientHeight', { value: 200, configurable: true })
    Object.defineProperty(element, 'scrollHeight', { value: 400, configurable: true })
    document.body.appendChild(element)
    trackElement.value = element

    track.onMounted()
    track.scrollToSlide(2)
    expect(scrollTo).toHaveBeenCalledWith({ top: 200, behavior: 'auto' })
    expect(track.isVertical()).toBe(true)

    track.onUnmounted()
  })

  /** Track with three 300px slides, optionally drawn scaled by an ancestor transform */
  const createMeasured = (size: { width: number }, scale: number = 1) => {
    const element = document.createElement('div')
    const toRect = (left: number) => () => ({
      left: left * scale,
      right: (left + size.width) * scale,
      top: 0,
      bottom: 200 * scale,
      width: size.width * scale,
      height: 200 * scale
    } as DOMRect)

    for (let index = 0; index < 3; index++) {
      const slide = element.appendChild(document.createElement('div'))
      slide.getBoundingClientRect = () => toRect(index * size.width)()
    }

    element.getBoundingClientRect = () => toRect(0)()
    element.scrollTo = vi.fn()
    Object.defineProperty(element, 'clientWidth', { get: () => size.width })
    Object.defineProperty(element, 'offsetWidth', { get: () => size.width })
    document.body.appendChild(element)

    return element
  }

  it('measures slides in layout pixels when an ancestor scales the track', () => {
    const { track, trackElement } = createTrack({ smooth: false })
    const element = createMeasured({ width: 300 }, 0.8)
    trackElement.value = element

    track.scrollToSlide(3)

    expect(element.scrollTo).toHaveBeenCalledWith({ left: 600, behavior: 'auto' })
    track.onUnmounted()
  })

  it('restores the selected slide when a hidden track gets a size', () => {
    const { track, trackElement, selectedIndex } = createTrack({ smooth: false })
    const size = { width: 0 }
    const element = createMeasured(size)
    trackElement.value = element
    selectedIndex.value = 3
    track.onMounted()
    vi.mocked(element.scrollTo).mockClear()

    const resize = () => {
      const subscriber = (track as unknown as { resizeSubscriber: { measure(): boolean, apply(): void } }).resizeSubscriber
      subscriber.measure()
      subscriber.apply()
    }

    size.width = 300
    resize()
    expect(element.scrollTo).toHaveBeenCalledExactlyOnceWith({ left: 600, behavior: 'instant' })

    // A later resize of a visible track leaves the position to CSS scroll snap
    resize()
    expect(element.scrollTo).toHaveBeenCalledTimes(1)
    track.onUnmounted()
  })
})

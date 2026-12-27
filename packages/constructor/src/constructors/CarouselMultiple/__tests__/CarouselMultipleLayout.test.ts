// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import type { CarouselTrack } from '../../Carousel'
import { CarouselMultipleLayout } from '../CarouselMultipleLayout'
import type { CarouselMultipleProps } from '../props'

function createMockTrack(totalRef: { value: number }, element?: HTMLDivElement, slides: HTMLElement[] = []): CarouselTrack {
  return {
    getTotal: () => totalRef.value,
    getElement: () => element,
    getSlides: () => slides
  } as unknown as CarouselTrack
}

describe('CarouselMultipleLayout', () => {
  const naming = new DesignName('test.carouselMultiple')
  let scope: ReturnType<typeof effectScope> | undefined

  afterEach(() => {
    scope?.stop()
    scope = undefined
    vi.restoreAllMocks()
  })

  it('calculates default and explicit columns with safe fallbacks', () => {
    const total = reactive({ value: 10 })
    const props = reactive<CarouselMultipleProps>({})
    const layout = new CarouselMultipleLayout(props, naming, () => createMockTrack(total))

    expect(layout.getColumns()).toBe(3)

    props.columns = 5
    expect(layout.getColumns()).toBe(5)

    props.columns = '4'
    expect(layout.getColumns()).toBe(4)

    props.columns = 0
    expect(layout.getColumns()).toBe(3)

    props.columns = -2
    expect(layout.getColumns()).toBe(3)
  })

  it('computes dynamic columns from itemWidth in px, number, and rem', () => {
    const total = reactive({ value: 10 })
    const props = reactive<CarouselMultipleProps>({ itemWidth: 200 })
    const layout = new CarouselMultipleLayout(props, naming, () => createMockTrack(total))

    layout.viewportSize.value = 900
    layout.measuredGap.value = 20
    expect(layout.getColumns()).toBe(4)

    props.itemWidth = '250px'
    expect(layout.getColumns()).toBe(3)

    props.itemWidth = '20rem'
    // 20 * 16 = 320px; (900 + 20) / (320 + 20) = 2.7 -> 2
    expect(layout.getColumns()).toBe(2)

    props.itemWidth = 2000
    expect(layout.getColumns()).toBe(1)

    props.itemWidth = '-100px'
    expect(layout.getColumns()).toBe(3)
  })

  it('handles itemAuto styles, measuredVisible, and disables peek shrinking', () => {
    const total = reactive({ value: 10 })
    const props = reactive<CarouselMultipleProps>({ itemAuto: true, peek: true })
    const layout = new CarouselMultipleLayout(props, naming, () => createMockTrack(total))

    expect((layout.styles as Record<string, string>)['--test-carouselMultiple-sys-columns']).toBeUndefined()
    expect(layout.isPeekActive()).toBe(false)
    expect(layout.getColumns()).toBe(1)

    layout.measuredVisible.value = 4
    expect(layout.getColumns()).toBe(4)
    expect(layout.getVisibleCount()).toBe(4)
  })

  it('formats gap and peek styles while rejecting negative and zero string peek values', () => {
    const total = reactive({ value: 8 })
    const props = reactive<CarouselMultipleProps>({
      columns: 3,
      gap: 16,
      peek: 32
    })
    const layout = new CarouselMultipleLayout(props, naming, () => createMockTrack(total))

    expect(layout.isPeekActive()).toBe(true)
    expect(layout.styles).toEqual({
      '--test-carouselMultiple-sys-columns': '3',
      '--test-carouselMultiple-sys-gap': '16px',
      '--test-carouselMultiple-sys-peek': '32px'
    })

    props.gap = '-10px'
    props.peek = '0px'
    expect(layout.isPeekActive()).toBe(false)
    expect((layout.styles as Record<string, string>)['--test-carouselMultiple-sys-gap']).toBeUndefined()
    expect((layout.styles as Record<string, string>)['--test-carouselMultiple-sys-peek']).toBeUndefined()

    props.peek = '0'
    expect(layout.isPeekActive()).toBe(false)

    props.peek = '-24px'
    expect(layout.isPeekActive()).toBe(false)

    props.peek = '48px'
    expect(layout.isPeekActive()).toBe(true)
    expect((layout.styles as Record<string, string>)['--test-carouselMultiple-sys-peek']).toBe('48px')

    total.value = 3
    expect(layout.isPeekActive()).toBe(false)
  })

  it('resolves step modes (number auto-cap, page, overlap, invalid fallback)', () => {
    const total = reactive({ value: 10 })
    const props = reactive<CarouselMultipleProps>({ columns: 4, step: 2 })
    const layout = new CarouselMultipleLayout(props, naming, () => createMockTrack(total))

    expect(layout.getStep()).toBe(2)

    props.step = 10
    expect(layout.getStep()).toBe(4)

    props.step = 'page'
    expect(layout.getStep()).toBe(4)

    props.step = 'overlap'
    expect(layout.getStep()).toBe(3)

    props.step = 0
    expect(layout.getStep()).toBe(1)

    props.step = -5
    expect(layout.getStep()).toBe(1)

    props.columns = 1
    props.step = 'overlap'
    expect(layout.getStep()).toBe(1)
  })

  it('computes maxIndex, stops, and pagination mappings accurately', () => {
    const total = reactive({ value: 10 })
    const props = reactive<CarouselMultipleProps>({ columns: 4, step: 'page' })
    const layout = new CarouselMultipleLayout(props, naming, () => createMockTrack(total))

    expect(layout.getMaxIndex()).toBe(7)
    expect(layout.getStops()).toEqual([1, 5, 7])
    expect(layout.getPaginationCount()).toBe(3)
    expect(layout.getPaginationSelected(1)).toBe(1)
    expect(layout.getPaginationSelected(4)).toBe(2)
    expect(layout.getPaginationSelected(7)).toBe(3)
    expect(layout.getSlideByPagination(0)).toBe(1)
    expect(layout.getSlideByPagination(2)).toBe(5)
    expect(layout.getSlideByPagination(99)).toBe(7)

    props.snapAlign = 'center'
    expect(layout.getMaxIndex()).toBe(10)

    total.value = 0
    expect(layout.getMaxIndex()).toBe(1)
    expect(layout.getStops()).toEqual([])
    expect(layout.getSlideByPagination(1)).toBe(1)
  })

  it('measures viewport, gap, and visible slides for itemAuto in DOM', () => {
    const trackElement = document.createElement('div')
    Object.defineProperty(trackElement, 'clientWidth', { value: 600, configurable: true })
    Object.defineProperty(trackElement, 'clientHeight', { value: 400, configurable: true })
    vi.spyOn(trackElement, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      left: 0,
      right: 600,
      bottom: 400,
      width: 600,
      height: 400,
      x: 0,
      y: 0,
      toJSON: () => ({})
    })
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      columnGap: '16px',
      rowGap: '12px'
    } as CSSStyleDeclaration)

    const slide1 = document.createElement('div')
    const slide2 = document.createElement('div')
    const slide3 = document.createElement('div')
    vi.spyOn(slide1, 'getBoundingClientRect').mockReturnValue({ left: 0, right: 250, top: 0, bottom: 200 } as DOMRect)
    vi.spyOn(slide2, 'getBoundingClientRect').mockReturnValue({ left: 266, right: 550, top: 0, bottom: 200 } as DOMRect)
    vi.spyOn(slide3, 'getBoundingClientRect').mockReturnValue({ left: 566, right: 800, top: 0, bottom: 200 } as DOMRect)

    const total = reactive({ value: 3 })
    const props = reactive<CarouselMultipleProps>({ itemAuto: true })
    const layout = new CarouselMultipleLayout(props, naming, () => createMockTrack(total, trackElement, [slide1, slide2, slide3]))

    layout.update()
    expect(layout.viewportSize.value).toBe(600)
    expect(layout.measuredGap.value).toBe(16)
    expect(layout.measuredVisible.value).toBe(3)

    props.vertical = true
    layout.update()
    expect(layout.viewportSize.value).toBe(400)
    expect(layout.measuredGap.value).toBe(12)
  })

  it('triggers onLayoutChange in post-flush when reactive layout props update and cleans up on stopAll', async () => {
    const total = reactive({ value: 8 })
    const props = reactive<CarouselMultipleProps>({ columns: 3 })
    const order: string[] = []
    const onLayoutChange = vi.fn(() => {
      order.push('layout')
    })
    const layout = new CarouselMultipleLayout(props, naming, () => createMockTrack(total), onLayoutChange)

    scope = effectScope()
    scope.run(() => {
      layout.onMounted()
    })

    props.columns = 4
    order.push('sync')
    await nextTick()
    expect(onLayoutChange).toHaveBeenCalledTimes(1)
    expect(order).toEqual(['sync', 'layout'])

    props.vertical = true
    await nextTick()
    expect(onLayoutChange).toHaveBeenCalledTimes(2)

    layout.stopAll()
    props.gap = 24
    await nextTick()
    expect(onLayoutChange).toHaveBeenCalledTimes(2)
  })
})

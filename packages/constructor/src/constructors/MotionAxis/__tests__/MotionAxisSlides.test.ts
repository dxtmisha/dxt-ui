// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive, type Ref } from 'vue'
import { MotionAxisSlides } from '../MotionAxisSlides'
import type { MotionAxisStatus } from '../MotionAxisStatus'
import type { MotionAxisSelectedValue } from '../basicTypes'
import type { MotionAxisSlots } from '../types'

describe('MotionAxisSlides', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  function createMockStatus(initialSelected?: MotionAxisSelectedValue) {
    const get = vi.fn(() => initialSelected)
    const mockStatus = { get } as unknown as MotionAxisStatus
    const statusGetter = vi.fn(() => mockStatus)

    return {
      get,
      mockStatus,
      statusGetter
    }
  }

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should initialize slide keys from slots and resolve indices and wrap-around cleanly', () => {
      const { get, statusGetter } = createMockStatus('slide-2')

      const slides = new MotionAxisSlides(statusGetter, {
        'slide-1': () => null,
        'slide-2': () => null,
        'slide-3': () => null
      })

      // status getter should not be called in constructor
      expect(statusGetter).not.toHaveBeenCalled()
      expect(slides.get().value).toEqual(['slide-1', 'slide-2', 'slide-3'])

      expect(slides.findIndex('slide-1')).toBe(0)
      expect(slides.findIndex('missing')).toBe(-1)
      expect(slides.findIndex()).toBe(1)

      expect(slides.getByIndex(0)).toBe('slide-2')
      expect(slides.getByIndex(1)).toBe('slide-3')
      expect(slides.getByIndex(-1)).toBe('slide-1')

      // Wrap-around forward from last slide
      get.mockReturnValue('slide-3')
      expect(slides.getByIndex(1)).toBe('slide-1')

      // Wrap-around backward from first slide
      get.mockReturnValue('slide-1')
      expect(slides.getByIndex(-1)).toBe('slide-3')

      // Fallback to first slide when active slide is not found
      get.mockReturnValue('unknown')
      expect(slides.getByIndex(1)).toBe('slide-1')
    })

    it('should support manual add, reset, and dynamic slots update', () => {
      const { statusGetter } = createMockStatus(undefined)
      const slots = reactive<MotionAxisSlots>({ 'slide-1': () => null })

      const slides = new MotionAxisSlides(statusGetter, slots)
      expect(slides.item.value).toEqual(['slide-1'])

      slides.add('slide-2')
      expect(slides.item.value).toEqual(['slide-1', 'slide-2'])

      slides.reset()
      expect(slides.item.value).toEqual([])
      expect(slides.getByIndex(1)).toBeUndefined()

      slots['slide-3'] = () => null
      slides.update()
      expect(slides.item.value).toEqual(['slide-1', 'slide-3'])
    })

    it('should preserve exact TypeScript contracts', () => {
      const { statusGetter } = createMockStatus(undefined)
      const slides = new MotionAxisSlides(statusGetter)

      expectTypeOf(slides.item).toEqualTypeOf<Ref<string[]>>()
      expectTypeOf(slides.get).toEqualTypeOf<() => Ref<string[]>>()
      expectTypeOf(slides.getByIndex).toEqualTypeOf<(step: number) => string | undefined>()
      expectTypeOf(slides.add).toEqualTypeOf<(key: string) => void>()
      expectTypeOf(slides.update).toEqualTypeOf<() => void>()
      expectTypeOf(slides.reset).toEqualTypeOf<() => void>()
      expectTypeOf(slides.findIndex).toEqualTypeOf<(selected?: MotionAxisSelectedValue) => number>()
    })
  })

  describe('Slot filtering, explicit undefined, and deduplication', () => {
    it('should ignore non-function slot properties such as undefined slots and internal Vue metadata', () => {
      const { statusGetter } = createMockStatus('slide-1')
      const rawSlots = {
        'slide-1': () => null,
        'slide-empty': undefined,
        '_': 1,
        '$stable': true,
        'slide-2': () => null
      } as unknown as MotionAxisSlots

      const slides = new MotionAxisSlides(statusGetter, rawSlots)

      expect(slides.item.value).toEqual(['slide-1', 'slide-2'])
      expect(slides.getByIndex(1)).toBe('slide-2')
      expect(slides.findIndex('_')).toBe(-1)
      expect(slides.findIndex('slide-empty')).toBe(-1)
    })

    it('should return -1 for explicit findIndex(undefined) without falling back to status().get()', () => {
      const { statusGetter } = createMockStatus('slide-2')
      const slides = new MotionAxisSlides(statusGetter, {
        'slide-1': () => null,
        'slide-2': () => null
      })

      expect(slides.findIndex(undefined)).toBe(-1)
      expect(statusGetter).not.toHaveBeenCalled()

      expect(slides.findIndex()).toBe(1)
      expect(statusGetter).toHaveBeenCalledTimes(1)
    })

    it('should prevent duplicate keys on repeated add() calls', () => {
      const { statusGetter } = createMockStatus(undefined)
      const slides = new MotionAxisSlides(statusGetter, {
        'slide-1': () => null
      })

      slides.add('slide-1')
      slides.add('slide-2')
      slides.add('slide-2')

      expect(slides.item.value).toEqual(['slide-1', 'slide-2'])
    })
  })

  describe('Boundary values, falsy traps, and instance isolation', () => {
    it('should handle undefined or empty slots without invoking status getter on getByIndex()', () => {
      const { statusGetter } = createMockStatus(undefined)
      const slides = new MotionAxisSlides(statusGetter)

      expect(slides.item.value).toEqual([])
      expect(slides.findIndex('slide-1')).toBe(-1)
      expect(slides.getByIndex(1)).toBeUndefined()
      expect(slides.getByIndex(-1)).toBeUndefined()
      expect(statusGetter).not.toHaveBeenCalled()
    })

    it('should handle single-slide list, empty string key, zero string key, and Unicode keys', () => {
      const { get, statusGetter } = createMockStatus('only')
      const singleSlide = new MotionAxisSlides(statusGetter, {
        only: () => null
      })

      expect(singleSlide.getByIndex(1)).toBe('only')
      expect(singleSlide.getByIndex(-1)).toBe('only')

      get.mockReturnValue('')
      const specialSlides = new MotionAxisSlides(statusGetter, {
        '0': () => null,
        '': () => null,
        'tiếng-Việt-🚀': () => null
      })

      expect(specialSlides.findIndex('0')).toBe(0)
      expect(specialSlides.findIndex('')).toBe(1)
      expect(specialSlides.findIndex()).toBe(1)
      expect(specialSlides.getByIndex(1)).toBe('tiếng-Việt-🚀')
      expect(specialSlides.getByIndex(-1)).toBe('0')
      expect(specialSlides.findIndex('tiếng-Việt-🚀')).toBe(2)
    })

    it('should isolate state across separate instances', () => {
      const firstStatus = createMockStatus('a')
      const secondStatus = createMockStatus('x')

      const firstSlides = new MotionAxisSlides(firstStatus.statusGetter, { a: () => null })
      const secondSlides = new MotionAxisSlides(secondStatus.statusGetter, { x: () => null })

      firstSlides.add('b')

      expect(firstSlides.item.value).toEqual(['a', 'b'])
      expect(secondSlides.item.value).toEqual(['x'])
    })
  })
})

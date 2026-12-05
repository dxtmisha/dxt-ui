// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive } from 'vue'

import { CarouselPaginationDynamic } from '../CarouselPaginationDynamic'
import { CarouselPaginationSelected } from '../CarouselPaginationSelected'
import type { CarouselPaginationItemScale } from '../../CarouselPaginationItem'
import type { CarouselPaginationWindow } from '../basicTypes'
import type { CarouselPaginationProps } from '../props'

describe('CarouselPaginationDynamic', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createInstance = (customProps: Partial<CarouselPaginationProps> = {}) => {
    const props = reactive<CarouselPaginationProps>({
      count: 10,
      selected: 5,
      dynamic: true,
      visible: 5,
      ...customProps
    })
    const selected = new CarouselPaginationSelected(props)
    const selectedGetter = vi.fn(() => selected)
    const dynamic = new CarouselPaginationDynamic(props, selectedGetter)

    return { dynamic, selected, selectedGetter, props }
  }

  describe('Static predicate and lazy initialization', () => {
    it('should evaluate static and instance is() accurately', () => {
      const result = CarouselPaginationDynamic.is({ dynamic: true })
      expectTypeOf(result).toEqualTypeOf<boolean>()
      expect(result).toBe(true)
      expect(CarouselPaginationDynamic.is({ dynamic: false })).toBe(false)
      expect(CarouselPaginationDynamic.is(undefined)).toBe(false)

      const { dynamic, props } = createInstance({ dynamic: true })
      expect(dynamic.is()).toBe(true)

      props.dynamic = false
      expect(dynamic.is()).toBe(false)
    })

    it('should not invoke selected getter eagerly in constructor', () => {
      const { selectedGetter } = createInstance()
      expect(selectedGetter).not.toHaveBeenCalled()
    })
  })

  describe('Visible count calculation and boundary values', () => {
    it('should return valid visible counts and clamp to minimum 3 or default 5', () => {
      const { dynamic, props } = createInstance({ visible: 7 })
      expectTypeOf(dynamic.getVisible()).toEqualTypeOf<number>()
      expect(dynamic.getVisible()).toBe(7)

      props.visible = '6'
      expect(dynamic.getVisible()).toBe(6)

      props.visible = 4.9
      expect(dynamic.getVisible()).toBe(4)

      props.visible = 1
      expect(dynamic.getVisible()).toBe(3)

      props.visible = 0.5
      expect(dynamic.getVisible()).toBe(3)

      props.visible = 0
      expect(dynamic.getVisible()).toBe(5)

      props.visible = -4
      expect(dynamic.getVisible()).toBe(5)

      props.visible = ''
      expect(dynamic.getVisible()).toBe(5)

      props.visible = '   '
      expect(dynamic.getVisible()).toBe(5)

      props.visible = 'invalid'
      expect(dynamic.getVisible()).toBe(5)

      props.visible = Number.NaN
      expect(dynamic.getVisible()).toBe(5)

      props.visible = Number.POSITIVE_INFINITY
      expect(dynamic.getVisible()).toBe(5)

      props.visible = undefined
      expect(dynamic.getVisible()).toBe(5)
    })
  })

  describe('Window boundaries and bullet scaling', () => {
    it('should compute centered, start-clamped, and end-clamped window boundaries', () => {
      const { dynamic, selected } = createInstance({
        count: 10,
        selected: 5,
        dynamic: true,
        visible: 5
      })

      const middleWindow = dynamic.getWindow()
      expectTypeOf(middleWindow).toEqualTypeOf<CarouselPaginationWindow>()
      expect(middleWindow).toEqual({ windowStart: 3, windowEnd: 7 })

      selected.set(1)
      expect(dynamic.getWindow()).toEqual({ windowStart: 1, windowEnd: 5 })

      selected.set(10)
      expect(dynamic.getWindow()).toEqual({ windowStart: 6, windowEnd: 10 })
    })

    it('should preserve exact window length for even visible values', () => {
      const { dynamic, selected } = createInstance({
        count: 10,
        selected: 5,
        dynamic: true,
        visible: 4
      })

      expect(dynamic.getWindow()).toEqual({ windowStart: 3, windowEnd: 6 })

      selected.set(1)
      expect(dynamic.getWindow()).toEqual({ windowStart: 1, windowEnd: 4 })

      selected.set(10)
      expect(dynamic.getWindow()).toEqual({ windowStart: 7, windowEnd: 10 })
    })

    it('should return full range when dynamic is disabled or count <= visible', () => {
      const { dynamic, props } = createInstance({
        count: 10,
        selected: 5,
        dynamic: false,
        visible: 5
      })

      expect(dynamic.getWindow()).toEqual({ windowStart: 1, windowEnd: 10 })

      props.dynamic = true
      props.count = 4
      expect(dynamic.getWindow()).toEqual({ windowStart: 1, windowEnd: 4 })

      props.count = 0
      expect(dynamic.getWindow()).toEqual({ windowStart: 1, windowEnd: 0 })
    })

    it('should isolate calculations between independent instances', () => {
      const first = createInstance({ count: 10, selected: 2, dynamic: true, visible: 5 })
      const second = createInstance({ count: 10, selected: 9, dynamic: true, visible: 5 })

      expect(first.dynamic.getWindow()).toEqual({ windowStart: 1, windowEnd: 5 })
      expect(second.dynamic.getWindow()).toEqual({ windowStart: 6, windowEnd: 10 })
    })

    it('should compute edge, secondary, active, outside, and disabled scale variants accurately', () => {
      const { dynamic, props } = createInstance({
        count: 10,
        selected: 5,
        dynamic: true,
        visible: 5
      })

      // Middle window [3..7]
      const outsideScale = dynamic.getScale(2, 3, 7)
      expectTypeOf(outsideScale).toEqualTypeOf<CarouselPaginationItemScale>()
      expect(outsideScale).toBe('none')
      expect(dynamic.getScale(3, 3, 7)).toBe('xs')
      expect(dynamic.getScale(4, 3, 7)).toBe('sm')
      expect(dynamic.getScale(5, 3, 7)).toBe('md')
      expect(dynamic.getScale(6, 3, 7)).toBe('sm')
      expect(dynamic.getScale(7, 3, 7)).toBe('xs')
      expect(dynamic.getScale(8, 3, 7)).toBe('none')

      // Start window [1..5]: leading bullets unscaled
      expect(dynamic.getScale(1, 1, 5)).toBe('md')
      expect(dynamic.getScale(2, 1, 5)).toBe('md')
      expect(dynamic.getScale(3, 1, 5)).toBe('md')
      expect(dynamic.getScale(4, 1, 5)).toBe('sm')
      expect(dynamic.getScale(5, 1, 5)).toBe('xs')

      // End window [6..10]: trailing bullets unscaled
      expect(dynamic.getScale(6, 6, 10)).toBe('xs')
      expect(dynamic.getScale(7, 6, 10)).toBe('sm')
      expect(dynamic.getScale(8, 6, 10)).toBe('md')
      expect(dynamic.getScale(9, 6, 10)).toBe('md')
      expect(dynamic.getScale(10, 6, 10)).toBe('md')

      // Small windows (visible < 5): center bullets stay unscaled ('md'), only outer edges shrink to 'xs'
      expect([4, 5, 6].map(index => dynamic.getScale(index, 4, 6))).toEqual(['xs', 'md', 'xs'])
      expect([1, 2, 3].map(index => dynamic.getScale(index, 1, 3))).toEqual(['md', 'md', 'xs'])
      expect([8, 9, 10].map(index => dynamic.getScale(index, 8, 10))).toEqual(['xs', 'md', 'md'])
      expect([3, 4, 5, 6].map(index => dynamic.getScale(index, 3, 6))).toEqual(['xs', 'md', 'md', 'xs'])

      // Full window when count <= visible: all items remain unscaled ('md')
      props.count = 4
      expect([1, 2, 3, 4].map(index => dynamic.getScale(index, 1, 4))).toEqual(['md', 'md', 'md', 'md'])

      // Disabled dynamic mode always returns 'md'
      props.dynamic = false
      expect(dynamic.getScale(1, 3, 7)).toBe('md')
      expect(dynamic.getScale(3, 3, 7)).toBe('md')
    })
  })
})

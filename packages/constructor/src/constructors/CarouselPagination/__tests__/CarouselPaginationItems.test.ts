// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { CarouselPaginationDynamic } from '../CarouselPaginationDynamic'
import { CarouselPaginationItems } from '../CarouselPaginationItems'
import { CarouselPaginationSelected } from '../CarouselPaginationSelected'
import type { CarouselPaginationProps } from '../props'
import type { CarouselPaginationEmits } from '../types'

describe('CarouselPaginationItems', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createInstance = (customProps: Partial<CarouselPaginationProps> = {}) => {
    const props = reactive<CarouselPaginationProps>({
      ...customProps
    })
    const emits = vi.fn()
    const selected = new CarouselPaginationSelected(
      props,
      undefined,
      emits as unknown as ConstrEmit<CarouselPaginationEmits>
    )
    const selectedGetter = vi.fn(() => selected)
    const dynamic = new CarouselPaginationDynamic(props, selectedGetter)
    const dynamicGetter = vi.fn(() => (CarouselPaginationDynamic.is(props) ? dynamic : undefined))
    const items = new CarouselPaginationItems(
      props,
      selectedGetter,
      dynamicGetter
    )

    return { items, selected, selectedGetter, dynamic, dynamicGetter, props, emits }
  }

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should not invoke selected getter eagerly in constructor', () => {
      const { selectedGetter } = createInstance({ count: 5 })
      expect(selectedGetter).not.toHaveBeenCalled()
    })

    it('should evaluate static isItems predicate for type and count combinations', () => {
      expectTypeOf(CarouselPaginationItems.isItems()).toEqualTypeOf<boolean>()

      expect(CarouselPaginationItems.isItems()).toBe(false)
      expect(CarouselPaginationItems.isItems({ count: 0 })).toBe(false)
      expect(CarouselPaginationItems.isItems({ count: 0.9 })).toBe(false)
      expect(CarouselPaginationItems.isItems({ count: 1.9 })).toBe(true)
      expect(CarouselPaginationItems.isItems({ count: -3 })).toBe(false)
      expect(CarouselPaginationItems.isItems({ count: Number.NaN })).toBe(false)
      expect(CarouselPaginationItems.isItems({ count: Number.POSITIVE_INFINITY })).toBe(false)
      expect(CarouselPaginationItems.isItems({ count: '' })).toBe(false)
      expect(CarouselPaginationItems.isItems({ count: '   ' })).toBe(false)
      expect(CarouselPaginationItems.isItems({ count: 'abc' })).toBe(false)
      expect(CarouselPaginationItems.isItems({ count: '5' })).toBe(true)
      expect(CarouselPaginationItems.isItems({ count: 3 })).toBe(true)
      expect(CarouselPaginationItems.isItems({ count: 3, type: 'bullet' })).toBe(true)
      expect(CarouselPaginationItems.isItems({ count: 3, type: 'dot' })).toBe(true)
      expect(CarouselPaginationItems.isItems({ count: 3, type: 'line' })).toBe(true)
      expect(CarouselPaginationItems.isItems({ count: 3, type: 'fraction' })).toBe(false)
      expect(CarouselPaginationItems.isItems({ count: 3, type: 'progressbar' })).toBe(false)
    })

    it('should handle isHide with hideIfOne and count thresholds', () => {
      const { items, props } = createInstance({ count: 1, hideIfOne: true })

      expect(items.isHide()).toBe(true)

      props.count = 0
      expect(items.isHide()).toBe(true)

      props.count = 2
      expect(items.isHide()).toBe(false)

      props.count = 1
      props.hideIfOne = false
      expect(items.isHide()).toBe(false)
    })

    it.each([0, -2, 0.9, 'slides'])('should hide the pagination without slides when count is %s', (count) => {
      const { items } = createInstance({ count, hideIfOne: false })

      expect(items.isHide()).toBe(true)
    })

    it('should compute fractionText across all template placeholders and percent accurately', () => {
      const { items, props, selected } = createInstance({ count: 4, selected: 2 })
      selected.onMounted()

      expect(items.fractionText).toBe('2 / 4')
      expect(items.percent).toBe(50)

      selected.set(4)
      expect(items.fractionText).toBe('4 / 4')
      expect(items.percent).toBe(100)

      props.template = '[active] of [total]'
      expect(items.fractionText).toBe('4 of 4')

      props.template = '[current] / [count]'
      expect(items.fractionText).toBe('4 / 4')

      props.template = 'Слайд [item] ([index], [selected]) из [total]'
      expect(items.fractionText).toBe('Слайд 4 (4, 4) из 4')

      props.template = 'Trang [active] / [total] 🚀'
      expect(items.fractionText).toBe('Trang 4 / 4 🚀')

      selected.stopWatch()
    })

    it('should generate standard list of pagination item descriptors', () => {
      const { items } = createInstance({ count: 3, selected: 2, control: true })

      expect(items.list.value).toEqual([
        { value: 1, selected: false, scale: 'md' },
        { value: 2, selected: true, scale: 'md' },
        { value: 3, selected: false, scale: 'md' }
      ])
    })
  })

  describe('Dynamic bullet windowing and scaling', () => {
    it('should scale bullets properly in dynamic mode at middle, start, and end positions', () => {
      const { items, selected } = createInstance({
        count: 10,
        selected: 5,
        dynamic: true,
        visible: 5,
        control: true
      })

      const middleList = items.list.value
      expect(middleList.map(item => item.value)).toEqual([3, 4, 5, 6, 7])
      expect(middleList.map(item => item.scale)).toEqual(['xs', 'sm', 'md', 'sm', 'xs'])
      expect(middleList[2]?.selected).toBe(true)

      selected.set(1)
      const startList = items.list.value
      expect(startList.map(item => item.value)).toEqual([1, 2, 3, 4, 5])
      expect(startList.map(item => item.scale)).toEqual(['md', 'md', 'md', 'sm', 'xs'])

      selected.set(10)
      const endList = items.list.value
      expect(endList.map(item => item.value)).toEqual([6, 7, 8, 9, 10])
      expect(endList.map(item => item.scale)).toEqual(['xs', 'sm', 'md', 'md', 'md'])
    })

    it('should preserve exact visible count for even visible values in dynamic mode', () => {
      const { items, selected } = createInstance({
        count: 10,
        selected: 5,
        dynamic: true,
        visible: 4
      })

      expect(items.list.value).toHaveLength(4)
      expect(items.list.value.map(item => item.value)).toEqual([3, 4, 5, 6])

      selected.set(1)
      expect(items.list.value).toHaveLength(4)
      expect(items.list.value.map(item => item.value)).toEqual([1, 2, 3, 4])

      selected.set(10)
      expect(items.list.value).toHaveLength(4)
      expect(items.list.value.map(item => item.value)).toEqual([7, 8, 9, 10])
    })

    it('should clamp visible to minimum 3 and default to 5 on 0, NaN, or Infinity', () => {
      const { items, props } = createInstance({
        count: 10,
        selected: 5,
        dynamic: true,
        visible: 1
      })

      expect(items.list.value).toHaveLength(3)

      props.visible = 0
      expect(items.list.value).toHaveLength(5)

      props.visible = Number.NaN
      expect(items.list.value).toHaveLength(5)

      props.visible = Number.POSITIVE_INFINITY
      expect(items.list.value).toHaveLength(5)

      props.visible = 4.9
      expect(items.list.value).toHaveLength(4)
    })

    it('should show all bullets unscaled when count <= visible in dynamic mode', () => {
      const { items } = createInstance({
        count: 4,
        selected: 2,
        dynamic: true,
        visible: 5
      })

      expect(items.list.value.map(item => item.value)).toEqual([1, 2, 3, 4])
      expect(items.list.value.map(item => item.scale)).toEqual(['md', 'md', 'md', 'md'])
      expect(items.list.value.map(item => item.setsize)).toEqual([4, 4, 4, 4])
      expect(items.list.value.map(item => item.posinset)).toEqual([1, 2, 3, 4])
    })
  })

  describe('Boundary values and empty inputs', () => {
    it('should return empty list and 0 percent when count is 0', () => {
      const { items } = createInstance({ count: 0 })

      expectTypeOf(items.fractionText).toEqualTypeOf<string>()
      expectTypeOf(items.percent).toEqualTypeOf<number>()
      expectTypeOf(items.isHide()).toEqualTypeOf<boolean>()

      expect(items.list.value).toEqual([])
      expect(items.percent).toBe(0)
      expect(items.fractionText).toBe('1 / 0')
    })

    it('should work without optional dynamic helper and fall back to default template on empty string', () => {
      const props = reactive<CarouselPaginationProps>({
        count: 3,
        selected: 2,
        template: ''
      })
      const selected = new CarouselPaginationSelected(props)
      const items = new CarouselPaginationItems(props, () => selected)

      expect(items.list.value).toEqual([
        { value: 1, selected: false, scale: 'md' },
        { value: 2, selected: true, scale: 'md' },
        { value: 3, selected: false, scale: 'md' }
      ])
      expect(items.fractionText).toBe('2 / 3')

      props.template = '{active} / {total} [__proto__] [toString]'
      expect(items.fractionText).toBe('2 / 3 [__proto__] [toString]')
    })

    it('should isolate computed state between separate instances', () => {
      const first = createInstance({ count: 3, selected: 1 })
      const second = createInstance({ count: 5, selected: 4 })

      first.selected.set(3)
      expect(first.items.percent).toBe(100)
      expect(second.items.percent).toBe(80)
      expect(first.items.list.value).toHaveLength(3)
      expect(second.items.list.value).toHaveLength(5)
    })
  })
})

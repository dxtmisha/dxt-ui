// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import type { ClockDialMarkItem } from '../basicTypes'
import { ClockDialList } from '../ClockDialList'
import { ClockDialSelect } from '../ClockDialSelect'
import type { ClockDialProps } from '../props'

describe('ClockDialSelect', () => {
  const createMockElement = (left: number, top: number, size = 40): HTMLSpanElement => {
    const element = document.createElement('span')

    element.getBoundingClientRect = vi.fn(() => ({
      left,
      top,
      right: left + size,
      bottom: top + size,
      width: size,
      height: size,
      x: left,
      y: top,
      toJSON: () => {}
    }))

    return element
  }

  const createClockDialSelect = (
    props: ClockDialProps = { type: '12' },
    initialValue?: number
  ) => {
    const enabled = new EnabledInclude(props)
    const list = new ClockDialList(props, new DesignName('d.clock-dial'))
    const model = new ModelValueInclude<number>('value', undefined, undefined, ref(initialValue))
    const select = new ClockDialSelect(props, () => enabled, () => list, () => model)

    return { select, list, model, enabled }
  }

  describe('Static predicate, element registration, and TypeScript contracts', () => {
    it('evaluates ClockDialSelect.is based on clock prop', () => {
      expect(ClockDialSelect.is()).toBe(true)
      expect(ClockDialSelect.is({ clock: false })).toBe(true)
      expect(ClockDialSelect.is({ clock: true })).toBe(false)
    })

    it('registers, unregisters (null and undefined), and resets element references cleanly', () => {
      const { select, model } = createClockDialSelect({ type: '12' })
      const firstElement = createMockElement(100, 100)

      select.setElement(0, firstElement)
      expect(select.selectByCoordinates(120, 120)?.value).toBe(1)

      select.setElement(0, null)
      model.set(undefined)
      expect(select.selectByCoordinates(120, 120)).toBeNull()

      select.setElement(0, firstElement)
      select.setElement(0, undefined)
      expect(select.selectByCoordinates(120, 120)).toBeNull()

      select.setElement(0, firstElement)
      expect(select.reset()).toBe(select)
      expect(select.selectByCoordinates(120, 120)).toBeNull()
    })

    it('replaces previously registered element when setElement is called again for the same index', () => {
      const { select, model } = createClockDialSelect({ type: '12' })
      const initialElement = createMockElement(100, 100)
      const replacedElement = createMockElement(500, 500)
      const secondElement = createMockElement(110, 110)

      select.setElement(0, initialElement)
      select.setElement(1, secondElement)
      select.setElement(0, replacedElement)

      const result = select.selectByCoordinates(520, 520)
      expect(result?.value).toBe(1)
      expect(model.get()).toBe(1)
      expect(initialElement.getBoundingClientRect).not.toHaveBeenCalled()
      expect(replacedElement.getBoundingClientRect).toHaveBeenCalledTimes(1)
    })

    it('exposes accurate TypeScript return types for static and instance methods', () => {
      const { select } = createClockDialSelect({ type: '12' })

      expectTypeOf(ClockDialSelect.is({ clock: false })).toEqualTypeOf<boolean>()
      expectTypeOf(select.setElement(0, null)).toEqualTypeOf<void>()
      expectTypeOf(select.reset()).toEqualTypeOf<ClockDialSelect>()
      expectTypeOf(select.selectByCoordinates(0, 0)).toEqualTypeOf<ClockDialMarkItem | null>()
    })
  })

  describe('Coordinate hit-testing and boundaries', () => {
    it('selects the closest enabled clock item by coordinates including 0 coordinates and 0 mark value', () => {
      const { select, model } = createClockDialSelect({ type: 'minute' }, 10)
      const zeroOriginElement = createMockElement(-20, -20, 40)
      const secondElement = createMockElement(200, 200, 40)

      select.setElement(59, zeroOriginElement)
      select.setElement(1, secondElement)

      const zeroResult = select.selectByCoordinates(0, 0)
      expect(zeroResult?.value).toBe(0)
      expect(model.get()).toBe(0)

      const secondResult = select.selectByCoordinates(215, 215)
      expect(secondResult?.value).toBe(2)
      expect(model.get()).toBe(2)
    })

    it('returns null if closest item already equals current model value', () => {
      const { select, model } = createClockDialSelect({ type: '12' }, 2)
      const secondElement = createMockElement(200, 200)

      select.setElement(1, secondElement)

      expect(select.selectByCoordinates(220, 220)).toBeNull()
      expect(model.get()).toBe(2)
    })

    it('skips disabled items without measuring their layout and selects nearest enabled item', () => {
      const { select, model } = createClockDialSelect({ type: '12', min: 2, max: 12 })
      const disabledFirstElement = createMockElement(100, 100)
      const enabledSecondElement = createMockElement(200, 200)

      select.setElement(0, disabledFirstElement)
      select.setElement(1, enabledSecondElement)

      const result = select.selectByCoordinates(105, 105)
      expect(result?.value).toBe(2)
      expect(model.get()).toBe(2)
      expect(disabledFirstElement.getBoundingClientRect).not.toHaveBeenCalled()
      expect(enabledSecondElement.getBoundingClientRect).toHaveBeenCalledTimes(1)
    })

    it('returns null for non-finite coordinates (NaN, Infinity) without querying DOM or updating model', () => {
      const { select, model } = createClockDialSelect({ type: '12' }, 4)
      const element = createMockElement(100, 100)
      select.setElement(0, element)

      expect(select.selectByCoordinates(Number.NaN, 120)).toBeNull()
      expect(select.selectByCoordinates(120, Number.NaN)).toBeNull()
      expect(select.selectByCoordinates(Number.POSITIVE_INFINITY, 120)).toBeNull()
      expect(select.selectByCoordinates(120, Number.NEGATIVE_INFINITY)).toBeNull()
      expect(element.getBoundingClientRect).not.toHaveBeenCalled()
      expect(model.get()).toBe(4)
    })

    it('returns null when disabled, readonly, clock mode, no elements registered, or all marks disabled', () => {
      const disabledCase = createClockDialSelect({ type: '12', disabled: true })
      disabledCase.select.setElement(0, createMockElement(100, 100))
      expect(disabledCase.select.selectByCoordinates(120, 120)).toBeNull()

      const readonlyCase = createClockDialSelect({ type: '12', readonly: true })
      readonlyCase.select.setElement(0, createMockElement(100, 100))
      expect(readonlyCase.select.selectByCoordinates(120, 120)).toBeNull()

      const clockCase = createClockDialSelect({ type: '12', clock: true })
      clockCase.select.setElement(0, createMockElement(100, 100))
      expect(clockCase.select.selectByCoordinates(120, 120)).toBeNull()

      const emptyCase = createClockDialSelect({ type: '12' })
      expect(emptyCase.select.selectByCoordinates(120, 120)).toBeNull()

      const modelFactory = vi.fn()
      const allDisabledProps: ClockDialProps = { type: '12', min: 20, max: 30 }
      const allDisabledSelect = new ClockDialSelect(
        allDisabledProps,
        () => new EnabledInclude(allDisabledProps),
        () => new ClockDialList(allDisabledProps, new DesignName('d.clock-dial')),
        modelFactory
      )
      allDisabledSelect.setElement(0, createMockElement(100, 100))
      expect(allDisabledSelect.selectByCoordinates(120, 120)).toBeNull()
      expect(modelFactory).not.toHaveBeenCalled()
    })

    it('handles 24-hour inner section marks, step > 1 filtering, and zero-sized bounding rects', () => {
      const { select, model } = createClockDialSelect({ type: '24', step: 5 })
      // In 24-hour mode (min default 0, step 5): index 4 (value 5), index 14 (value 15), index 23 (value 0) are enabled; index 1 (value 2) is disabled
      const disabledStepElement = createMockElement(100, 100, 0)
      const innerSectionElement = createMockElement(200, 200, 0)
      const zeroValueElement = createMockElement(-100, -100, 0)

      select.setElement(1, disabledStepElement)
      select.setElement(14, innerSectionElement)
      select.setElement(23, zeroValueElement)

      const selectedInner = select.selectByCoordinates(105.5, 105.5)
      expect(selectedInner?.value).toBe(15)
      expect(selectedInner?.section).toBe(true)
      expect(model.get()).toBe(15)
      expect(disabledStepElement.getBoundingClientRect).not.toHaveBeenCalled()

      const selectedZero = select.selectByCoordinates(-95, -95)
      expect(selectedZero?.value).toBe(0)
      expect(selectedZero?.section).toBe(true)
      expect(model.get()).toBe(0)
    })

    it('breaks equidistant ties deterministically in mark order and ignores out-of-range registered indices', () => {
      const { select, model } = createClockDialSelect({ type: '12' })
      const firstElement = createMockElement(80, 80, 40) // center (100, 100)
      const thirdElement = createMockElement(80, 80, 40) // center (100, 100)
      const staleOutOfRangeElement = createMockElement(99, 99, 2) // index 20 out of bounds for 12h marks

      select.setElement(0, firstElement)
      select.setElement(2, thirdElement)
      select.setElement(20, staleOutOfRangeElement)

      const result = select.selectByCoordinates(100, 100)
      expect(result?.value).toBe(1)
      expect(model.get()).toBe(1)
      expect(staleOutOfRangeElement.getBoundingClientRect).not.toHaveBeenCalled()
    })
  })

  describe('Reactivity, instance isolation, and safe fallback without elements', () => {
    it('reacts to dynamic disabled, readonly, clock, and type prop changes without mutating frozen props or sharing registered elements', () => {
      const reactiveProps = reactive<ClockDialProps>({ type: '24', min: 0, max: 24 })
      const first = createClockDialSelect(reactiveProps)
      const second = createClockDialSelect(Object.freeze({ type: '12', min: 1, max: 12 }))

      first.select.setElement(0, createMockElement(100, 100))
      first.select.setElement(14, createMockElement(200, 200))
      expect(second.select.selectByCoordinates(120, 120)).toBeNull()

      reactiveProps.disabled = true
      expect(first.select.selectByCoordinates(120, 120)).toBeNull()

      reactiveProps.disabled = false
      reactiveProps.readonly = true
      expect(first.select.selectByCoordinates(120, 120)).toBeNull()

      reactiveProps.readonly = false
      reactiveProps.clock = true
      expect(first.select.selectByCoordinates(120, 120)).toBeNull()

      reactiveProps.clock = false
      expect(first.select.selectByCoordinates(220, 220)?.value).toBe(15)

      reactiveProps.type = '12'
      expect(first.select.selectByCoordinates(220, 220)?.value).toBe(1)
    })

    it('cleans up safely inside effectScope and returns null without registered DOM elements', () => {
      const scope = effectScope()
      let result: ClockDialMarkItem | null = null

      scope.run(() => {
        const { select, model } = createClockDialSelect({ type: '24' })
        result = select.selectByCoordinates(50, 50)
        model.destroy()
      })

      expect(result).toBeNull()
      scope.stop()
    })
  })
})

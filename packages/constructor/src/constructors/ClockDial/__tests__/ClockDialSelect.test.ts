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
  })

  describe('Reactivity, instance isolation, and safe fallback without elements', () => {
    it('reacts to dynamic prop changes without mutating frozen props or sharing registered elements', () => {
      const reactiveProps = reactive<ClockDialProps>({ type: '12', min: 1, max: 12 })
      const first = createClockDialSelect(reactiveProps)
      const second = createClockDialSelect(Object.freeze({ type: '12', min: 1, max: 12 }))

      first.select.setElement(0, createMockElement(100, 100))
      expect(second.select.selectByCoordinates(120, 120)).toBeNull()

      reactiveProps.disabled = true
      expect(first.select.selectByCoordinates(120, 120)).toBeNull()

      reactiveProps.disabled = false
      expect(first.select.selectByCoordinates(120, 120)?.value).toBe(1)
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

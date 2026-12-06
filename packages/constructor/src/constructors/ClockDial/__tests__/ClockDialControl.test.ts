// @vitest-environment node
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { type ConstrEmit, DesignName } from '@dxtmisha/functional'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { ClockDialControl } from '../ClockDialControl'
import { ClockDialEmit } from '../ClockDialEmit'
import { ClockDialList } from '../ClockDialList'
import { ClockDialValue } from '../ClockDialValue'
import type { ClockDialProps } from '../props'
import type { ClockDialEmits } from '../types'

describe('ClockDialControl', () => {
  const activeModels: Array<ModelValueInclude<number>> = []

  afterEach(() => {
    activeModels.splice(0).forEach(model => model.destroy())
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  const createClockDialControl = (
    props: ClockDialProps & { dynamic?: boolean } = { type: '12' },
    initialValue?: number
  ) => {
    const emitsSpy = vi.fn()
    const emits = emitsSpy as unknown as ConstrEmit<ClockDialEmits>
    const enabled = new EnabledInclude(props)
    const list = new ClockDialList(props, new DesignName('d.clock-dial'))
    const model = new ModelValueInclude<number>('value', emits, undefined, ref(initialValue))
    const valueItem = new ClockDialValue(props, () => model)
    const emitsItem = new ClockDialEmit(props, () => list, () => valueItem, emits)
    const control = new ClockDialControl(
      props,
      () => emitsItem,
      () => enabled,
      () => list,
      () => valueItem
    )

    activeModels.push(model)

    return { control, model, valueItem, emitsSpy, enabled, list }
  }

  describe('Step navigation (increase & decrease)', () => {
    it('increases value clockwise in 12-hour mode and emits input and change', () => {
      const { control, model, emitsSpy } = createClockDialControl({ type: '12' }, 2)

      control.increase()
      expect(model.get()).toBe(3)
      expect(emitsSpy).toHaveBeenCalledWith('input', expect.anything(), 3)
      expect(emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 3)

      control.increase()
      expect(model.get()).toBe(4)
    })

    it('decreases value counterclockwise in 12-hour mode and emits input and change', () => {
      const { control, model, emitsSpy } = createClockDialControl({ type: '12' }, 5)

      control.decrease()
      expect(model.get()).toBe(4)
      expect(emitsSpy).toHaveBeenCalledWith('input', expect.anything(), 4)
      expect(emitsSpy).toHaveBeenCalledWith('change', expect.anything(), 4)

      control.decrease()
      expect(model.get()).toBe(3)
    })

    it('wraps around 12 <-> 1 in 12-hour mode and 23 <-> 0 <-> 1 in 24-hour mode', () => {
      const twelveHours = createClockDialControl({ type: '12' }, 12)
      twelveHours.control.increase()
      expect(twelveHours.model.get()).toBe(1)
      twelveHours.control.decrease()
      expect(twelveHours.model.get()).toBe(12)

      const twentyFourHours = createClockDialControl({ type: '24' }, 23)
      twentyFourHours.control.increase()
      expect(twentyFourHours.model.get()).toBe(0)
      twentyFourHours.control.increase()
      expect(twentyFourHours.model.get()).toBe(1)
      twentyFourHours.control.decrease()
      expect(twentyFourHours.model.get()).toBe(0)
      twentyFourHours.control.decrease()
      expect(twentyFourHours.model.get()).toBe(23)
    })

    it('navigates by step in minute and second modes and snaps from unaligned values in both directions', () => {
      const stepped = createClockDialControl({ type: 'minute', step: 5 }, 50)

      stepped.control.increase()
      expect(stepped.model.get()).toBe(55)
      stepped.control.increase()
      expect(stepped.model.get()).toBe(0)
      stepped.control.increase()
      expect(stepped.model.get()).toBe(5)
      stepped.control.decrease()
      expect(stepped.model.get()).toBe(0)
      stepped.control.decrease()
      expect(stepped.model.get()).toBe(55)

      const unalignedIncrease = createClockDialControl({ type: 'minute', step: 5 }, 7)
      unalignedIncrease.control.increase()
      expect(unalignedIncrease.model.get()).toBe(10)

      const unalignedDecrease = createClockDialControl({ type: 'second', step: 5 }, 7)
      unalignedDecrease.control.decrease()
      expect(unalignedDecrease.model.get()).toBe(0)
    })

    it('handles initial undefined value on increase (first mark) and decrease (last mark)', () => {
      const incCase = createClockDialControl({ type: '12' }, undefined)
      incCase.control.increase()
      expect(incCase.model.get()).toBe(1)

      const decCase = createClockDialControl({ type: '12' }, undefined)
      decCase.control.decrease()
      expect(decCase.model.get()).toBe(12)
    })

    it('exposes accurate TypeScript return types for public navigation methods', () => {
      const { control } = createClockDialControl({ type: '12' }, 1)

      expectTypeOf(control.increase()).toEqualTypeOf<void>()
      expectTypeOf(control.decrease()).toEqualTypeOf<void>()
      expectTypeOf(control.toEdge(true)).toEqualTypeOf<void>()
    })
  })

  describe('Boundary values, falsy zero traps, nullish, and non-finite inputs', () => {
    it('treats numeric 0 as a valid selected value across 24-hour, minute, and single-mark modes', () => {
      const twentyFourZero = createClockDialControl({ type: '24' }, 0)
      twentyFourZero.control.increase()
      expect(twentyFourZero.model.get()).toBe(1)
      twentyFourZero.control.decrease()
      expect(twentyFourZero.model.get()).toBe(0)
      twentyFourZero.control.decrease()
      expect(twentyFourZero.model.get()).toBe(23)

      const onlyZeroValid = createClockDialControl({ type: '24', min: 0, max: 0 }, undefined)
      onlyZeroValid.control.increase()
      expect(onlyZeroValid.model.get()).toBe(0)
      onlyZeroValid.control.decrease()
      expect(onlyZeroValid.model.get()).toBe(0)
      onlyZeroValid.control.toEdge(true)
      expect(onlyZeroValid.model.get()).toBe(0)

      const twelveZero = createClockDialControl({ type: '12' }, 0)
      twelveZero.control.increase()
      expect(twelveZero.model.get()).toBe(2)
      const twelveZeroDec = createClockDialControl({ type: '12' }, 0)
      twelveZeroDec.control.decrease()
      expect(twelveZeroDec.model.get()).toBe(12)
    })

    it('handles NaN, nullish, negative, and Infinity values without throwing', () => {
      const nanCase = createClockDialControl({ type: '12', min: 3, max: 9 }, Number.NaN)
      nanCase.control.increase()
      expect(nanCase.model.get()).toBe(3)

      const nullCase = createClockDialControl({ type: '12', min: 3, max: 9 }, null as unknown as number)
      nullCase.control.decrease()
      expect(nullCase.model.get()).toBe(9)

      const negativeCase = createClockDialControl({ type: '12' }, -10)
      negativeCase.control.increase()
      expect(negativeCase.model.get()).toBe(2)

      const infinityCase = createClockDialControl({ type: '12' }, Number.POSITIVE_INFINITY)
      infinityCase.control.increase()
      expect(infinityCase.model.get()).toBe(2)

      const negInfinityCase = createClockDialControl({ type: '12' }, Number.NEGATIVE_INFINITY)
      negInfinityCase.control.decrease()
      expect(negInfinityCase.model.get()).toBe(12)
    })

    it('resolves defaults cleanly on minimal plain props objects without mutating input', () => {
      const plainProps: ClockDialProps = {}
      const { control, model, emitsSpy } = createClockDialControl(plainProps, undefined)

      control.increase()
      expect(model.get()).toBe(1)
      expect(emitsSpy).toHaveBeenCalledWith('inputLite', 1)
      expect(emitsSpy).toHaveBeenCalledWith('changeLite', 1)
      expect(plainProps).toEqual({})
    })
  })

  describe('Edge navigation (toEdge), single-mark bounds, and guards', () => {
    it('navigates to first and last enabled marks via toEdge and emits input/change events', () => {
      const { control, model, emitsSpy } = createClockDialControl({ type: '12', min: 3, max: 9 }, undefined)

      control.toEdge(false)
      expect(model.get()).toBe(3)
      expect(emitsSpy).toHaveBeenCalledWith('input', expect.objectContaining({ value: 3 }), 3)
      expect(emitsSpy).toHaveBeenCalledWith('inputLite', 3)
      expect(emitsSpy).toHaveBeenCalledWith('change', expect.objectContaining({ value: 3 }), 3)
      expect(emitsSpy).toHaveBeenCalledWith('changeLite', 3)

      control.toEdge(true)
      expect(model.get()).toBe(9)
      expect(emitsSpy).toHaveBeenCalledWith('input', expect.objectContaining({ value: 9 }), 9)
      expect(emitsSpy).toHaveBeenCalledWith('change', expect.objectContaining({ value: 9 }), 9)
    })

    it('stays on single valid mark when min equals max', () => {
      const { control, model } = createClockDialControl({ type: 'minute', min: 5, max: 5 }, 5)

      control.increase()
      expect(model.get()).toBe(5)

      control.decrease()
      expect(model.get()).toBe(5)

      control.toEdge(true)
      expect(model.get()).toBe(5)
    })

    it('does nothing when disabled, readonly, dynamic is false, clock mode, or all marks are out of range', () => {
      const disabledCase = createClockDialControl({ type: '12', disabled: true }, 5)
      disabledCase.control.increase()
      disabledCase.control.decrease()
      disabledCase.control.toEdge(true)
      expect(disabledCase.model.get()).toBe(5)
      expect(disabledCase.emitsSpy).not.toHaveBeenCalled()

      const readonlyCase = createClockDialControl({ type: '12', readonly: true }, 5)
      readonlyCase.control.increase()
      readonlyCase.control.decrease()
      readonlyCase.control.toEdge(false)
      expect(readonlyCase.model.get()).toBe(5)
      expect(readonlyCase.emitsSpy).not.toHaveBeenCalled()

      const nonDynamicCase = createClockDialControl({ type: '12', dynamic: false }, 5)
      nonDynamicCase.control.increase()
      nonDynamicCase.control.decrease()
      nonDynamicCase.control.toEdge(true)
      expect(nonDynamicCase.model.get()).toBe(5)
      expect(nonDynamicCase.emitsSpy).not.toHaveBeenCalled()

      const clockCase = createClockDialControl({ type: '12', clock: true }, 5)
      clockCase.control.increase()
      clockCase.control.decrease()
      clockCase.control.toEdge(true)
      expect(clockCase.model.get()).toBe(5)
      expect(clockCase.emitsSpy).not.toHaveBeenCalled()

      const noValidMarks = createClockDialControl({ type: '12', min: 20, max: 30 }, 5)
      noValidMarks.control.increase()
      noValidMarks.control.decrease()
      noValidMarks.control.toEdge(false)
      expect(noValidMarks.model.get()).toBe(5)
      expect(noValidMarks.emitsSpy).not.toHaveBeenCalled()
    })
  })

  describe('Reactivity, instance isolation, and SSR compatibility', () => {
    it('reacts to dynamic reactive props changes without mutating frozen props or leaking across instances', () => {
      const reactiveProps = reactive<ClockDialProps>({ type: '12', min: 1, max: 12 })
      const first = createClockDialControl(reactiveProps, 4)
      const second = createClockDialControl(Object.freeze({ type: '24', min: 0, max: 23 }), 12)

      first.control.increase()
      expect(first.model.get()).toBe(5)
      expect(second.model.get()).toBe(12)

      reactiveProps.disabled = true
      first.control.increase()
      expect(first.model.get()).toBe(5)

      second.control.increase()
      expect(second.model.get()).toBe(13)
    })

    it('operates cleanly in Node SSR environment inside effectScope', () => {
      expect(typeof window).toBe('undefined')
      expect(typeof document).toBe('undefined')

      const scope = effectScope()
      let updatedValue: number | undefined

      scope.run(() => {
        const { control, model } = createClockDialControl({ type: '12' }, 6)
        control.increase()
        updatedValue = model.get()
        model.destroy()
      })

      expect(updatedValue).toBe(7)
      scope.stop()
    })
  })
})

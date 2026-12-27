// @vitest-environment node
import './testWarnings'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { effectScope, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ClockDialList } from '../ClockDialList'
import type { ClockDialMarkItem } from '../basicTypes'
import type { ClockDialProps } from '../props'

describe('ClockDialList', () => {
  const createNaming = (name = 'd.clock-dial') => new DesignName(name)

  describe('Standard functional requirements (Modes, Mark generation & Types)', () => {
    it('generates 12 marks for type 12 with padded names and 30deg rotation step', () => {
      const listManager = new ClockDialList({ type: '12' }, createNaming())
      const items = listManager.marks.value

      expect(items).toHaveLength(12)
      expect(items[0]).toEqual({
        name: '01',
        rotate: '30deg',
        section: false,
        style: { '--d-clockDial-sys-valueRotate': '30deg' },
        value: 1,
        disabled: false
      })
      expect(items[8]).toEqual({
        name: '09',
        rotate: '270deg',
        section: false,
        style: { '--d-clockDial-sys-valueRotate': '270deg' },
        value: 9,
        disabled: false
      })
      expect(items[9]).toEqual({
        name: '10',
        rotate: '300deg',
        section: false,
        style: { '--d-clockDial-sys-valueRotate': '300deg' },
        value: 10,
        disabled: false
      })
      expect(items[11]).toEqual({
        name: '12',
        rotate: '360deg',
        section: false,
        style: { '--d-clockDial-sys-valueRotate': '360deg' },
        value: 12,
        disabled: false
      })
      expect(listManager.maxCount).toBe(12)
      expect(listManager.rotate).toBe(30)
    })

    it('generates 24 marks for type 24 with outer (1..12) and inner (13..23, 0) section flags', () => {
      const listManager = new ClockDialList({ type: '24' }, createNaming())
      const items = listManager.marks.value

      expect(items).toHaveLength(24)
      expect(items[0]?.value).toBe(1)
      expect(items[0]?.section).toBe(false)
      expect(items[11]?.value).toBe(12)
      expect(items[11]?.section).toBe(false)
      expect(items[12]?.value).toBe(13)
      expect(items[12]?.section).toBe(true)
      expect(items[23]?.value).toBe(0)
      expect(items[23]?.name).toBe('00')
      expect(items[23]?.rotate).toBe('720deg')
      expect(items[23]?.section).toBe(true)
      expect(listManager.maxCount).toBe(24)
      expect(listManager.rotate).toBe(30)
    })

    it.each(['minute', 'second', undefined] as const)(
      'generates 60 marks with 6deg step for type %s',
      (type) => {
        const listManager = new ClockDialList({ type }, createNaming())
        const items = listManager.marks.value

        expect(items).toHaveLength(60)
        expect(items[0]?.value).toBe(1)
        expect(items[0]?.name).toBe('01')
        expect(items[0]?.section).toBe(false)
        expect(items[59]?.value).toBe(0)
        expect(items[59]?.name).toBe('00')
        expect(items[59]?.rotate).toBe('360deg')
        expect(items[59]?.section).toBe(false)
        expect(listManager.maxCount).toBe(60)
        expect(listManager.rotate).toBe(6)
      }
    )

    it('reactively updates marks on prop mutations and preserves computed reference stability', () => {
      const props = reactive<ClockDialProps>({ type: '12', min: 1, max: 12 })
      const listManager = new ClockDialList(props, createNaming())

      const initialSnapshot = listManager.marks.value
      expect(listManager.marks.value).toBe(initialSnapshot)
      expect(initialSnapshot).toHaveLength(12)

      props.type = '24'
      const updatedSnapshot = listManager.marks.value
      expect(updatedSnapshot).not.toBe(initialSnapshot)
      expect(updatedSnapshot).toHaveLength(24)
      expect(listManager.isSection(15)).toBe(true)

      props.disabled = true
      expect(listManager.marks.value.every(item => item.disabled)).toBe(true)
    })

    it('exposes accurate TypeScript return types for getters, computed, and methods', () => {
      const listManager = new ClockDialList({ type: '12' }, createNaming())

      expectTypeOf(listManager.marks.value).toEqualTypeOf<ClockDialMarkItem[]>()
      expectTypeOf(listManager.maxCount).toEqualTypeOf<number>()
      expectTypeOf(listManager.rotate).toEqualTypeOf<number>()
      expectTypeOf(listManager.find(1)).toEqualTypeOf<ClockDialMarkItem | undefined>()
      expectTypeOf(listManager.isSection(1)).toEqualTypeOf<boolean>()
    })
  })

  describe('Boundary values, zero/falsy traps, and limit thresholds', () => {
    it('marks items outside min/max bounds as disabled, including string bounds and 0', () => {
      const listManager = new ClockDialList(
        { type: '12', min: '3', max: '8' },
        createNaming()
      )
      const items = listManager.marks.value

      expect(items[0]?.disabled).toBe(true)
      expect(items[1]?.disabled).toBe(true)
      expect(items[2]?.disabled).toBe(false)
      expect(items[7]?.disabled).toBe(false)
      expect(items[8]?.disabled).toBe(true)
    })

    it('treats numeric 0 and string "0" as valid max bounds rather than falling back to 60', () => {
      const zeroNumericList = new ClockDialList({ type: 'minute', min: 0, max: 0 }, createNaming())
      const zeroStringList = new ClockDialList({ type: '24', min: '0', max: '0' }, createNaming())
      const twelveZeroMaxList = new ClockDialList({ type: '12', min: 0, max: 0 }, createNaming())

      expect(zeroNumericList.marks.value.filter(item => !item.disabled).map(item => item.value)).toEqual([0])
      expect(zeroStringList.marks.value.filter(item => !item.disabled).map(item => item.value)).toEqual([0])
      expect(twelveZeroMaxList.marks.value.every(item => item.disabled)).toBe(true)
    })

    it('marks all items as disabled when min exceeds max', () => {
      const listManager = new ClockDialList({ type: '12', min: 10, max: 5 }, createNaming())

      expect(listManager.marks.value.every(item => item.disabled)).toBe(true)
    })

    it('marks items not matching step constraint as disabled and allows 0 when aligned', () => {
      const listManager = new ClockDialList(
        { type: 'minute', min: 0, step: 5 },
        createNaming()
      )
      const items = listManager.marks.value

      expect(items[0]?.value).toBe(1)
      expect(items[0]?.disabled).toBe(true)
      expect(items[4]?.value).toBe(5)
      expect(items[4]?.disabled).toBe(false)
      expect(items[9]?.value).toBe(10)
      expect(items[9]?.disabled).toBe(false)
      expect(items[59]?.value).toBe(0)
      expect(items[59]?.disabled).toBe(false)
    })

    it('aligns step offsets relative to non-zero min and disables 0 below min', () => {
      const listManager = new ClockDialList(
        { type: 'minute', min: 5, max: 55, step: 5 },
        createNaming()
      )
      const enabledValues = listManager.marks.value
        .filter(item => !item.disabled)
        .map(item => item.value)

      expect(enabledValues).toEqual([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55])
      expect(listManager.find(0)?.disabled).toBe(true)
    })

    it('treats step <= 1 (0, -2) as allowing all marks within bounds', () => {
      const zeroStepList = new ClockDialList({ type: '12', step: 0 }, createNaming())
      const negativeStepList = new ClockDialList({ type: '12', step: -2 }, createNaming())

      expect(zeroStepList.marks.value.every(item => !item.disabled)).toBe(true)
      expect(negativeStepList.marks.value.every(item => !item.disabled)).toBe(true)
    })

    it('marks all items as disabled when disabled prop is true', () => {
      const listManager = new ClockDialList({ type: '12', disabled: true }, createNaming())

      expect(listManager.marks.value.every(item => item.disabled)).toBe(true)
    })
  })

  describe('Empty, nullish, and lookup edge cases (find & isSection)', () => {
    it('resolves computed defaults on minimal plain object with omitted optional keys', () => {
      const props: ClockDialProps = {}
      const listManager = new ClockDialList(props, createNaming())

      expect(listManager.maxCount).toBe(60)
      expect(listManager.rotate).toBe(6)
      expect(listManager.marks.value).toHaveLength(60)
      expect(listManager.marks.value.every(item => !item.disabled)).toBe(true)
    })

    it('finds clock mark items by value and returns undefined for missing, -1, NaN, null, or undefined', () => {
      const listManager = new ClockDialList({ type: '24' }, createNaming())

      expect(listManager.find(5)?.value).toBe(5)
      expect(listManager.find(0)?.value).toBe(0)
      expect(listManager.find(-1)).toBeUndefined()
      expect(listManager.find(99)).toBeUndefined()
      expect(listManager.find(Number.NaN)).toBeUndefined()
      expect(listManager.find(null)).toBeUndefined()
      expect(listManager.find(undefined)).toBeUndefined()
    })

    it('correctly identifies inner section values in 24-hour mode and returns false in other modes', () => {
      const list24 = new ClockDialList({ type: '24' }, createNaming())
      const list12 = new ClockDialList({ type: '12' }, createNaming())
      const listMinute = new ClockDialList({ type: 'minute' }, createNaming())

      expect(list24.isSection(5)).toBe(false)
      expect(list24.isSection(12)).toBe(false)
      expect(list24.isSection(13)).toBe(true)
      expect(list24.isSection(0)).toBe(true)
      expect(list24.isSection(undefined)).toBe(false)
      expect(list24.isSection(null)).toBe(false)
      expect(list24.isSection(-1)).toBe(false)
      expect(list24.isSection(Number.NaN)).toBe(false)

      expect(list12.isSection(12)).toBe(false)
      expect(listMinute.isSection(0)).toBe(false)
      expect(listMinute.isSection(15)).toBe(false)
    })
  })

  describe('Immutability, instance isolation, and SSR compatibility', () => {
    it('does not mutate caller-passed props and isolates separate instances', () => {
      const propsFirst: ClockDialProps = Object.freeze({ type: '12', min: 1, max: 12 })
      const propsSecond: ClockDialProps = Object.freeze({ type: '24', min: 0, max: 23 })

      const firstManager = new ClockDialList(propsFirst, createNaming('d1.clock-dial'))
      const secondManager = new ClockDialList(propsSecond, createNaming('d2.clock-dial'))

      expect(firstManager.marks.value).toHaveLength(12)
      expect(secondManager.marks.value).toHaveLength(24)
      expect(firstManager.marks.value[0]?.style).toEqual({ '--d1-clockDial-sys-valueRotate': '30deg' })
      expect(secondManager.marks.value[0]?.style).toEqual({ '--d2-clockDial-sys-valueRotate': '30deg' })
    })

    it('operates deterministically in Node SSR environment without DOM globals and disposes inside effectScope', () => {
      expect(typeof window).toBe('undefined')
      expect(typeof document).toBe('undefined')

      const scope = effectScope()
      let marksLength = 0

      scope.run(() => {
        const listManager = new ClockDialList({ type: '24' }, createNaming())
        marksLength = listManager.marks.value.length
      })

      expect(marksLength).toBe(24)
      scope.stop()
    })
  })

  describe('disabledValues', () => {
    const getDisabled = (props: ClockDialProps) => new ClockDialList(props, createNaming())
      .marks.value
      .filter(item => item.disabled)
      .map(item => item.value)

    it('should disable the listed values only', () => {
      expect(getDisabled({ type: '12', disabledValues: [3, 12] })).toEqual([3, 12])
    })

    it('should disable values matched by a predicate together with min', () => {
      expect(getDisabled({ type: '12', min: 2, disabledValues: value => value > 10 })).toEqual([1, 11, 12])
    })
  })
})

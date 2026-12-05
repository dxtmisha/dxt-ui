// @vitest-environment node
import './testWarnings'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { type ConstrStyles, DesignName } from '@dxtmisha/functional'

import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { ClockDialArrows } from '../ClockDialArrows'
import { ClockDialList } from '../ClockDialList'
import { ClockDialValue } from '../ClockDialValue'
import type { ClockDialProps } from '../props'

describe('ClockDialArrows', () => {
  const createArrows = (
    props: ClockDialProps,
    initialValue?: number,
    namingName = 'd.clock-dial'
  ) => {
    const naming = new DesignName(namingName)
    const model = new ModelValueInclude<number>('value', undefined, undefined, ref(initialValue))
    const list = new ClockDialList(props, naming)
    const valueItem = new ClockDialValue(props, () => model)
    const arrows = new ClockDialArrows(naming, () => list, () => valueItem)

    return { arrows, list, model, valueItem }
  }

  describe('Selection arrow rotation (styleSelect)', () => {
    it.each([
      { type: '12', value: 6, expected: '180deg' },
      { type: '24', value: 14, expected: '420deg' },
      { type: '24', value: 0, expected: '0deg' },
      { type: 'minute', value: 15, expected: '90deg' },
      { type: 'minute', value: 0, expected: '0deg' },
      { type: 'second', value: 45, expected: '270deg' },
      { type: undefined, value: 30, expected: '180deg' }
    ] as const)(
      'calculates styleSelect=$expected for type=$type and value=$value',
      ({ type, value, expected }) => {
        const { arrows } = createArrows({ type }, value)

        expect(arrows.styleSelect).toEqual({
          '--d-clockDial-sys-arrowRotate': expected
        })
      }
    )

    it('returns empty styleSelect when value is unset, 0 in 12h mode, or in clock mode', () => {
      expect(createArrows({ type: '12' }, undefined).arrows.styleSelect).toEqual({})
      expect(createArrows({ type: '12' }, 0).arrows.styleSelect).toEqual({})
      expect(createArrows({ type: '12', clock: true }, 6).arrows.styleSelect).toEqual({})
    })

    it('exposes ConstrStyles return types for all rotation getters', () => {
      const { arrows } = createArrows({ type: '12', hour: 3, minute: 15, second: 30 }, 3)

      expectTypeOf(arrows.styleHour).toEqualTypeOf<ConstrStyles>()
      expectTypeOf(arrows.styleMinute).toEqualTypeOf<ConstrStyles>()
      expectTypeOf(arrows.styleSecond).toEqualTypeOf<ConstrStyles>()
      expectTypeOf(arrows.styleSelect).toEqualTypeOf<ConstrStyles>()
    })
  })

  describe('Clock hand rotations (styleHour, styleMinute, styleSecond)', () => {
    it('calculates styleHour with minute and second fractional adjustments', () => {
      const { arrows } = createArrows({ hour: 3, minute: 30, second: 30, type: '12' })
      const expectedHourDegrees = (360 / 12) * 3 + (360 / 12 / 60) * 30 + (360 / 12 / 3600) * 30

      expect(arrows.styleHour).toEqual({
        '--d-clockDial-sys-arrowRotate': `${expectedHourDegrees}deg`
      })
    })

    it('calculates styleHour with second adjustment when minute is omitted and supports 24h hours', () => {
      const withSecondOnly = createArrows({ hour: 15, second: 30, type: '24' })
      const expectedDegrees = (360 / 12) * 15 + (360 / 12 / 3600) * 30

      expect(withSecondOnly.arrows.styleHour).toEqual({
        '--d-clockDial-sys-arrowRotate': `${expectedDegrees}deg`
      })
    })

    it('calculates styleHour without minute/second when omitted and handles 0 correctly', () => {
      expect(createArrows({ hour: 0, type: '24' }).arrows.styleHour).toEqual({
        '--d-clockDial-sys-arrowRotate': '0deg'
      })
      expect(createArrows({ hour: 6, type: '12' }).arrows.styleHour).toEqual({
        '--d-clockDial-sys-arrowRotate': '180deg'
      })
    })

    it('calculates styleMinute with and without second adjustment', () => {
      const withSeconds = createArrows({ minute: 15, second: 30, type: '12' })
      const withoutSeconds = createArrows({ minute: 0, type: '12' })
      const expectedMinuteDegrees = (360 / 60) * 15 + (360 / 3600) * 30

      expect(withSeconds.arrows.styleMinute).toEqual({
        '--d-clockDial-sys-arrowRotate': `${expectedMinuteDegrees}deg`
      })
      expect(withoutSeconds.arrows.styleMinute).toEqual({
        '--d-clockDial-sys-arrowRotate': '0deg'
      })
    })

    it('calculates styleSecond rotation including 0 boundary', () => {
      expect(createArrows({ second: 45, type: '12' }).arrows.styleSecond).toEqual({
        '--d-clockDial-sys-arrowRotate': '270deg'
      })
      expect(createArrows({ second: 0, type: '12' }).arrows.styleSecond).toEqual({
        '--d-clockDial-sys-arrowRotate': '0deg'
      })
    })

    it('returns empty styles when hands are unset or NaN', () => {
      const emptyArrows = createArrows({ type: '12' }).arrows
      const nanArrows = createArrows({
        type: '12',
        hour: Number.NaN,
        minute: Number.NaN,
        second: Number.NaN
      }, Number.NaN).arrows

      expect(emptyArrows.styleHour).toEqual({})
      expect(emptyArrows.styleMinute).toEqual({})
      expect(emptyArrows.styleSecond).toEqual({})

      expect(nanArrows.styleHour).toEqual({})
      expect(nanArrows.styleMinute).toEqual({})
      expect(nanArrows.styleSecond).toEqual({})
      expect(nanArrows.styleSelect).toEqual({})
    })
  })

  describe('Reactivity, instance isolation, and SSR compatibility', () => {
    it('reacts to dynamic prop and model changes and isolates instances with distinct naming prefixes', () => {
      const propsFirst = reactive<ClockDialProps>({ type: '12', hour: 2, minute: 0 })
      const first = createArrows(propsFirst, 4, 'd1.clock-dial')
      const second = createArrows(
        Object.freeze({ type: 'minute', second: 10 }),
        20,
        'd2.clock-dial'
      )

      expect(first.arrows.styleHour).toEqual({ '--d1-clockDial-sys-arrowRotate': '60deg' })
      expect(first.arrows.styleSelect).toEqual({ '--d1-clockDial-sys-arrowRotate': '120deg' })
      expect(second.arrows.styleSecond).toEqual({ '--d2-clockDial-sys-arrowRotate': '60deg' })
      expect(second.arrows.styleSelect).toEqual({ '--d2-clockDial-sys-arrowRotate': '120deg' })

      propsFirst.hour = 5
      propsFirst.minute = 30
      first.model.set(8)

      expect(first.arrows.styleHour).toEqual({ '--d1-clockDial-sys-arrowRotate': '165deg' })
      expect(first.arrows.styleSelect).toEqual({ '--d1-clockDial-sys-arrowRotate': '240deg' })
      expect(second.arrows.styleSecond).toEqual({ '--d2-clockDial-sys-arrowRotate': '60deg' })
    })

    it('executes cleanly in Node SSR environment without DOM globals', () => {
      expect(typeof window).toBe('undefined')
      expect(typeof document).toBe('undefined')

      const scope = effectScope()
      let styleHour: ConstrStyles = {}

      scope.run(() => {
        const { arrows, model } = createArrows({ type: '24', hour: 12, minute: 0 })
        styleHour = arrows.styleHour
        model.destroy()
      })

      expect(styleHour).toEqual({ '--d-clockDial-sys-arrowRotate': '360deg' })
      scope.stop()
    })
  })
})

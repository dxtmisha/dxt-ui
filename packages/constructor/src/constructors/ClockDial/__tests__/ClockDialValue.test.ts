// @vitest-environment node
import './testWarnings'
import { beforeEach, describe, expect, expectTypeOf, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { GeoIntl, ServerStorage } from '@dxtmisha/functional'

import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { ClockDialValue } from '../ClockDialValue'
import type { ClockDialProps } from '../props'

describe('ClockDialValue', () => {
  beforeEach(() => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)
  })
  describe('Standard value and time getters', () => {
    it('returns hour, minute, second values, visibility flags, and formatted time text', () => {
      const model = new ModelValueInclude<number>('value', undefined, undefined, ref(5))
      const valueManager = new ClockDialValue({ hour: 5, minute: 30, second: 15 }, () => model)

      expect(valueManager.value).toBe(5)
      expect(valueManager.hour).toBe(5)
      expect(valueManager.minute).toBe(30)
      expect(valueManager.second).toBe(15)
      expect(valueManager.isSelectVisible()).toBe(true)
      expect(valueManager.isHourVisible()).toBe(true)
      expect(valueManager.isMinuteVisible()).toBe(true)
      expect(valueManager.isSecondVisible()).toBe(true)
      expect(valueManager.isTextVisible()).toBe(false)
      expect(valueManager.text).toBe(new GeoIntl().date(new Date(1970, 0, 1, 5, 30, 15), 'time'))
    })

    it('formats text in 24-hour mode without seconds when second is unset', () => {
      const model = new ModelValueInclude<number>('value', undefined, undefined, ref(5))
      const valueManager = new ClockDialValue({ type: '24', hour: 14, minute: 5 }, () => model)

      expect(valueManager.text).toBe(
        new GeoIntl().date(new Date(1970, 0, 1, 14, 5), 'hour-minute', undefined, true)
      )
    })

    it('checks isTextVisible based on clock and showTime props', () => {
      const model = new ModelValueInclude<number>('value', undefined, undefined, ref(5))
      const textClock = new ClockDialValue({ clock: true, showTime: true, hour: 10, minute: 15 }, () => model)
      const textNoClock = new ClockDialValue({ clock: false, showTime: true, hour: 10, minute: 15 }, () => model)
      const clockNoText = new ClockDialValue({ clock: true, showTime: false, hour: 10, minute: 15 }, () => model)

      expect(textClock.isTextVisible()).toBe(true)
      expect(textNoClock.isTextVisible()).toBe(false)
      expect(clockNoText.isTextVisible()).toBe(false)
    })

    it('exposes accurate TypeScript return types for all getters and methods', () => {
      const model = new ModelValueInclude<number>('value', undefined, undefined, ref(5))
      const valueManager = new ClockDialValue({ hour: 5, minute: 30, second: 15 }, () => model)

      expectTypeOf(valueManager.hour).toEqualTypeOf<number>()
      expectTypeOf(valueManager.minute).toEqualTypeOf<number>()
      expectTypeOf(valueManager.second).toEqualTypeOf<number>()
      expectTypeOf(valueManager.text).toEqualTypeOf<string>()
      expectTypeOf(valueManager.value).toEqualTypeOf<number>()
      expectTypeOf(valueManager.isArrowSelectVisible()).toEqualTypeOf<boolean>()
      expectTypeOf(valueManager.isHourVisible()).toEqualTypeOf<boolean>()
      expectTypeOf(valueManager.isMinuteVisible()).toEqualTypeOf<boolean>()
      expectTypeOf(valueManager.isSecondVisible()).toEqualTypeOf<boolean>()
      expectTypeOf(valueManager.isSelectVisible()).toEqualTypeOf<boolean>()
      expectTypeOf(valueManager.isTextVisible()).toEqualTypeOf<boolean>()
      expectTypeOf(valueManager.set(1)).toEqualTypeOf<void>()
    })
  })

  describe('Boundary values, zero/nullish traps, and NaN handling', () => {
    it('handles unset props and undefined model cleanly with 0 fallbacks', () => {
      const model = new ModelValueInclude<number>('value', undefined, undefined, ref(undefined))
      const valueManager = new ClockDialValue({}, () => model)

      expect(valueManager.value).toBe(0)
      expect(valueManager.hour).toBe(0)
      expect(valueManager.minute).toBe(0)
      expect(valueManager.second).toBe(0)
      expect(valueManager.isSelectVisible()).toBe(false)
      expect(valueManager.isArrowSelectVisible()).toBe(false)
      expect(valueManager.isHourVisible()).toBe(false)
      expect(valueManager.isMinuteVisible()).toBe(false)
      expect(valueManager.isSecondVisible()).toBe(false)
      expect(valueManager.isTextVisible()).toBe(false)
      expect(valueManager.text).toBe(new GeoIntl().date(new Date(1970, 0, 1, 0, 0), 'hour-minute'))
    })

    it('treats numeric 0 as a valid value for model and hands', () => {
      const model = new ModelValueInclude<number>('value', undefined, undefined, ref(0))
      const valueManager = new ClockDialValue({ type: 'minute', hour: 0, minute: 0, second: 0 }, () => model)

      expect(valueManager.value).toBe(0)
      expect(valueManager.hour).toBe(0)
      expect(valueManager.minute).toBe(0)
      expect(valueManager.second).toBe(0)
      expect(valueManager.isSelectVisible()).toBe(true)
      expect(valueManager.isArrowSelectVisible()).toBe(true)
      expect(valueManager.isHourVisible()).toBe(true)
      expect(valueManager.isMinuteVisible()).toBe(true)
      expect(valueManager.isSecondVisible()).toBe(true)
    })

    it.each([
      { type: '12', value: 0, expected: false },
      { type: '12', value: 3, expected: true },
      { type: '24', value: 0, expected: true },
      { type: 'minute', value: 0, expected: true },
      { type: 'second', value: 0, expected: true },
      { type: undefined, value: 0, expected: true }
    ] as const)(
      'evaluates isArrowSelectVisible as $expected for type=$type and value=$value',
      ({ type, value, expected }) => {
        const model = new ModelValueInclude<number>('value', undefined, undefined, ref(value))
        const valueManager = new ClockDialValue({ type }, () => model)

        expect(valueManager.isSelectVisible()).toBe(true)
        expect(valueManager.isArrowSelectVisible()).toBe(expected)
      }
    )

    it('hides selection and arrowSelect when clock mode is active', () => {
      const model = new ModelValueInclude<number>('value', undefined, undefined, ref(5))
      const valueManager = new ClockDialValue({ clock: true, hour: 5, minute: 30 }, () => model)

      expect(valueManager.isSelectVisible()).toBe(false)
      expect(valueManager.isArrowSelectVisible()).toBe(false)
      expect(valueManager.isHourVisible()).toBe(true)
      expect(valueManager.isMinuteVisible()).toBe(true)
    })

    it('safely handles NaN and Infinity values without producing Invalid Date or broken hand visibility', () => {
      const nanModel = new ModelValueInclude<number>('value', undefined, undefined, ref(Number.NaN))
      const nanManager = new ClockDialValue(
        { hour: Number.NaN, minute: Number.NaN, second: Number.NaN },
        () => nanModel
      )

      expect(nanManager.hour).toBe(0)
      expect(nanManager.minute).toBe(0)
      expect(nanManager.second).toBe(0)
      expect(nanManager.value).toBe(0)
      expect(nanManager.isHourVisible()).toBe(false)
      expect(nanManager.isMinuteVisible()).toBe(false)
      expect(nanManager.isSecondVisible()).toBe(false)
      expect(nanManager.isSelectVisible()).toBe(false)
      expect(nanManager.isArrowSelectVisible()).toBe(false)
      expect(nanManager.text).not.toBe('Invalid Date')

      const infinityModel = new ModelValueInclude<number>('value', undefined, undefined, ref(Number.POSITIVE_INFINITY))
      const infinityManager = new ClockDialValue({}, () => infinityModel)
      expect(infinityManager.value).toBe(0)
    })
  })

  describe('Model mutation, reactivity, instance isolation, and SSR compatibility', () => {
    it('updates model value via set method including clearing to undefined', () => {
      const model = new ModelValueInclude<number>('value', undefined, undefined, ref(4))
      const valueManager = new ClockDialValue({}, () => model)

      expect(valueManager.value).toBe(4)

      valueManager.set(9)
      expect(valueManager.value).toBe(9)
      expect(model.get()).toBe(9)

      valueManager.set(0)
      expect(valueManager.value).toBe(0)
      expect(model.get()).toBe(0)

      valueManager.set(undefined)
      expect(valueManager.value).toBe(0)
      expect(model.get()).toBeUndefined()
    })

    it('reacts to dynamic reactive prop updates without mutating frozen props or leaking across instances', () => {
      const propsFirst = reactive<ClockDialProps>({ type: '12', hour: 4, minute: 15 })
      const propsSecond: ClockDialProps = Object.freeze({ type: '24', hour: 20, minute: 45, clock: true, showTime: true })

      const modelFirst = new ModelValueInclude<number>('value', undefined, undefined, ref(4))
      const modelSecond = new ModelValueInclude<number>('value', undefined, undefined, ref(18))

      const managerFirst = new ClockDialValue(propsFirst, () => modelFirst)
      const managerSecond = new ClockDialValue(propsSecond, () => modelSecond)

      expect(managerFirst.hour).toBe(4)
      expect(managerFirst.isTextVisible()).toBe(false)
      expect(managerSecond.hour).toBe(20)
      expect(managerSecond.isTextVisible()).toBe(true)
      expect(managerSecond.isSelectVisible()).toBe(false)

      propsFirst.hour = 9
      propsFirst.clock = true
      propsFirst.showTime = true

      expect(managerFirst.hour).toBe(9)
      expect(managerFirst.isTextVisible()).toBe(true)
      expect(managerFirst.isSelectVisible()).toBe(false)
      expect(managerSecond.hour).toBe(20)
    })

    it('operates deterministically in Node SSR environment with ServerStorage and effectScope teardown', () => {
      expect(typeof window).toBe('undefined')
      expect(typeof document).toBe('undefined')

      const storage: Record<string, unknown> = {}
      ServerStorage.init(() => storage)

      const scope = effectScope()
      let formattedText = ''

      scope.run(() => {
        const model = new ModelValueInclude<number>('value', undefined, undefined, ref(14))
        const valueManager = new ClockDialValue({ type: '24', hour: 14, minute: 30 }, () => model)
        formattedText = valueManager.text
        model.destroy()
      })

      expect(formattedText).toBe(
        new GeoIntl().date(new Date(1970, 0, 1, 14, 30), 'hour-minute', undefined, true)
      )
      scope.stop()
    })
  })
})

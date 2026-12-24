import { describe, it, expect, expectTypeOf, vi, beforeEach } from 'vitest'
import { computed, ref } from 'vue'
import { MaskEmit } from '../MaskEmit'
import type { MaskValidation } from '../MaskValidation'
import type { ConstrEmit } from '@dxtmisha/functional'
import type { FieldValidationItem } from '../../../types/fieldTypes'
import type { MaskEmits } from '../types'

const createHarness = (
  options: {
    validation?: FieldValidationItem
    withEmits?: boolean
  } = {}
) => {
  const validationItem = ref<FieldValidationItem>(
    options.validation ?? {
      status: true,
      value: '123',
      isFull: true
    }
  )

  const validationMock = {
    item: computed(() => validationItem.value)
  } as unknown as MaskValidation

  const emitsSpy = vi.fn()
  const emits = options.withEmits === false
    ? undefined
    : (emitsSpy as unknown as ConstrEmit<MaskEmits>)

  const instance = new MaskEmit(() => validationMock, emits)

  return {
    instance,
    validationItem,
    emitsSpy
  }
}

describe('MaskEmit', () => {
  let harness: ReturnType<typeof createHarness>

  beforeEach(() => {
    harness = createHarness()
  })

  it('should determine isValue correctly for current, deferred, and explicit event types', () => {
    expect(harness.instance.isValue()).toBe(false)
    expect(harness.instance.isValue('input')).toBe(true)
    expect(harness.instance.isValue('change')).toBe(true)
    expect(harness.instance.isValue('blur')).toBe(false)

    harness.instance.setType('focus')
    expect(harness.instance.isValue()).toBe(false)

    harness.instance.setType('input')
    expect(harness.instance.isValue()).toBe(true)

    harness.instance.setType('change')
    expect(harness.instance.isValue()).toBe(true)
  })

  it('should emit input and inputLite events on go() and avoid duplicate emission on repeated go()', () => {
    const inputEvent = new Event('input')

    expect(harness.instance.set('input', inputEvent).go()).toBe(harness.instance)

    expect(harness.emitsSpy).toHaveBeenCalledTimes(2)
    expect(harness.emitsSpy).toHaveBeenNthCalledWith(1, 'input', inputEvent, {
      status: true,
      value: '123',
      isFull: true
    })
    expect(harness.emitsSpy).toHaveBeenNthCalledWith(2, 'inputLite', {
      status: true,
      value: '123',
      isFull: true
    })

    harness.instance.go()
    expect(harness.emitsSpy).toHaveBeenCalledTimes(2)
  })

  it('should emit change and changeLite events on go() reusing last value event even after keyup', () => {
    const inputEvent = new Event('input')
    const keyupEvent = new Event('keyup')
    harness.instance.set('input', inputEvent).go()
    harness.instance.set('keyup', keyupEvent).go()
    harness.emitsSpy.mockClear()

    harness.instance.setType('change').go()

    expect(harness.emitsSpy).toHaveBeenCalledTimes(2)
    expect(harness.emitsSpy).toHaveBeenNthCalledWith(1, 'change', inputEvent, {
      status: true,
      value: '123',
      isFull: true
    })
    expect(harness.emitsSpy).toHaveBeenNthCalledWith(2, 'changeLite', {
      status: true,
      value: '123',
      isFull: true
    })
  })

  it('should emit non-value events without validation data', () => {
    const blurEvent = new Event('blur')
    harness.instance.set('blur', blurEvent).go()

    expect(harness.emitsSpy).toHaveBeenCalledTimes(1)
    expect(harness.emitsSpy).toHaveBeenCalledWith('blur', blurEvent)
  })

  it('should preserve deferred input and change emissions across intermediate non-value events', () => {
    const inputEvent = new Event('beforeinput')
    const keyupEvent = new Event('keyup')

    harness.instance.set('input', inputEvent)
    harness.instance.set('keyup', keyupEvent).go()
    harness.instance.go()

    expect(harness.emitsSpy).toHaveBeenNthCalledWith(1, 'keyup', keyupEvent)
    expect(harness.emitsSpy).toHaveBeenNthCalledWith(2, 'input', inputEvent, {
      status: true,
      value: '123',
      isFull: true
    })
    expect(harness.emitsSpy).toHaveBeenNthCalledWith(3, 'inputLite', {
      status: true,
      value: '123',
      isFull: true
    })
  })

  it('should reset type, event, and deferred state via reset(), resetType(), and resetEvent()', () => {
    const inputEvent = new Event('input')

    expect(harness.instance.set('input', inputEvent).reset()).toBe(harness.instance)
    harness.instance.go()
    expect(harness.emitsSpy).not.toHaveBeenCalled()

    expect(harness.instance.set('input', inputEvent).resetType()).toBe(harness.instance)
    expect(harness.instance.isValue()).toBe(false)
    harness.instance.go()
    expect(harness.emitsSpy).not.toHaveBeenCalled()

    expect(harness.instance.set('input', inputEvent).resetEvent()).toBe(harness.instance)
    harness.instance.go()
    expect(harness.emitsSpy).not.toHaveBeenCalled()
  })

  it('should do nothing when event is missing or emits callback is undefined', () => {
    harness.instance.setType('input').go()
    expect(harness.emitsSpy).not.toHaveBeenCalled()

    const noEmitsHarness = createHarness({ withEmits: false })
    expect(() => noEmitsHarness.instance.set('input', new Event('input')).go()).not.toThrow()
  })

  it('should keep state isolated across separate instances', () => {
    const first = createHarness()
    const second = createHarness()

    first.instance.set('input', new Event('input'))

    expect(first.instance.isValue()).toBe(true)
    expect(second.instance.isValue()).toBe(false)

    second.instance.go()
    expect(second.emitsSpy).not.toHaveBeenCalled()
  })

  it('should track empty and partial incomplete emissions and honor allowPartialEcho', () => {
    // Non-empty incomplete value (e.g. number-format '0.23' or '0') skips undefined echoes but not explicit ''
    harness.validationItem.value = { status: true, value: '0.23', isFull: false }
    harness.instance.set('input', new Event('input')).go()
    expect(harness.instance.consumeIncomplete(false)).toBe(false)

    harness.instance.set('input', new Event('input')).go()
    expect(harness.instance.consumeIncomplete(true)).toBe(true)
    expect(harness.instance.consumeIncomplete(true)).toBe(false)

    // Empty incomplete value (e.g. fullOnly: true) skips both undefined and explicit '' echoes once
    harness.validationItem.value = { status: true, value: '', isFull: false }
    harness.instance.set('input', new Event('input')).go()
    expect(harness.instance.consumeIncomplete(false)).toBe(true)
    expect(harness.instance.consumeIncomplete(true)).toBe(false)

    harness.instance.set('change', new Event('change')).go()
    harness.instance.resetIncomplete()
    expect(harness.instance.consumeIncomplete()).toBe(false)

    harness.instance.set('input', new Event('input')).go()
    harness.instance.set('reset', new Event('reset')).go()
    expect(harness.instance.consumeIncomplete()).toBe(false)

    harness.instance.set('input', new Event('input')).go()
    harness.validationItem.value = { status: true, value: '1.23', isFull: true }
    harness.instance.set('input', new Event('input')).go()
    expect(harness.instance.consumeIncomplete()).toBe(false)

    // Imperative reset clears stale deferred input/change event so subsequent go() does not re-emit it
    harness.emitsSpy.mockClear()
    harness.validationItem.value = { status: true, value: '', isFull: false }
    harness.instance.set('input', new Event('input'))
    harness.instance.set('reset', new Event('reset')).go()
    harness.instance.go()
    expect(harness.emitsSpy).toHaveBeenCalledTimes(1)
    expect(harness.emitsSpy).toHaveBeenCalledWith('reset', expect.any(Event))
    expect(harness.instance.consumeIncomplete()).toBe(false)

    // setType('change') must not overwrite a pending deferred 'input'
    harness.emitsSpy.mockClear()
    const deferredInput = new Event('beforeinput')
    harness.instance.set('input', deferredInput)
    harness.instance.setType('change')
    expect(harness.instance.isValue()).toBe(true)
    harness.instance.reset()
  })

  it('should match public TypeScript method signatures', () => {
    expectTypeOf(harness.instance.set).returns.toEqualTypeOf<MaskEmit>()
    expectTypeOf(harness.instance.isValue).returns.toEqualTypeOf<boolean>()
    expectTypeOf(harness.instance.setEvent).returns.toEqualTypeOf<MaskEmit>()
    expectTypeOf(harness.instance.setType).returns.toEqualTypeOf<MaskEmit>()
    expectTypeOf(harness.instance.reset).returns.toEqualTypeOf<MaskEmit>()
    expectTypeOf(harness.instance.resetEvent).returns.toEqualTypeOf<MaskEmit>()
    expectTypeOf(harness.instance.resetIncomplete).returns.toEqualTypeOf<MaskEmit>()
    expectTypeOf(harness.instance.resetType).returns.toEqualTypeOf<MaskEmit>()
    expectTypeOf(harness.instance.consumeIncomplete).returns.toEqualTypeOf<boolean>()
    expectTypeOf(harness.instance.go).returns.toEqualTypeOf<MaskEmit>()
  })
})

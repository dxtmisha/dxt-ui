// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, effectScope, nextTick, reactive } from 'vue'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { QuantityState } from '../QuantityState'
import type { QuantityProps } from '../props'

const createState = (initialProps: Partial<QuantityProps> = {}) => {
  const scope = effectScope()
  const props = reactive<QuantityProps>({
    min: 0,
    step: 1,
    removable: true,
    ...initialProps
  })
  const emits = vi.fn()

  const result = scope.run(() => {
    const enabled = new EnabledInclude(props)
    const model = new ModelValueInclude<number>(
      'value',
      emits,
      undefined,
      computed(() => QuantityState.toModelValue(props.modelValue ?? props.value)),
      () => props.readonly
    )
    const state = new QuantityState(
      props,
      () => enabled,
      () => model,
      emits
    )

    return { props, emits, enabled, model, state }
  })!

  return { scope, ...result }
}

describe('QuantityState', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
  })

  it('parses external values and computes decimal precision safely', () => {
    expect(QuantityState.toModelValue(undefined)).toBeUndefined()
    expect(QuantityState.toModelValue('')).toBeUndefined()
    expect(QuantityState.toModelValue('not-a-number')).toBeUndefined()
    expect(QuantityState.toModelValue(-5)).toBe(0)
    expect(QuantityState.toModelValue('2.5')).toBe(2.5)

    expect(QuantityState.getPrecision(1)).toBe(0)
    expect(QuantityState.getPrecision(0.5)).toBe(1)
    expect(QuantityState.getPrecision(0.25)).toBe(2)
    expect(QuantityState.getPrecision(1e-3)).toBe(3)
    expect(QuantityState.getPrecision(Number.NaN)).toBe(0)

    expect(QuantityState.roundToPrecision(0.1 + 0.2, 1)).toBe(0.3)
    expect(QuantityState.roundToPrecision(0.3 - 0.1, 1)).toBe(0.2)
    expect(QuantityState.roundToPrecision(-0, 0)).toBe(0)
  })

  it('starts collapsed at 0, adds initial step, increments, decrements and removes at threshold', () => {
    const { scope, state, emits } = createState({ value: 0 })
    scopes.push(scope)

    expect(state.getValue()).toBe(0)
    expect(state.isActive()).toBe(false)
    expect(state.isCollapsed()).toBe(true)
    expect(state.isAtRemoveThreshold()).toBe(false)
    expect(state.isDecrementDisabled()).toBe(true)

    expect(state.add()).toBe(1)
    expect(state.getValue()).toBe(1)
    expect(state.isActive()).toBe(true)
    expect(state.isCollapsed()).toBe(false)
    expect(state.isAtRemoveThreshold()).toBe(true)
    expect(emits).toHaveBeenCalledWith('add', 1, { value: 1, previous: 0, source: 'add' })
    expect(emits).toHaveBeenCalledWith('change', 1, { value: 1, previous: 0, source: 'add' })

    expect(state.increment()).toBe(2)
    expect(state.isAtRemoveThreshold()).toBe(false)
    expect(emits).toHaveBeenCalledWith('increment', 2, { value: 2, previous: 1, source: 'increment' })

    expect(state.decrement()).toBe(1)
    expect(state.isAtRemoveThreshold()).toBe(true)
    expect(emits).toHaveBeenCalledWith('decrement', 1, { value: 1, previous: 2, source: 'decrement' })

    expect(state.decrement()).toBe(0)
    expect(state.isCollapsed()).toBe(true)
    expect(emits).toHaveBeenCalledWith('remove', 0, { value: 0, previous: 1, source: 'remove' })
  })

  it('handles weighted decimal items with minimum order weight and no floating-point drift', () => {
    const { scope, state, emits } = createState({ value: 0, min: 0.5, step: 0.1, max: 0.8 })
    scopes.push(scope)

    expect(state.add()).toBe(0.5)
    expect(state.isAtRemoveThreshold()).toBe(true)

    expect(state.increment()).toBe(0.6)
    expect(state.isAtRemoveThreshold()).toBe(false)

    expect(state.increment()).toBe(0.7)
    expect(state.increment()).toBe(0.8)
    expect(state.isIncrementDisabled()).toBe(true)
    expect(state.increment()).toBe(0.8)

    expect(state.decrement()).toBe(0.7)
    expect(state.decrement()).toBe(0.6)
    expect(state.decrement()).toBe(0.5)
    expect(state.isAtRemoveThreshold()).toBe(true)

    expect(state.decrement()).toBe(0)
    expect(emits).toHaveBeenCalledWith('remove', 0, { value: 0, previous: 0.5, source: 'remove' })
  })

  it('stops at min and disables decrement when removable is false', () => {
    const { scope, state, emits } = createState({ value: 2, min: 1, step: 1, removable: false })
    scopes.push(scope)

    expect(state.isRemovable()).toBe(false)
    expect(state.isAtRemoveThreshold()).toBe(false)

    expect(state.decrement()).toBe(1)
    expect(state.isAtRemoveThreshold()).toBe(false)
    expect(state.isDecrementDisabled()).toBe(true)

    emits.mockClear()
    expect(state.decrement()).toBe(1)
    expect(state.remove()).toBe(1)
    expect(emits).not.toHaveBeenCalled()
  })

  it('respects alwaysOpen, max=0, disabled and readonly states', () => {
    const { scope, props, state, emits } = createState({ value: 0, alwaysOpen: true })
    scopes.push(scope)

    expect(state.isCollapsed()).toBe(false)
    expect(state.isDecrementDisabled()).toBe(true)

    props.max = 0
    expect(state.isAddDisabled()).toBe(true)
    expect(state.isIncrementDisabled()).toBe(true)
    expect(state.add()).toBe(0)

    props.max = 5
    props.disabled = true
    expect(state.isLocked()).toBe(true)
    expect(state.add()).toBe(0)
    expect(state.increment()).toBe(0)

    props.disabled = false
    props.readonly = true
    expect(state.isLocked()).toBe(true)
    expect(state.increment()).toBe(0)
    expect(emits).not.toHaveBeenCalled()
  })

  it('parses, clamps, commits and cancels manual editable drafts', () => {
    const { scope, state, emits } = createState({ value: 2, min: 0.5, max: 10, step: 0.5 })
    scopes.push(scope)

    state.setDraft('3,25')
    expect(state.getInputValue()).toBe('3,25')
    expect(state.commitDraft()).toBe(3.25)
    expect(state.getInputValue()).toBe('3.25')

    state.setDraft('999')
    expect(state.commitDraft()).toBe(10)

    state.setDraft('not-valid')
    expect(state.commitDraft()).toBe(10)

    state.setDraft('5')
    state.cancelDraft()
    expect(state.getInputValue()).toBe('10')

    state.setDraft('')
    expect(state.commitDraft()).toBe(0)
    expect(emits).toHaveBeenCalledWith('remove', 0, { value: 0, previous: 10, source: 'input' })
  })

  it('clamps intermediate decrement above min to min before removing on the next step', () => {
    const { scope, state } = createState({ value: 0.55, min: 0.5, step: 0.1, removable: true })
    scopes.push(scope)

    expect(state.isAtRemoveThreshold()).toBe(false)
    expect(state.decrement()).toBe(0.5)
    expect(state.isAtRemoveThreshold()).toBe(true)
    expect(state.decrement()).toBe(0)
  })

  it('derives fraction digits, decimal flag and mobile inputMode from step, min, value and override', async () => {
    const { scope, props, state } = createState({ value: 2, min: 0, step: 1 })
    scopes.push(scope)

    expect(state.getFraction()).toBe(0)
    expect(state.getMaskFraction()).toBe(0)
    expect(state.isDecimal()).toBe(false)
    expect(state.getInputMode()).toBe('numeric')

    props.step = 0.25
    expect(state.getFraction()).toBe(2)
    expect(state.getMaskFraction()).toBe(2)
    expect(state.isDecimal()).toBe(true)
    expect(state.getInputMode()).toBe('decimal')

    props.step = 1
    props.min = 0.5
    expect(state.getFraction()).toBe(1)
    expect(state.isDecimal()).toBe(true)
    expect(state.getInputMode()).toBe('decimal')

    props.min = 0
    props.value = 1.25
    await nextTick()
    expect(state.getFraction()).toBe(0)
    expect(state.getMaskFraction()).toBe(2)
    expect(state.isDecimal()).toBe(true)
    expect(state.getInputMode()).toBe('decimal')

    props.inputMode = 'tel'
    expect(state.getInputMode()).toBe('tel')
  })
})

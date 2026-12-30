// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, effectScope, nextTick, reactive } from 'vue'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { SelectionCardState } from '../SelectionCardState'
import type { SelectionCardValue } from '../basicTypes'
import type { SelectionCardProps } from '../props'

const createState = (initialProps: Partial<SelectionCardProps> = {}) => {
  const scope = effectScope()
  const props = reactive<SelectionCardProps>({
    modelValue: undefined,
    value: undefined,
    ...initialProps
  })
  const emits = vi.fn()

  const result = scope.run(() => {
    const enabled = new EnabledInclude(props)
    const model = new ModelValueInclude<boolean>(
      'value',
      emits,
      undefined,
      computed(() => {
        const raw = props.modelValue ?? props.value
        return raw !== undefined ? Boolean(raw) : undefined
      }),
      () => props.readonly
    )
    const modelSelected = new ModelValueInclude<SelectionCardValue>(
      'selected',
      emits,
      undefined,
      computed(() => props.modelSelected ?? props.selected),
      () => props.readonly
    )
    const state = new SelectionCardState(
      props,
      () => enabled,
      () => model,
      () => modelSelected,
      emits
    )

    return { props, emits, enabled, model, modelSelected, state }
  })!

  return { scope, ...result }
}

describe('SelectionCardState', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
  })

  it('handles standalone boolean mode: init, toggle, reactive prop sync and change payload', async () => {
    const { scope, props, state, emits } = createState()
    scopes.push(scope)

    expect(state.isGroup()).toBe(false)
    expect(state.isMultiple()).toBe(true)
    expect(state.isSelected()).toBe(false)

    expect(state.toggle()).toBe(true)
    expect(state.isSelected()).toBe(true)
    expect(emits).toHaveBeenCalledWith('change', true, {
      selected: true,
      value: true,
      valueVariant: undefined
    })

    await nextTick()
    expect(emits).toHaveBeenCalledWith('update:value', true)
    expect(emits).toHaveBeenCalledWith('update:modelValue', true)

    emits.mockClear()
    expect(state.toggle()).toBe(false)
    expect(state.isSelected()).toBe(false)
    expect(emits).toHaveBeenCalledWith('change', false, {
      selected: false,
      value: false,
      valueVariant: undefined
    })

    props.modelValue = true
    await nextTick()
    expect(state.isSelected()).toBe(true)
  })

  it('resolves standalone :value="true" when modelValue is undefined', () => {
    const { scope, state } = createState({ modelValue: undefined, value: true })
    scopes.push(scope)

    expect(state.isSelected()).toBe(true)
    expect(state.toggle()).toBe(false)
    expect(state.isSelected()).toBe(false)
  })

  it('handles single radio group mode and avoids re-emitting when already selected', async () => {
    const { scope, props, state, emits } = createState({
      valueVariant: 'courier',
      selected: 'pickup'
    })
    scopes.push(scope)

    expect(state.isGroup()).toBe(true)
    expect(state.isMultiple()).toBe(false)
    expect(state.getSelectedValue()).toBe('pickup')
    expect(state.isSelected()).toBe(false)

    expect(state.toggle()).toBe(true)
    expect(state.isSelected()).toBe(true)
    expect(state.getSelectedValue()).toBe('courier')
    expect(emits).toHaveBeenCalledWith('change', true, {
      selected: true,
      value: 'courier',
      valueVariant: 'courier'
    })

    await nextTick()
    expect(emits).toHaveBeenCalledWith('update:selected', 'courier')
    expect(emits).toHaveBeenCalledWith('update:modelSelected', 'courier')

    // Re-toggling an already selected radio card stays true with zero events
    emits.mockClear()
    expect(state.toggle()).toBe(true)
    expect(emits).not.toHaveBeenCalled()

    // External parent switch updates selected state
    props.selected = 'express'
    await nextTick()
    expect(state.isSelected()).toBe(false)
  })

  it('distinguishes falsy valueVariant 0, string "0", and empty string in radio group mode', () => {
    const zeroNumber = createState({ valueVariant: 0, selected: 0 })
    const zeroMismatch = createState({ valueVariant: 0, selected: '0' })
    const zeroString = createState({ valueVariant: '0', selected: '0' })
    const emptyString = createState({ valueVariant: '', selected: '' })
    scopes.push(zeroNumber.scope, zeroMismatch.scope, zeroString.scope, emptyString.scope)

    expect(zeroNumber.state.isGroup()).toBe(true)
    expect(zeroNumber.state.isMultiple()).toBe(false)
    expect(zeroNumber.state.isSelected()).toBe(true)
    expect(zeroNumber.state.getSelectedValue()).toBe(0)

    expect(zeroMismatch.state.isSelected()).toBe(false)
    expect(zeroMismatch.state.toggle()).toBe(true)
    expect(zeroMismatch.state.getSelectedValue()).toBe(0)
    expect(zeroMismatch.emits).toHaveBeenCalledWith('change', true, {
      selected: true,
      value: 0,
      valueVariant: 0
    })

    expect(zeroString.state.isSelected()).toBe(true)
    expect(emptyString.state.isGroup()).toBe(true)
    expect(emptyString.state.isSelected()).toBe(true)
  })

  it('handles multi-select checkbox group immutably including falsy variants and duplicates', async () => {
    const initialList: (string | number)[] = ['gift', 0]
    const { scope, props, state, emits } = createState({
      multiple: true,
      valueVariant: 0,
      selected: initialList
    })
    scopes.push(scope)

    expect(state.isGroup()).toBe(true)
    expect(state.isMultiple()).toBe(true)
    expect(state.isSelected()).toBe(true)

    // Deselect numeric 0 without mutating original array
    expect(state.toggle()).toBe(false)
    expect(initialList).toEqual(['gift', 0])
    expect(state.isSelected()).toBe(false)
    expect(state.getSelectedValue()).toEqual(['gift'])
    expect(emits).toHaveBeenCalledWith('change', false, {
      selected: false,
      value: ['gift'],
      valueVariant: 0
    })

    // Re-select numeric 0
    expect(state.toggle()).toBe(true)
    expect(state.getSelectedValue()).toEqual(['gift', 0])

    // Duplicate entries in external array are all removed on deselect
    props.selected = [0, 'gift', 0]
    await nextTick()
    expect(state.isSelected()).toBe(true)
    expect(state.toggle()).toBe(false)
    expect(state.isSelected()).toBe(false)
    expect(state.getSelectedValue()).toEqual(['gift'])

    // Non-array selected value falls back safely to empty list
    props.selected = '0'
    await nextTick()
    expect(state.isSelected()).toBe(false)
    expect(state.toggle()).toBe(true)
    expect(state.getSelectedValue()).toEqual([0])
  })

  it('blocks toggle mutations and change emissions when disabled or readonly across all modes', () => {
    const disabledStandalone = createState({ value: false, disabled: true })
    const readonlyStandalone = createState({ value: true, readonly: true })
    const disabledRadio = createState({ valueVariant: 'a', selected: 'b', disabled: true })
    const readonlyMultiple = createState({
      multiple: true,
      valueVariant: 'gift',
      selected: ['gift'],
      readonly: true
    })
    scopes.push(
      disabledStandalone.scope,
      readonlyStandalone.scope,
      disabledRadio.scope,
      readonlyMultiple.scope
    )

    expect(disabledStandalone.state.toggle()).toBe(false)
    expect(disabledStandalone.emits).not.toHaveBeenCalled()

    expect(readonlyStandalone.state.toggle()).toBe(true)
    expect(readonlyStandalone.emits).not.toHaveBeenCalled()

    expect(disabledRadio.state.toggle()).toBe(false)
    expect(disabledRadio.state.getSelectedValue()).toBe('b')
    expect(disabledRadio.emits).not.toHaveBeenCalled()

    expect(readonlyMultiple.state.toggle()).toBe(true)
    expect(readonlyMultiple.state.getSelectedValue()).toEqual(['gift'])
    expect(readonlyMultiple.emits).not.toHaveBeenCalled()
  })
})

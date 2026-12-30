// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, effectScope, reactive } from 'vue'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { SwatchState } from '../SwatchState'
import type { SwatchItem, SwatchValue } from '../basicTypes'
import type { SwatchProps } from '../props'

const defaultItems: SwatchItem[] = [
  { value: 'forest', label: 'Forest Green', color: '#2e6f40' },
  { value: 'cream', label: 'Cream', color: '#f5f0e6' },
  { value: 'navy', label: 'Navy', color: '#1b365d', outOfStock: true },
  { value: 'black', label: 'Black', color: '#111111', disabled: true }
]

const createState = (initialProps: Partial<SwatchProps> = {}) => {
  const scope = effectScope()
  const props = reactive<SwatchProps>({
    items: defaultItems,
    ...initialProps
  })
  const emits = vi.fn()

  const result = scope.run(() => {
    const enabled = new EnabledInclude(props)
    const model = new ModelValueInclude<SwatchValue>(
      'value',
      emits,
      undefined,
      computed(() => props.modelValue ?? props.value),
      () => props.readonly
    )
    const state = new SwatchState(
      props,
      () => enabled,
      () => model,
      emits
    )

    return { props, emits, enabled, model, state }
  })!

  return { scope, ...result }
}

describe('SwatchState', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
  })

  it('handles single selection, ignores repeated clicks when allowEmpty is false, and supports deselect when allowEmpty is true', () => {
    const { scope, props, state, emits } = createState({ value: 'forest' })
    scopes.push(scope)

    expect(state.getValue()).toBe('forest')
    expect(state.isSelected('forest')).toBe(true)
    expect(state.isSelected('cream')).toBe(false)
    expect(state.getSelectedLabel()).toBe('Forest Green')

    // Re-selecting the active item without allowEmpty is a no-op
    expect(state.select('forest')).toBe('forest')
    expect(emits).not.toHaveBeenCalled()

    // Switching to another valid item updates model and emits change
    expect(state.select('cream')).toBe('cream')
    expect(state.getValue()).toBe('cream')
    expect(state.isSelected('cream')).toBe(true)
    expect(state.getSelectedLabel()).toBe('Cream')
    expect(emits).toHaveBeenCalledWith('change', 'cream', {
      value: 'cream',
      item: defaultItems[1],
      selected: true
    })

    // Selecting unknown value returns current value without emitting
    emits.mockClear()
    expect(state.select('unknown')).toBe('cream')
    expect(emits).not.toHaveBeenCalled()

    // Enabling allowEmpty allows deselecting back to undefined without resurrecting props.value
    props.allowEmpty = true
    expect(state.select('cream')).toBeUndefined()
    expect(state.getValue()).toBeUndefined()
    expect(state.isSelected('cream')).toBe(false)
    expect(state.getSelectedItems()).toEqual([])
    expect(state.getSelectedLabel()).toBe('')
    expect(emits).toHaveBeenCalledWith('change', undefined, {
      value: undefined,
      item: defaultItems[1],
      selected: false
    })
  })

  it('handles multiple selection without mutating caller arrays and joins selected labels in item order', () => {
    const initialSelection = ['cream']
    const { scope, state, emits } = createState({
      multiple: true,
      value: initialSelection
    })
    scopes.push(scope)

    expect(state.isSelected('cream')).toBe(true)
    expect(state.isSelected('forest')).toBe(false)
    expect(state.getSelectedLabel()).toBe('Cream')

    // Add 'forest' -> caller's original array must remain untouched
    expect(state.select('forest')).toEqual(['cream', 'forest'])
    expect(initialSelection).toEqual(['cream'])
    expect(state.isSelected('forest')).toBe(true)
    expect(state.getSelectedItems().map(entry => entry.value)).toEqual(['forest', 'cream'])
    expect(state.getSelectedLabel()).toBe('Forest Green, Cream')
    expect(emits).toHaveBeenCalledWith('change', ['cream', 'forest'], {
      value: ['cream', 'forest'],
      item: defaultItems[0],
      selected: true
    })

    // Toggle 'cream' off
    emits.mockClear()
    expect(state.select('cream')).toEqual(['forest'])
    expect(state.isSelected('cream')).toBe(false)
    expect(state.getSelectedLabel()).toBe('Forest Green')
    expect(emits).toHaveBeenCalledWith('change', ['forest'], {
      value: ['forest'],
      item: defaultItems[1],
      selected: false
    })
  })

  it('initializes multiple selection cleanly when current value is undefined or non-array', () => {
    const { scope, state } = createState({
      multiple: true,
      value: undefined
    })
    scopes.push(scope)

    expect(state.getSelectedItems()).toEqual([])
    expect(state.isSelected('forest')).toBe(false)
    expect(state.select('forest')).toEqual(['forest'])
    expect(state.isSelected('forest')).toBe(true)
  })

  it('clears selection in single and multiple modes without redundant updates on already-empty state', () => {
    const single = createState({ value: 'forest' })
    scopes.push(single.scope)
    const singleSetSpy = vi.spyOn(single.model, 'set')

    single.state.clear()
    expect(single.state.getValue()).toBeUndefined()
    expect(singleSetSpy).toHaveBeenCalledTimes(1)
    expect(singleSetSpy).toHaveBeenCalledWith(undefined)

    // Second clear on already undefined state must be a no-op
    single.state.clear()
    expect(singleSetSpy).toHaveBeenCalledTimes(1)

    const multi = createState({ multiple: true, value: ['forest', 'cream'] })
    scopes.push(multi.scope)
    const multiSetSpy = vi.spyOn(multi.model, 'set')

    multi.state.clear()
    expect(multi.state.getValue()).toEqual([])
    expect(multiSetSpy).toHaveBeenCalledTimes(1)
    expect(multiSetSpy).toHaveBeenCalledWith([])

    // Second clear on already empty array must not allocate a new [] or call set()
    multi.state.clear()
    expect(multiSetSpy).toHaveBeenCalledTimes(1)
  })

  it('preserves falsy numeric 0 and string "0" values distinctly in single and multiple modes', () => {
    const zeroItems: SwatchItem[] = [
      { value: 0, label: '0' },
      { value: '0', label: 'Zero String' },
      { value: 1, label: '1' }
    ]

    const single = createState({ items: zeroItems, value: 0, allowEmpty: true })
    scopes.push(single.scope)

    expect(single.state.getValue()).toBe(0)
    expect(single.state.isSelected(0)).toBe(true)
    expect(single.state.isSelected('0')).toBe(false)
    expect(single.state.getSelectedLabel()).toBe('0')

    // Deselecting numeric 0 resets to undefined
    expect(single.state.select(0)).toBeUndefined()
    expect(single.state.getValue()).toBeUndefined()

    // Selecting string '0' selects only the string item
    expect(single.state.select('0')).toBe('0')
    expect(single.state.isSelected('0')).toBe(true)
    expect(single.state.isSelected(0)).toBe(false)
    expect(single.state.getSelectedLabel()).toBe('Zero String')

    // Multiple mode toggling 0 and '0'
    const multi = createState({ items: zeroItems, multiple: true, value: [0] })
    scopes.push(multi.scope)

    expect(multi.state.isSelected(0)).toBe(true)
    expect(multi.state.isSelected('0')).toBe(false)
    expect(multi.state.select('0')).toEqual([0, '0'])
    expect(multi.state.select(0)).toEqual(['0'])
  })

  it('enforces disabled, readonly, item.disabled, and outOfStock / allowOutOfStockClick guards', () => {
    const { scope, props, state, emits } = createState({ value: 'forest' })
    scopes.push(scope)

    // Item-level disabled and out-of-stock (default blocked)
    expect(state.isItemDisabled(defaultItems[0]!)).toBe(false)
    expect(state.isItemDisabled(defaultItems[2]!)).toBe(true)
    expect(state.isItemDisabled(defaultItems[3]!)).toBe(true)
    expect(state.select('navy')).toBe('forest')
    expect(state.select('black')).toBe('forest')
    expect(emits).not.toHaveBeenCalled()

    // allowOutOfStockClick unlocks out-of-stock items but keeps explicitly disabled items blocked
    props.allowOutOfStockClick = true
    expect(state.isItemDisabled(defaultItems[2]!)).toBe(false)
    expect(state.isItemDisabled(defaultItems[3]!)).toBe(true)
    expect(state.select('navy')).toBe('navy')
    expect(emits).toHaveBeenCalledWith('change', 'navy', {
      value: 'navy',
      item: defaultItems[2],
      selected: true
    })

    // readonly keeps items focusable (isItemDisabled === false) while blocking mutations and clear()
    emits.mockClear()
    props.readonly = true
    expect(state.isItemDisabled(defaultItems[0]!)).toBe(false)
    expect(state.isItemDisabled(defaultItems[2]!)).toBe(false)
    expect(state.isItemDisabled(defaultItems[3]!)).toBe(true)
    expect(state.select('cream')).toBe('navy')
    state.clear()
    expect(state.getValue()).toBe('navy')
    expect(emits).not.toHaveBeenCalled()

    // Component-level disabled marks every item disabled and blocks select()/clear()
    props.readonly = false
    props.disabled = true
    expect(state.isItemDisabled(defaultItems[0]!)).toBe(true)
    expect(state.isItemDisabled(defaultItems[2]!)).toBe(true)
    expect(state.select('cream')).toBe('navy')
    state.clear()
    expect(state.getValue()).toBe('navy')
    expect(emits).not.toHaveBeenCalled()
  })

  it('returns an empty items array when props.items is undefined', () => {
    const { scope, state } = createState({ items: undefined })
    scopes.push(scope)

    expect(state.getItems()).toEqual([])
    expect(state.getSelectedItems()).toEqual([])
    expect(state.getSelectedLabel()).toBe('')
  })
})

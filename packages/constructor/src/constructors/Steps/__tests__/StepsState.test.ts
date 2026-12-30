// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, effectScope, nextTick, reactive } from 'vue'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { StepsState } from '../StepsState'
import type { StepsItem } from '../basicTypes'
import type { StepsProps } from '../props'

const defaultItems: StepsItem[] = [
  { label: 'Cart' },
  { label: 'Delivery' },
  { label: 'Payment' },
  { label: 'Done' }
]

const createState = (initialProps: Partial<StepsProps> = {}) => {
  const scope = effectScope()
  const props = reactive<StepsProps>({
    value: 0,
    items: defaultItems.map(entry => ({ ...entry })),
    ...initialProps
  })
  const emits = vi.fn()

  const result = scope.run(() => {
    const enabled = new EnabledInclude(props)
    const model = new ModelValueInclude<number>(
      'value',
      emits,
      undefined,
      computed(() => {
        const raw = props.modelValue ?? props.value
        return raw !== undefined && Number.isFinite(raw) ? Math.floor(raw) : undefined
      }),
      () => props.readonly
    )
    const state = new StepsState(
      props,
      () => enabled,
      () => model,
      emits
    )

    return { props, emits, enabled, model, state }
  })!

  return { scope, ...result }
}

describe('StepsState', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
  })

  it('returns items safely and handles empty lists without accessing model', () => {
    const scope = effectScope()
    scopes.push(scope)
    const props = reactive<StepsProps>({})
    const enabled = new EnabledInclude(props)
    const modelGetter = vi.fn()

    const state = new StepsState(
      props,
      () => enabled,
      modelGetter as unknown as () => ModelValueInclude<number>
    )

    expect(state.getItems()).toEqual([])
    expect(state.getItem(0)).toBeUndefined()
    expect(state.getItem(-1)).toBeUndefined()
    expect(state.getCurrent()).toBe(0)
    expect(state.setCurrent(2)).toBe(0)
    expect(state.next()).toBe(0)
    expect(state.previous()).toBe(0)
    expect(state.isItemClickable(0)).toBe(false)
    expect(modelGetter).not.toHaveBeenCalled()
  })

  it('clamps getCurrent across negative, overflow, fractional, NaN, and Infinity inputs', async () => {
    const { scope, props, state } = createState({ value: 1 })
    scopes.push(scope)

    expect(state.getCurrent()).toBe(1)
    expect(state.isActive(1)).toBe(true)
    expect(state.isActive(0)).toBe(false)

    props.modelValue = 2.9
    await nextTick()
    expect(state.getCurrent()).toBe(2)

    props.modelValue = -10
    await nextTick()
    expect(state.getCurrent()).toBe(0)

    props.modelValue = 99
    await nextTick()
    expect(state.getCurrent()).toBe(3)

    props.modelValue = Number.NaN
    await nextTick()
    expect(state.getCurrent()).toBe(0)

    props.modelValue = Number.POSITIVE_INFINITY
    await nextTick()
    expect(state.getCurrent()).toBe(0)

    props.modelValue = undefined
    props.value = 2
    await nextTick()
    expect(state.getCurrent()).toBe(2)
  })

  it('computes item statuses from current index, props.status, and explicit item.status override', () => {
    const { scope, props, state } = createState({
      value: 1,
      items: [
        { label: 'Cart' },
        { label: 'Delivery' },
        { label: 'Payment', status: 'error' },
        { label: 'Done' }
      ]
    })
    scopes.push(scope)

    expect(state.getItemStatus(0)).toBe('finish')
    expect(state.getItemStatus(1)).toBe('process')
    expect(state.getItemStatus(2)).toBe('error')
    expect(state.getItemStatus(3)).toBe('wait')

    props.status = 'error'
    expect(state.getItemStatus(1)).toBe('error')

    props.status = 'finish'
    expect(state.getItemStatus(1)).toBe('finish')

    props.items = [
      { label: 'Cart', status: 'wait' },
      { label: 'Delivery' }
    ]
    expect(state.getItemStatus(0)).toBe('wait')
  })

  it('separates disabled from readonly state in isItemDisabled and isItemClickable', () => {
    const { scope, props, enabled, state } = createState({
      value: 1,
      clickable: true,
      items: [
        { label: 'Cart' },
        { label: 'Delivery', disabled: true },
        { label: 'Payment' }
      ]
    })
    scopes.push(scope)

    expect(state.isItemDisabled(0)).toBe(false)
    expect(state.isItemDisabled(1)).toBe(true)
    expect(state.isItemDisabled(2)).toBe(false)
    expect(state.isItemClickable(0)).toBe(true)
    expect(state.isItemClickable(1)).toBe(false)
    expect(state.isItemClickable(2)).toBe(true)

    // Component readonly blocks clicking without marking items as disabled
    props.readonly = true
    expect(enabled.isReadonly).toBe(true)
    expect(enabled.isDisabled).toBe(false)
    expect(state.isItemDisabled(0)).toBe(false)
    expect(state.isItemDisabled(1)).toBe(true)
    expect(state.isItemDisabled(2)).toBe(false)
    expect(state.isItemClickable(0)).toBe(false)
    expect(state.isItemClickable(2)).toBe(false)

    // Component disabled marks every item disabled and non-clickable
    props.readonly = false
    props.disabled = true
    expect(enabled.isDisabled).toBe(true)
    expect(state.isItemDisabled(0)).toBe(true)
    expect(state.isItemDisabled(2)).toBe(true)
    expect(state.isItemClickable(0)).toBe(false)
    expect(state.isItemClickable(2)).toBe(false)
  })

  it('enforces clickable and linear constraints in isItemClickable', () => {
    const { scope, props, state } = createState({
      value: 1,
      clickable: false,
      linear: true
    })
    scopes.push(scope)

    expect(state.isItemClickable(0)).toBe(false)
    expect(state.isItemClickable(1)).toBe(false)
    expect(state.isItemClickable(99)).toBe(false)

    props.clickable = true
    expect(state.isItemClickable(0)).toBe(true)
    expect(state.isItemClickable(1)).toBe(true)
    expect(state.isItemClickable(2)).toBe(false)
    expect(state.isItemClickable(3)).toBe(false)

    props.linear = false
    expect(state.isItemClickable(2)).toBe(true)
    expect(state.isItemClickable(3)).toBe(true)
  })

  it('clamps setCurrent, guards NaN, blocks disabled items, and respects disabled/readonly', () => {
    const { scope, props, state, emits } = createState({
      value: 1,
      items: [
        { label: 'Cart' },
        { label: 'Delivery' },
        { label: 'Payment', disabled: true },
        { label: 'Done' }
      ]
    })
    scopes.push(scope)

    // NaN guard preserves current index without emitting
    expect(state.setCurrent(Number.NaN)).toBe(1)
    expect(state.getCurrent()).toBe(1)
    expect(emits).not.toHaveBeenCalled()

    // Same index does not emit
    expect(state.setCurrent(1)).toBe(1)
    expect(emits).not.toHaveBeenCalled()

    // Target item disabled does not change current
    expect(state.setCurrent(2)).toBe(1)
    expect(state.getCurrent()).toBe(1)
    expect(emits).not.toHaveBeenCalled()

    // Clamping high / Infinity / fractional / low / -Infinity
    expect(state.setCurrent(99)).toBe(3)
    expect(emits).toHaveBeenCalledWith('change', 3, {
      index: 3,
      item: props.items?.[3],
      status: 'process'
    })

    emits.mockClear()
    expect(state.setCurrent(Number.NEGATIVE_INFINITY)).toBe(0)
    expect(emits).toHaveBeenCalledWith('change', 0, {
      index: 0,
      item: props.items?.[0],
      status: 'process'
    })

    emits.mockClear()
    expect(state.setCurrent(Number.POSITIVE_INFINITY)).toBe(3)
    expect(state.getCurrent()).toBe(3)

    emits.mockClear()
    expect(state.setCurrent(-5)).toBe(0)
    expect(emits).toHaveBeenCalledWith('change', 0, {
      index: 0,
      item: props.items?.[0],
      status: 'process'
    })

    emits.mockClear()
    expect(state.setCurrent(1.9)).toBe(1)
    expect(state.getCurrent()).toBe(1)
    expect(emits).toHaveBeenCalledTimes(1)

    // Readonly blocks setCurrent
    emits.mockClear()
    props.readonly = true
    expect(state.setCurrent(3)).toBe(1)
    expect(state.getCurrent()).toBe(1)
    expect(emits).not.toHaveBeenCalled()

    // Disabled blocks setCurrent
    props.readonly = false
    props.disabled = true
    expect(state.setCurrent(3)).toBe(1)
    expect(state.getCurrent()).toBe(1)
    expect(emits).not.toHaveBeenCalled()
  })

  it('skips disabled items and respects disabled/readonly in next() and previous()', () => {
    const { scope, props, state, emits } = createState({
      value: 0,
      linear: true,
      items: [
        { label: 'Step 0' },
        { label: 'Step 1', disabled: true },
        { label: 'Step 2', disabled: true },
        { label: 'Step 3' },
        { label: 'Step 4', disabled: true }
      ]
    })
    scopes.push(scope)

    // Skips disabled items 1 and 2 and advances programmatically even in linear mode
    expect(state.next()).toBe(3)
    expect(state.getCurrent()).toBe(3)
    expect(emits).toHaveBeenCalledWith('change', 3, {
      index: 3,
      item: props.items?.[3],
      status: 'process'
    })

    // No enabled item after 3
    emits.mockClear()
    expect(state.next()).toBe(3)
    expect(emits).not.toHaveBeenCalled()

    // Skips disabled items 2 and 1 going backwards
    expect(state.previous()).toBe(0)
    expect(state.getCurrent()).toBe(0)
    expect(emits).toHaveBeenCalledTimes(1)

    // Already at start
    emits.mockClear()
    expect(state.previous()).toBe(0)
    expect(emits).not.toHaveBeenCalled()

    // Blocked when readonly or disabled
    props.readonly = true
    expect(state.next()).toBe(0)
    expect(emits).not.toHaveBeenCalled()

    props.readonly = false
    props.disabled = true
    expect(state.next()).toBe(0)
    expect(emits).not.toHaveBeenCalled()
  })

  it('emits click then change in select() and skips non-clickable steps', () => {
    const { scope, props, state, emits } = createState({
      value: 2,
      clickable: true,
      linear: true
    })
    scopes.push(scope)

    // Blocked future step in linear mode
    state.select(3)
    expect(emits).not.toHaveBeenCalled()
    expect(state.getCurrent()).toBe(2)

    // Clicking active step emits click only (no change)
    state.select(2)
    expect(emits).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledWith('click', 2, {
      index: 2,
      item: props.items?.[2],
      status: 'process'
    })

    // Clicking completed step emits click (finish) then change (process)
    emits.mockClear()
    state.select(0)
    expect(emits).toHaveBeenNthCalledWith(1, 'click', 0, {
      index: 0,
      item: props.items?.[0],
      status: 'finish'
    })
    expect(emits).toHaveBeenNthCalledWith(2, 'change', 0, {
      index: 0,
      item: props.items?.[0],
      status: 'process'
    })
    expect(state.getCurrent()).toBe(0)
  })
})

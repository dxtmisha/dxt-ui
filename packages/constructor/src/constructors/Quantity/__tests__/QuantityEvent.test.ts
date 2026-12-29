// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, effectScope, reactive, ref } from 'vue'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { QuantityEvent } from '../QuantityEvent'
import { QuantityState } from '../QuantityState'
import type { QuantityProps } from '../props'

const createEventHarness = (initialProps: Partial<QuantityProps> = {}) => {
  const scope = effectScope()
  const props = reactive<QuantityProps>({
    min: 0,
    step: 1,
    removable: true,
    ...initialProps
  })
  const element = ref<HTMLDivElement | undefined>(undefined)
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
    const state = new QuantityState(props, () => enabled, () => model, emits)
    const event = new QuantityEvent(element, () => enabled, () => state)

    return { props, element, emits, enabled, state, event }
  })!

  return { scope, ...result }
}

describe('QuantityEvent', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
  })

  it('delegates add, increment and decrement clicks when enabled and ignores when disabled', () => {
    const { scope, props, state, event } = createEventHarness({ value: 0 })
    scopes.push(scope)

    event.onAdd()
    expect(state.getValue()).toBe(1)

    event.onIncrement()
    expect(state.getValue()).toBe(2)

    event.onDecrement()
    expect(state.getValue()).toBe(1)

    props.disabled = true
    event.onIncrement()
    event.onDecrement()
    expect(state.getValue()).toBe(1)
  })

  it('handles keyboard shortcuts on editable input', () => {
    const { scope, state, event } = createEventHarness({ value: 2, min: 1, max: 5, step: 1 })
    scopes.push(scope)

    const dispatch = (key: string) => {
      const keyboardEvent = new KeyboardEvent('keydown', { key, cancelable: true })
      event.onKeydown(keyboardEvent)
      return keyboardEvent
    }

    expect(dispatch('ArrowUp').defaultPrevented).toBe(true)
    expect(state.getValue()).toBe(3)

    expect(dispatch('ArrowDown').defaultPrevented).toBe(true)
    expect(state.getValue()).toBe(2)

    expect(dispatch('End').defaultPrevented).toBe(true)
    expect(state.getValue()).toBe(5)

    expect(dispatch('Home').defaultPrevented).toBe(true)
    expect(state.getValue()).toBe(0)

    state.setDraft('4')
    expect(dispatch('Enter').defaultPrevented).toBe(true)
    expect(state.getValue()).toBe(4)

    state.setDraft('99')
    expect(dispatch('Escape').defaultPrevented).toBe(true)
    expect(state.getInputValue()).toBe('4')
  })

  it('focuses the first enabled input or button inside root element', () => {
    const { scope, element, event } = createEventHarness({ value: 1 })
    scopes.push(scope)

    const root = document.createElement('div')
    const disabledButton = document.createElement('button')
    disabledButton.disabled = true
    const input = document.createElement('input')
    root.append(disabledButton, input)
    document.body.append(root)
    element.value = root

    event.focus()
    expect(document.activeElement).toBe(input)

    const selectSpy = vi.spyOn(input, 'select')
    event.onFocus({ target: input } as unknown as FocusEvent)
    expect(selectSpy).toHaveBeenCalledTimes(1)

    input.value = '7'
    event.onInput({ target: input } as unknown as Event)
    event.onBlur()
    expect(input.value).toBe('7')

    root.remove()
  })

  it('blocks negative signs and synchronizes embedded Mask instance on input, blur, focus and keys', () => {
    const { scope, state, event } = createEventHarness({ value: 2, min: 0, max: 5, step: 1 })
    scopes.push(scope)

    const setValue = vi.fn(() => true)
    const toFocus = vi.fn()
    const getValueBasic = vi.fn(() => '2')

    event.maskElement.value = {
      getValueBasic,
      getValue: () => String(state.getValue()),
      setValue,
      clear: () => true,
      toFocus
    } as never

    // focus() delegates to MaskExpose.toFocus()
    event.focus()
    expect(toFocus).toHaveBeenCalledTimes(1)

    // Keydown blocks -, unicode minus, and +
    for (const key of ['-', '\u2212', '+']) {
      const keyboardEvent = new KeyboardEvent('keydown', { key, cancelable: true })
      event.onKeydown(keyboardEvent)
      expect(keyboardEvent.defaultPrevented).toBe(true)
    }

    // beforeinput blocks negative characters
    const minusBeforeInput = new InputEvent('beforeinput', { data: '-', cancelable: true })
    event.onBeforeinput(minusBeforeInput)
    expect(minusBeforeInput.defaultPrevented).toBe(true)

    const digitBeforeInput = new InputEvent('beforeinput', { data: '4', cancelable: true })
    event.onBeforeinput(digitBeforeInput)
    expect(digitBeforeInput.defaultPrevented).toBe(false)

    // onMaskInput strips negative sign and syncs cleaned value back to Mask
    event.onMaskInput(
      new InputEvent('input'),
      { status: true, value: '-3', isFull: true } as never
    )
    expect(setValue).toHaveBeenCalledWith('3')
    expect(state.getInputValue()).toBe('3')

    // onMaskBlur commits draft and syncs committed value to Mask
    setValue.mockClear()
    event.onMaskBlur()
    expect(state.getValue()).toBe(3)
    expect(setValue).toHaveBeenCalledWith('3')

    // Escape cancels draft and syncs Mask back to committed value
    setValue.mockClear()
    state.setDraft('99')
    event.onKeydown(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }))
    expect(state.getValue()).toBe(3)
    expect(setValue).toHaveBeenCalledWith('3')

    // IME composition keys are ignored without committing or cancelling draft
    state.setDraft('4')
    const imeEnter = new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, cancelable: true })
    event.onKeydown(imeEnter)
    expect(imeEnter.defaultPrevented).toBe(false)
    expect(state.getInputValue()).toBe('4')

    const processKey = new KeyboardEvent('keydown', { key: 'Process', cancelable: true })
    event.onKeydown(processKey)
    expect(processKey.defaultPrevented).toBe(false)
    expect(state.getInputValue()).toBe('4')
  })
})

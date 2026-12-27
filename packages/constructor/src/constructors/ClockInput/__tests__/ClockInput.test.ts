// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { mountClockInput } from './mountClockInput'
import type { ClockInputProps } from '../props'

describe('ClockInput integration', () => {
  let input: ReturnType<typeof mountClockInput> | undefined

  afterEach(() => {
    input?.destroy()
    input = undefined
  })

  const mount = (props?: ClockInputProps) => (input = mountClockInput(props))

  it('should render labelled numeric fields in a named group', () => {
    const { root, segments } = mount({ modelValue: '07:05' })

    expect(root.firstElementChild?.getAttribute('role')).toBe('group')
    expect(root.firstElementChild?.getAttribute('aria-label')).toBe('Enter time')
    expect(segments().map(item => [item.value, item.getAttribute('aria-label')])).toEqual([
      ['07', 'Hour'],
      ['05', 'Minute']
    ])
    expect(root.textContent).toBe('Hour:Minute')
  })

  it('should type a time, move to the next field and update v-model', async () => {
    const { segments, type, props, emitted } = mount()
    const [hour, minute] = segments()

    hour!.focus()
    await type(hour!, '2a3')
    expect(hour!.value).toBe('23')
    expect(document.activeElement).toBe(minute)

    await type(minute!, '5')
    expect(minute!.value).toBe('5')
    expect(props.modelValue).toBe('23:05')
    expect(emitted('input').at(-1)?.[2]).toBe('23:05')

    minute!.dispatchEvent(new FocusEvent('blur'))
    await nextTick()
    expect(minute!.value).toBe('05')
  })

  it('should not give a value until the hour is chosen', async () => {
    const { segments, type, emitted } = mount()

    await type(segments()[1]!, '30')

    expect(emitted('update:modelValue')).toEqual([])
    expect(emitted('input').at(-1)?.[1]).toEqual({ minute: 30, value: undefined })
  })

  it('should mark an incorrect text and report the validity once per change', async () => {
    const { segments, type, emitted, expose } = mount({ modelValue: '10:00' })
    const [hour] = segments()

    await type(hour!, '99')

    expect(hour!.getAttribute('aria-invalid')).toBe('true')
    expect(expose.value?.isValid()).toBe(false)
    expect(expose.value?.getValue()).toBe('10:00')

    await type(hour!, '12')

    expect(hour!.getAttribute('aria-invalid')).toBe('false')
    expect(emitted('validity')).toEqual([['validity', false], ['validity', true]])
  })

  it('should mark a time outside the range', () => {
    const { segments } = mount({ modelValue: '08:00', min: '09:00' })

    expect(segments().every(item => item.getAttribute('aria-invalid') === 'true')).toBe(true)
  })

  it('should step a field with the arrows, wrap around and report Enter', async () => {
    const { segments, key, emitted, props } = mount({ modelValue: '23:00', minuteStep: 15 })
    const [hour, minute] = segments()

    await key(hour!, 'ArrowUp')
    await key(minute!, 'ArrowDown')
    await key(minute!, 'Enter')

    expect(props.modelValue).toBe('00:45')
    expect(emitted('enter')).toHaveLength(1)
  })

  it('should use the period property for a 12-hour input without an hour', async () => {
    const { segments, type, expose } = mount({ hourFormat: '12', period: 'pm' as never })

    await type(segments()[0]!, '03')

    expect(expose.value?.getValue()).toBe('15:00')
  })

  it('should render buttons and report the chosen unit in button mode', async () => {
    const { segments, emitted, root } = mount({ modelValue: '10:15', mode: 'button' })
    const [hour, minute] = segments()

    expect(root.firstElementChild?.getAttribute('aria-label')).toBe('Select time')
    expect([hour!.tagName, hour!.textContent, hour!.getAttribute('aria-pressed')]).toEqual(['BUTTON', '10', 'true'])

    minute!.click()
    await nextTick()

    expect(segments()[1]!.getAttribute('aria-pressed')).toBe('true')
    expect(emitted('update:view')).toEqual([['update:view', 'minute']])
  })

  it('should show placeholders in button mode while empty', () => {
    const { segments } = mount({ mode: 'button', showSeconds: true })

    expect(segments().map(item => item.textContent)).toEqual(['--', '--', '--'])
  })

  it('should accept separate units as the value', () => {
    const { segments } = mount({ value: { minute: 5 } })

    expect(segments().map(item => item.value)).toEqual(['', '05'])
  })

  it('should follow an external change and keep the typed text of the other units', async () => {
    const { segments, type, props } = mount({ value: { hour: 10, minute: 0 } })

    await type(segments()[0]!, '99')
    props.value = { hour: 10, minute: 45 }
    await nextTick()

    expect(segments().map(item => item.value)).toEqual(['99', '45'])
  })

  it('should drop the typed text and focus a unit through the exposed methods', async () => {
    const { segments, type, expose } = mount({ modelValue: '10:00' })

    await type(segments()[0]!, '99')
    expose.value?.reset()
    await nextTick()

    expect(segments()[0]!.value).toBe('10')
    expect(expose.value?.isValid()).toBe(true)

    expose.value?.focus('minute')
    expect(document.activeElement).toBe(segments()[1])
  })

  it('should snap the arrows to the minute step', async () => {
    const { segments, key, props } = mount({ modelValue: '10:07', minuteStep: 15 })
    const minute = segments()[1]!

    await key(minute, 'ArrowUp')
    expect(props.modelValue).toBe('10:15')

    props.modelValue = '10:07'
    await nextTick()
    await key(segments()[1]!, 'ArrowDown')
    expect(props.modelValue).toBe('10:00')
  })

  it('should wrap the arrows when the step does not divide an hour', async () => {
    const { segments, key, props } = mount({ modelValue: '10:56', minuteStep: 7 })

    await key(segments()[1]!, 'ArrowUp')
    expect(props.modelValue).toBe('10:00')

    await key(segments()[1]!, 'ArrowDown')
    expect(props.modelValue).toBe('10:56')
  })

  it('should select a completed field, so it can be typed again', async () => {
    const { segments, type } = mount({ modelValue: '10:15' })
    const [, minute] = segments()

    minute!.focus()
    await type(minute!, '45')

    expect([minute!.selectionStart, minute!.selectionEnd]).toEqual([0, 2])

    minute!.setSelectionRange(2, 2)
    minute!.click()

    expect([minute!.selectionStart, minute!.selectionEnd]).toEqual([0, 2])
  })

  it('should keep the edit when an equal object value is passed again', async () => {
    input = mountClockInput({ value: { hour: 10, minute: 30 } }, false)
    const { segments, key, props } = input

    await key(segments()[0]!, 'ArrowUp')
    // A parent rerender passes a new object literal with the same time
    props.value = { hour: 10, minute: 30 }
    await nextTick()

    expect(segments()[0]!.value).toBe('11')
  })

  it('should leave Enter to the input method while composing', () => {
    const { segments, emitted } = mount({ modelValue: '10:00' })

    segments()[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true }))

    expect(emitted('enter')).toEqual([])
  })

  it.each(['disabled', 'readonly'] as const)('should not be editable when %s', async (flag) => {
    const { segments, key, emitted } = mount({ modelValue: '10:00', [flag]: true })

    await key(segments()[0]!, 'ArrowUp')

    expect(segments()[0]![flag === 'disabled' ? 'disabled' : 'readOnly']).toBe(true)
    expect(segments()[0]!.value).toBe('10')
    expect(emitted('input')).toEqual([])
  })
})

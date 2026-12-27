// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { mountTimePicker } from './mountTimePicker'
import type { TimePickerProps } from '../props'

describe('TimePicker integration', () => {
  let picker: ReturnType<typeof mountTimePicker> | undefined

  afterEach(() => {
    picker?.destroy()
    picker = undefined
  })

  const mount = (props?: TimePickerProps) => (picker = mountTimePicker(props))
  const texts = () => picker!.segments().map(item => item.textContent)

  it('should pick hour and minute on the real dial with the keyboard and confirm into v-model', async () => {
    const { dial, key, button, events, props } = mount({ modelValue: '10:15' })

    expect(texts()).toEqual(['10', '15'])

    await key(dial(), 'ArrowRight')
    expect(texts()).toEqual(['11', '15'])
    expect(dial().getAttribute('aria-label')).toBe('Hour')

    await key(dial(), 'Enter')
    expect(dial().getAttribute('aria-label')).toBe('Minute')

    await key(dial(), 'ArrowRight')
    expect(texts()).toEqual(['11', '16'])
    expect(props.modelValue).toBe('10:15')

    button('OK').click()
    await nextTick()

    expect(props.modelValue).toBe('11:16')
    expect(events.filter(event => event[0] === 'confirm')).toEqual([['confirm', '11:16']])
    expect(texts()).toEqual(['11', '16'])
  })

  it('should restore the committed time on cancel', async () => {
    const { dial, key, button, events } = mount({ modelValue: '10:15' })

    await key(dial(), 'ArrowRight')
    button('Cancel').click()
    await nextTick()

    expect(texts()).toEqual(['10', '15'])
    expect(events.some(event => event[0] === 'cancel')).toBe(true)
  })

  it('should switch AM/PM through the real ClockPeriod', async () => {
    const { button, root } = mount({ modelValue: '10:15', hourFormat: '12' })

    button('PM').click()
    await nextTick()

    expect(picker!.expose.value?.getDraftValue()).toBe('22:15')
    expect(root.textContent).toContain('AM')
  })

  it('should not render AM/PM in the 24-hour format', () => {
    const { root } = mount({ modelValue: '22:15' })

    expect(root.textContent).not.toContain('PM')
  })

  it('should type a time in input mode and move to the next field', async () => {
    const { button, segments, type, key, props } = mount({ modelValue: '10:15' })

    button('Enter time').click()
    await nextTick()
    await nextTick()

    const [hour, minute] = segments() as HTMLInputElement[]
    expect(document.activeElement).toBe(hour)

    await type(hour!, '2a3')
    expect(hour!.value).toBe('23')
    expect(document.activeElement).toBe(minute)

    await type(minute!, '5')
    expect(minute!.value).toBe('5')

    await key(minute!, 'Enter')
    expect(props.modelValue).toBe('23:05')
    expect(minute!.value).toBe('05')
  })

  it('should step a field with the arrows and wrap around', async () => {
    const { button, segments, key } = mount({ modelValue: '23:00', minuteStep: 15 })

    button('Enter time').click()
    await nextTick()
    const [hour, minute] = segments() as HTMLInputElement[]

    await key(hour!, 'ArrowUp')
    await key(minute!, 'ArrowDown')

    expect(hour!.value).toBe('00')
    expect(minute!.value).toBe('45')
  })

  it('should block OK for an incorrect or out of range input', async () => {
    const { button, segments, type } = mount({ modelValue: '10:00', min: '09:00' })

    button('Enter time').click()
    await nextTick()
    const [hour] = segments() as HTMLInputElement[]

    await type(hour!, '99')
    expect(hour!.getAttribute('aria-invalid')).toBe('true')
    expect((button('OK') as HTMLButtonElement).disabled).toBe(true)

    await type(hour!, '08')
    expect((button('OK') as HTMLButtonElement).disabled).toBe(true)

    await type(hour!, '12')
    expect((button('OK') as HTMLButtonElement).disabled).toBe(false)
  })

  it('should drop the typed text of the fields on cancel', async () => {
    const { button, segments, type } = mount({ modelValue: '10:00' })

    button('Enter time').click()
    await nextTick()
    const [hour, minute] = segments() as HTMLInputElement[]

    await type(minute!, '30')
    await type(hour!, '99')
    button('Cancel').click()
    await nextTick()

    expect([hour!.value, minute!.value]).toEqual(['10', '00'])
    expect(hour!.getAttribute('aria-invalid')).toBe('false')
    expect((button('OK') as HTMLButtonElement).disabled).toBe(false)
  })

  it('should follow an external v-model change', async () => {
    const { props } = mount({ modelValue: '10:00' })

    props.modelValue = '18:45'
    await nextTick()

    expect(texts()).toEqual(['18', '45'])
  })

  it('should ignore interactions when disabled', async () => {
    const { dial, key, button, segments, events } = mount({ modelValue: '10:00', disabled: true })

    await key(dial(), 'ArrowRight')

    expect(texts()).toEqual(['10', '00'])
    expect(segments().every(item => (item as HTMLButtonElement).disabled)).toBe(true)
    expect((button('OK') as HTMLButtonElement).disabled).toBe(true)
    expect(events.filter(event => event[0] === 'input')).toEqual([])
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { mountTimePicker } from './mountTimePicker'
import type { TimePickerProps } from '../props'

describe('TimePickerDesign', () => {
  let picker: ReturnType<typeof mountTimePicker> | undefined

  afterEach(() => {
    picker?.destroy()
    picker = undefined
  })

  const mount = (props?: TimePickerProps) => (picker = mountTimePicker(props))

  it('should render the header, unit buttons, dial and actions', () => {
    const { root, segments, button, dial } = mount({ modelValue: '07:05' })

    expect(root.textContent).toContain('Select time')
    expect(segments().map(item => [item.tagName, item.getAttribute('aria-label')])).toEqual([
      ['BUTTON', 'Hour: 07'],
      ['BUTTON', 'Minute: 05']
    ])
    expect(segments()[0]?.getAttribute('aria-pressed')).toBe('true')
    expect(dial()).toBeTruthy()
    expect(button('OK')).toBeTruthy()
    expect(button('Cancel')).toBeTruthy()
  })

  it('should hide the header, the actions and the toggle by props', async () => {
    const { root, button, props } = mount({ showHeader: false, showActions: false })

    expect(root.textContent).not.toContain('Select time')
    expect(button('OK')).toBeUndefined()

    props.showHeader = true
    props.allowInput = false
    await nextTick()

    expect(root.textContent).toContain('Select time')
    expect(button('Enter time')).toBeUndefined()
  })

  it('should expose value, draft, view and mode methods', async () => {
    const { expose, segments, events } = mount()

    expose.value?.setValue('12:30')
    await nextTick()
    expect(expose.value?.getValue()).toBe('12:30')
    expect(expose.value?.getDraftValue()).toBe('12:30')

    expose.value?.setView('minute')
    await nextTick()
    expect(segments()[1]?.getAttribute('aria-pressed')).toBe('true')

    expose.value?.setMode('input')
    await nextTick()
    expect(segments()[0]?.tagName).toBe('INPUT')
    expect(events.filter(event => event[0] === 'modeChange')).toEqual([['modeChange', 'input']])

    expose.value?.clear()
    await nextTick()
    expect(expose.value?.getDraftValue()).toBeUndefined()
    expect(expose.value?.getValue()).toBe('12:30')
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'

import { mountClockInput } from './mountClockInput'

describe('ClockInputDesign', () => {
  let input: ReturnType<typeof mountClockInput> | undefined

  afterEach(() => {
    input?.destroy()
    input = undefined
  })

  it('should set the subclasses and mark the edited unit', () => {
    input = mountClockInput({ modelValue: '07:05' })
    const { root, segments } = input

    expect(root.querySelectorAll('.d-clockInput__field')).toHaveLength(2)
    expect(root.querySelectorAll('.d-clockInput__caption')).toHaveLength(2)
    expect(root.querySelector('.d-clockInput__separator')?.getAttribute('aria-hidden')).toBe('true')
    expect(segments()[0]?.className).toContain('d-clockInput__segment')
    expect(segments()[0]?.className).toContain('d-clockInput--selected')
    expect(segments()[1]?.className).not.toContain('d-clockInput--selected')
  })

  it('should expose the root element and the public methods', () => {
    input = mountClockInput({ modelValue: '07:05' })
    const { expose, root } = input

    expect(expose.value?.elementHtml).toBeDefined()
    expect(expose.value?.getValue()).toBe('07:05')
    expect(expose.value?.getParts()).toEqual({ hour: 7, minute: 5, second: 0 })
    expect(root.firstElementChild).toBeTruthy()
  })
})

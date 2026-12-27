// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { mountInputTime } from './mountInputTime'

describe('InputTimeDesign', () => {
  let field: ReturnType<typeof mountInputTime> | undefined

  afterEach(() => {
    field?.destroy()
    field = undefined
  })

  it('should render a readonly dialog control without a hidden input by default', () => {
    const { input, root } = (field = mountInputTime({ placeholder: 'Choose' }))

    expect(input().readOnly).toBe(true)
    expect(input().placeholder).toBe('Choose')
    expect(input().value).toBe('')
    expect(root.querySelector('input[type="hidden"]')).toBeNull()
    expect(root.querySelector('[role="slider"]')).not.toBeNull()
  })

  it('should expose value, validation, window and focus methods', async () => {
    const { expose, input } = (field = mountInputTime({ hourFormat: '24' }))

    expose.value?.setValue('08:30')
    await nextTick()

    expect(expose.value?.getValue()).toBe('08:30')
    expect(input().value).toBe('08:30')
    expect(expose.value?.getOpen()).toBe(false)

    expose.value?.toFocus()
    expect(document.activeElement).toBe(input())

    expose.value?.clear()
    await nextTick()
    expect(input().value).toBe('')
  })
})

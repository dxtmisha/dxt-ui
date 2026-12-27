// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import { mountInputTime } from './mountInputTime'
import type { InputTimeProps } from '../props'

describe('InputTime integration', () => {
  let field: ReturnType<typeof mountInputTime> | undefined

  afterEach(() => {
    field?.destroy()
    field = undefined
  })

  const mount = (props?: InputTimeProps, toClose?: () => void) => (field = mountInputTime(props, toClose))

  it('should show the localized time and keep the canonical form value', () => {
    const { input, hidden } = mount({ modelValue: '15:05', name: 'meeting' })

    expect(input().value).toBe('03:05 PM')
    expect(hidden().name).toBe('meeting')
    expect(hidden().value).toBe('15:05')
  })

  it('should confirm the picker draft into v-model and close the window', async () => {
    const toClose = vi.fn()
    const { root, button, props, events, input } = mount({ modelValue: '10:00', hourFormat: '24' }, toClose)

    root.querySelectorAll<HTMLElement>('[data-view]')[1]!.click()
    await nextTick()
    root.querySelector('[role="slider"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    await nextTick()
    button('OK').click()
    await nextTick()

    expect(events).toContainEqual(['confirm', '10:01'])
    expect(toClose).toHaveBeenCalledTimes(1)
    expect(props.modelValue).toBe('10:01')
    expect(input().value).toBe('10:01')
  })

  it('should close the window and keep the value on cancel', async () => {
    const toClose = vi.fn()
    const { button, events, props } = mount({ modelValue: '10:00' }, toClose)

    button('Cancel').click()
    await nextTick()

    expect(events).toContainEqual(['cancel'])
    expect(toClose).toHaveBeenCalledTimes(1)
    expect(props.modelValue).toBe('10:00')
  })

  it('should keep the window open when closeOnConfirm is false', async () => {
    const toClose = vi.fn()
    const { button } = mount({ modelValue: '10:00', closeOnConfirm: false }, toClose)

    button('OK').click()
    await nextTick()

    expect(toClose).not.toHaveBeenCalled()
  })

  it.each([
    ['08:00', '09:00', '18:00', false],
    ['19:00', '09:00', '18:00', false],
    ['12:00', '09:00', '18:00', true],
    ['23:00', '22:00', '02:00', true],
    ['12:00', '22:00', '02:00', false],
    ['9:30', '09:00', '18:00', true],
    ['2026-12-27T12:00:00', '09:00', '18:00', true],
    ['09:00:30', '09:00', '18:00', true]
  ])('should validate %s against min %s and max %s as %s', async (value, min, max, isValid) => {
    const { expose } = mount({ modelValue: value, min, max, required: true })
    await nextTick()

    expect(expose.value?.checkValidity()).toBe(isValid)
  })

  it('should be invalid when a required value is empty', async () => {
    const { expose } = mount({ required: true })
    await nextTick()

    expect(expose.value?.checkValidity()).toBe(false)
  })

  it('should follow an external v-model change', async () => {
    const { props, input } = mount({ modelValue: '10:00', hourFormat: '24' })

    props.modelValue = '18:45'
    await nextTick()

    expect(input().value).toBe('18:45')
  })

  it('should not let a readonly field change the value', async () => {
    const { button, props } = mount({ modelValue: '10:00', readonly: true })

    expect((button('OK') as HTMLButtonElement).disabled).toBe(true)
    expect(props.modelValue).toBe('10:00')
  })
})

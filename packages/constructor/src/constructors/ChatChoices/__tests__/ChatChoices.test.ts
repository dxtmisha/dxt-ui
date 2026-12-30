// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, effectScope, nextTick, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChatChoicesDesign } from '../ChatChoicesDesign'
import { ChatChoicesInclude } from '../ChatChoicesInclude'
import { defaultsChatChoices, type ChatChoicesProps } from '../props'
import type { ChatChoicesClasses, ChatChoicesComponents, ChatChoicesExpose } from '../types'

const cleanups: (() => void)[] = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
})

function mountChatChoices(
  initialProps: ChatChoicesProps = {},
  emits: Record<string, (...args: unknown[]) => void> = {}
) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const props = reactive<ChatChoicesProps>({ ...defaultsChatChoices, ...initialProps })
  let exposedApi: ChatChoicesExpose | undefined

  const app = createApp(defineComponent({
    setup() {
      const design = new ChatChoicesDesign<ChatChoicesComponents, ChatChoicesExpose, ChatChoicesClasses, ChatChoicesProps>(
        'd1.chatChoices',
        props,
        {
          emits: (type: string, ...args: unknown[]) => {
            emits[type]?.(...args)
          }
        }
      )

      exposedApi = design.expose() as ChatChoicesExpose
      return design.render()
    }
  }))

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return { host, props, exposedApi }
}

describe('ChatChoices (unit, integration & include)', () => {
  it('auto-submits in single mode and supports custom answer trigger', async () => {
    const onSelect = vi.fn()
    const onSubmit = vi.fn()
    const onCustom = vi.fn()
    const onUpdate = vi.fn()
    const onUpdateValue = vi.fn()

    const { host } = mountChatChoices(
      {
        question: 'How can I help?',
        allowCustom: true,
        customLabel: 'Write my own answer',
        options: [
          { value: 'refund', label: 'Request refund' },
          { value: 'operator', label: 'Talk to operator' }
        ]
      },
      {
        'select': onSelect,
        'submit': onSubmit,
        'custom': onCustom,
        'update:value': onUpdateValue,
        'update:modelValue': onUpdate
      }
    )

    const optionButtons = host.querySelectorAll<HTMLButtonElement>('[data-chat-choice-option]')
    expect(optionButtons.length).toBe(2)

    optionButtons[1]?.click()
    await nextTick()

    expect(onUpdateValue).toHaveBeenCalledWith('operator')
    expect(onUpdate).toHaveBeenCalledWith('operator')
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith('operator', [{ value: 'operator', label: 'Talk to operator' }])

    const customButton = host.querySelector<HTMLButtonElement>('.d1-chatChoices__custom')
    customButton?.click()
    expect(onCustom).toHaveBeenCalledTimes(1)
  })

  it('toggles multiple selections and submits on confirm', async () => {
    const onSubmit = vi.fn()
    const { host, exposedApi } = mountChatChoices(
      {
        mode: 'multiple',
        question: 'Select modules',
        options: [
          { value: 'auth', label: 'Auth' },
          { value: 'billing', label: 'Billing' },
          { value: 'search', label: 'Search' }
        ]
      },
      { submit: onSubmit }
    )

    const buttons = host.querySelectorAll<HTMLButtonElement>('[data-chat-choice-option]')
    buttons[0]?.click()
    buttons[2]?.click()
    await nextTick()

    expect(exposedApi?.getSelected()).toEqual(['auth', 'search'])
    expect(onSubmit).not.toHaveBeenCalled()

    const confirmButton = host.querySelector<HTMLButtonElement>('.d1-chatChoices__actions button')
    confirmButton?.click()
    expect(onSubmit).toHaveBeenCalledWith(
      ['auth', 'search'],
      [
        { value: 'auth', label: 'Auth' },
        { value: 'search', label: 'Search' }
      ]
    )

    exposedApi?.reset()
    await nextTick()
    expect(exposedApi?.getSelected()).toEqual([])
  })

  it('locks options in resolved historical state and supports confirm/cancel mode', () => {
    const onSelect = vi.fn()
    const onCancel = vi.fn()
    const { host, props } = mountChatChoices(
      {
        mode: 'confirm',
        question: 'Apply changes?',
        value: 'yes',
        resolved: true,
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      { select: onSelect, cancel: onCancel }
    )

    const optionButtons = host.querySelectorAll<HTMLButtonElement>('[data-chat-choice-option]')
    expect(optionButtons[0]?.getAttribute('aria-pressed')).toBe('true')
    expect(optionButtons[0]?.disabled).toBe(true)

    optionButtons[1]?.click()
    expect(onSelect).not.toHaveBeenCalled()

    props.resolved = false
    expect(host.querySelector('.d1-chatChoices__question')?.textContent).toBe('Apply changes?')
  })

  it('navigates options with keyboard arrow, Home and End keys', async () => {
    const { host } = mountChatChoices({
      options: [
        { value: 'a', label: 'A' },
        { value: 'b', label: 'B' },
        { value: 'c', label: 'C' }
      ]
    })

    const buttons = host.querySelectorAll<HTMLButtonElement>('[data-chat-choice-option]')
    buttons[0]?.focus()
    buttons[0]?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    expect(document.activeElement).toBe(buttons[1])

    buttons[1]?.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }))
    expect(document.activeElement).toBe(buttons[2])

    buttons[2]?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))
    expect(document.activeElement).toBe(buttons[0])
  })

  it('allows resetting and unselecting all pre-selected options when uncontrolled value prop is set', async () => {
    const { host, exposedApi } = mountChatChoices({
      mode: 'multiple',
      value: ['auth'],
      options: [
        { value: 'auth', label: 'Auth' },
        { value: 'billing', label: 'Billing' }
      ]
    })

    expect(exposedApi?.getSelected()).toEqual(['auth'])

    const buttons = host.querySelectorAll<HTMLButtonElement>('[data-chat-choice-option]')
    buttons[0]?.click()
    await nextTick()
    expect(exposedApi?.getSelected()).toEqual([])

    buttons[1]?.click()
    await nextTick()
    expect(exposedApi?.getSelected()).toEqual(['billing'])

    exposedApi?.reset()
    await nextTick()
    expect(exposedApi?.getSelected()).toEqual([])
  })

  it('does not auto-submit on option click in confirm mode until Confirm button is pressed', async () => {
    const onSelect = vi.fn()
    const onSubmit = vi.fn()
    const { host } = mountChatChoices(
      {
        mode: 'confirm',
        question: 'Apply changes?',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' }
        ]
      },
      { select: onSelect, submit: onSubmit }
    )

    const optionButtons = host.querySelectorAll<HTMLButtonElement>('[data-chat-choice-option]')
    optionButtons[0]?.click()
    await nextTick()

    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSubmit).not.toHaveBeenCalled()

    const confirmButton = host.querySelector<HTMLButtonElement>('.d1-chatChoices__actions button')
    confirmButton?.click()
    expect(onSubmit).toHaveBeenCalledWith('yes', [{ value: 'yes', label: 'Yes' }])
  })

  it('verifies ChatChoicesInclude truthiness boundaries', () => {
    const scope = effectScope()
    const naming = new DesignName('d1.parent')

    scope.run(() => {
      const empty = new ChatChoicesInclude({}, naming, undefined, { options: [] })
      expect(empty.is).toBe(false)

      const filled = new ChatChoicesInclude({}, naming, undefined, { options: [{ value: '1', label: 'One' }] })
      expect(filled.is).toBe(true)
    })

    scope.stop()
  })
})

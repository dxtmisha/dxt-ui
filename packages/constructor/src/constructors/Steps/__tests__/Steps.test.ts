// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import { TestSteps } from './testComponents'
import type { StepsEventData, StepsItem } from '../basicTypes'
import type { StepsExpose } from '../types'

describe('Steps', () => {
  const cleanups: (() => void)[] = []

  const mountComponent = (render: () => ReturnType<typeof h>) => {
    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp({ render })
    app.mount(host)

    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    return host
  }

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('handles free clickable step selection with two-way v-model feedback loop and emits', async () => {
    const activeStep = ref(0)
    const onUpdateValue = vi.fn()
    const onUpdateModelValue = vi.fn((next: number) => {
      activeStep.value = next
    })
    const onChange = vi.fn()
    const onClick = vi.fn()
    const items: StepsItem[] = [
      { label: 'Cart' },
      { label: 'Delivery' },
      { label: 'Payment' },
      { label: 'Done' }
    ]

    const host = mountComponent(() => h(TestSteps, {
      'modelValue': activeStep.value,
      'onUpdate:value': onUpdateValue,
      'onUpdate:modelValue': onUpdateModelValue,
      'clickable': true,
      items,
      onChange,
      onClick
    }))

    const getButtons = () => host.querySelectorAll<HTMLButtonElement>('button.d1-steps__button')
    const getItems = () => host.querySelectorAll<HTMLLIElement>('li.d1-steps__item')

    expect(getItems()[0].getAttribute('aria-current')).toBe('step')
    expect(getItems()[0].classList.contains('d1-steps--status--process')).toBe(true)

    // Jump directly to step 2
    getButtons()[2].click()
    await nextTick()

    expect(activeStep.value).toBe(2)
    expect(onUpdateModelValue).toHaveBeenCalledWith(2)
    expect(onUpdateValue).toHaveBeenCalledWith(2)
    expect(onClick).toHaveBeenCalledWith(2, {
      index: 2,
      item: items[2],
      status: 'wait'
    } satisfies StepsEventData)
    expect(onChange).toHaveBeenCalledWith(2, {
      index: 2,
      item: items[2],
      status: 'process'
    } satisfies StepsEventData)
    expect(getItems()[0].classList.contains('d1-steps--status--finish')).toBe(true)
    expect(getItems()[1].classList.contains('d1-steps--status--finish')).toBe(true)
    expect(getItems()[2].getAttribute('aria-current')).toBe('step')

    // Clicking active step emits click only (no change)
    onClick.mockClear()
    onChange.mockClear()
    getButtons()[2].click()
    await nextTick()
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onChange).not.toHaveBeenCalled()

    // Click back to step 0
    getButtons()[0].click()
    await nextTick()
    expect(activeStep.value).toBe(0)
    expect(getItems()[0].getAttribute('aria-current')).toBe('step')
    expect(getItems()[2].classList.contains('d1-steps--status--wait')).toBe(true)

    // External parent update syncs DOM
    activeStep.value = 3
    await nextTick()
    expect(getItems()[3].getAttribute('aria-current')).toBe('step')
    expect(getItems()[2].classList.contains('d1-steps--status--finish')).toBe(true)
  })

  it('enforces linear mode on clicks while allowing imperative next/previous/setCurrent via expose', async () => {
    const activeStep = ref(1)
    const exposed = ref<StepsExpose>()
    const onChange = vi.fn()
    const items: StepsItem[] = [
      { label: 'Cart' },
      { label: 'Delivery' },
      { label: 'Payment' },
      { label: 'Done' }
    ]

    const host = mountComponent(() => h(TestSteps, {
      'ref': exposed,
      'modelValue': activeStep.value,
      'onUpdate:modelValue': (next: number) => {
        activeStep.value = next
      },
      'clickable': true,
      'linear': true,
      items,
      onChange
    }))

    const getButtons = () => host.querySelectorAll<HTMLButtonElement>('button.d1-steps__button')

    expect(getButtons()[0].disabled).toBe(false)
    expect(getButtons()[1].disabled).toBe(false)
    expect(getButtons()[2].disabled).toBe(true)
    expect(getButtons()[3].disabled).toBe(true)

    // Clicking locked future step does nothing
    getButtons()[2].click()
    await nextTick()
    expect(activeStep.value).toBe(1)
    expect(onChange).not.toHaveBeenCalled()

    // Exposed next() advances through linear wizard and unlocks step 2
    expect(exposed.value?.next()).toBe(2)
    await nextTick()
    expect(activeStep.value).toBe(2)
    expect(getButtons()[2].disabled).toBe(false)
    expect(getButtons()[3].disabled).toBe(true)

    // Clicking completed step 0 jumps back and re-locks later steps
    getButtons()[0].click()
    await nextTick()
    expect(activeStep.value).toBe(0)
    expect(getButtons()[1].disabled).toBe(true)

    // Exposed setCurrent and previous work cleanly with two-way binding
    expect(exposed.value?.setCurrent(3)).toBe(3)
    await nextTick()
    expect(activeStep.value).toBe(3)
    expect(exposed.value?.previous()).toBe(2)
    await nextTick()
    expect(activeStep.value).toBe(2)
  })

  it('supports keyboard Arrow/Home/End navigation across mounted buttons and skips disabled steps', async () => {
    const activeStep = ref(0)
    const items: StepsItem[] = [
      { label: 'Cart' },
      { label: 'Disabled step', disabled: true },
      { label: 'Payment' },
      { label: 'Done' }
    ]

    const host = mountComponent(() => h(
      TestSteps,
      {
        'modelValue': activeStep.value,
        'onUpdate:modelValue': (next: number) => {
          activeStep.value = next
        },
        'clickable': true,
        items
      },
      {
        default: () => h('button', { type: 'button', class: 'extra-slot-button' }, 'Help')
      }
    ))

    const buttons = host.querySelectorAll<HTMLButtonElement>('button.d1-steps__button')
    buttons[0].focus()

    buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
    await nextTick()
    expect(activeStep.value).toBe(2)
    expect(document.activeElement).toBe(buttons[2])

    buttons[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true }))
    await nextTick()
    expect(activeStep.value).toBe(3)
    expect(document.activeElement).toBe(buttons[3])

    buttons[3].dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true }))
    await nextTick()
    expect(activeStep.value).toBe(0)
    expect(document.activeElement).toBe(buttons[0])

    // Alt+ArrowRight and IME composition must not navigate
    buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', altKey: true, bubbles: true, cancelable: true }))
    buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', isComposing: true, bubbles: true, cancelable: true }))
    await nextTick()
    expect(activeStep.value).toBe(0)
  })

  it('distinguishes readonly from disabled across classes, button attributes, clicks, keys, and expose', async () => {
    const readonlyStep = ref(1)
    const disabledStep = ref(1)
    const readonlyExpose = ref<StepsExpose>()
    const disabledExpose = ref<StepsExpose>()
    const onReadonlyChange = vi.fn()
    const onDisabledChange = vi.fn()
    const items: StepsItem[] = [{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]

    const host = mountComponent(() => h('div', [
      h('div', { 'data-testid': 'readonly-wrapper' }, [
        h(TestSteps, {
          'ref': readonlyExpose,
          'modelValue': readonlyStep.value,
          'onUpdate:modelValue': (next: number) => {
            readonlyStep.value = next
          },
          'clickable': true,
          'readonly': true,
          items,
          'onChange': onReadonlyChange
        })
      ]),
      h('div', { 'data-testid': 'disabled-wrapper' }, [
        h(TestSteps, {
          'ref': disabledExpose,
          'modelValue': disabledStep.value,
          'onUpdate:modelValue': (next: number) => {
            disabledStep.value = next
          },
          'clickable': true,
          'disabled': true,
          items,
          'onChange': onDisabledChange
        })
      ])
    ]))

    // Readonly assertions
    const readonlyNav = host.querySelector('[data-testid="readonly-wrapper"] nav.d1-steps')
    expect(readonlyNav?.classList.contains('d1-steps--readonly')).toBe(true)
    expect(readonlyNav?.classList.contains('d1-steps--disabled')).toBe(false)
    const readonlyItems = host.querySelectorAll('[data-testid="readonly-wrapper"] li.d1-steps__item')
    readonlyItems.forEach((item) => {
      expect(item.classList.contains('d1-steps--disabled')).toBe(false)
    })
    const readonlyButtons = host.querySelectorAll<HTMLButtonElement>('[data-testid="readonly-wrapper"] button.d1-steps__button')
    expect(readonlyButtons[0].disabled).toBe(false)
    expect(readonlyButtons[0].getAttribute('aria-disabled')).toBe('true')
    readonlyButtons[0].click()
    readonlyButtons[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }))
    expect(readonlyExpose.value?.next()).toBe(1)
    expect(readonlyExpose.value?.previous()).toBe(1)
    expect(readonlyExpose.value?.setCurrent(2)).toBe(1)
    await nextTick()
    expect(readonlyStep.value).toBe(1)
    expect(onReadonlyChange).not.toHaveBeenCalled()

    // Disabled assertions
    const disabledNav = host.querySelector('[data-testid="disabled-wrapper"] nav.d1-steps')
    expect(disabledNav?.classList.contains('d1-steps--disabled')).toBe(true)
    const disabledItems = host.querySelectorAll('[data-testid="disabled-wrapper"] li.d1-steps__item')
    disabledItems.forEach((item) => {
      expect(item.classList.contains('d1-steps--disabled')).toBe(true)
    })
    const disabledButtons = host.querySelectorAll<HTMLButtonElement>('[data-testid="disabled-wrapper"] button.d1-steps__button')
    expect(disabledButtons[0].disabled).toBe(true)
    expect(disabledButtons[0].getAttribute('aria-disabled')).toBeNull()
    expect(disabledExpose.value?.next()).toBe(1)
    expect(disabledExpose.value?.setCurrent(2)).toBe(1)
    await nextTick()
    expect(disabledStep.value).toBe(1)
    expect(onDisabledChange).not.toHaveBeenCalled()
  })

  it('renders error status, dot, vertical direction, vertical labelPlacement, skeleton, and dynamic item shrinking', async () => {
    const items = ref<StepsItem[]>([
      { label: 'Order created' },
      { label: 'Payment declined', description: 'Check card details' },
      { label: 'Confirmation' }
    ])
    const activeStep = ref(2)

    const host = mountComponent(() => h(TestSteps, {
      'modelValue': activeStep.value,
      'onUpdate:modelValue': (next: number) => {
        activeStep.value = next
      },
      'direction': 'vertical',
      'labelPlacement': 'vertical',
      'dot': true,
      'status': 'error',
      'isSkeleton': true,
      'items': items.value
    }))

    const nav = host.querySelector('nav.d1-steps')
    expect(nav?.classList.contains('d1-steps--direction--vertical')).toBe(true)
    expect(nav?.classList.contains('d1-steps--labelPlacement--vertical')).toBe(true)
    expect(nav?.classList.contains('d1-steps--dot')).toBe(true)

    const activeItem = host.querySelectorAll('li.d1-steps__item')[2]
    expect(activeItem.getAttribute('aria-current')).toBe('step')
    expect(activeItem.getAttribute('aria-invalid')).toBe('true')
    expect(activeItem.classList.contains('d1-steps--status--error')).toBe(true)
    expect(activeItem.querySelector('.d1-steps--srOnly')?.textContent).toBe(' (Error)')
    expect(activeItem.querySelector('.d1-steps__indicator')?.classList.contains('d1-skeleton__background')).toBe(true)

    // Shrinking items clamps active step safely without errors
    items.value = [{ label: 'Only step' }]
    await nextTick()
    expect(host.querySelectorAll('li.d1-steps__item')).toHaveLength(1)
    expect(host.querySelector('li.d1-steps__item')?.getAttribute('aria-current')).toBe('step')
  })
})

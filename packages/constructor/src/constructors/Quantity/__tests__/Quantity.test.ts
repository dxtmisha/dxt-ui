// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import { TestQuantity, TestQuantityNativeInput } from './testComponents'

const dispatchMaskKey = (input: HTMLInputElement, key: string) => {
  const keydownEvent = new KeyboardEvent('keydown', { key, cancelable: true, bubbles: true })
  input.dispatchEvent(keydownEvent)

  if (!keydownEvent.defaultPrevented && (key === 'Backspace' || key.length === 1)) {
    const inputType = key === 'Backspace' ? 'deleteContentBackward' : 'insertText'
    const beforeInputEvent = new InputEvent('beforeinput', {
      data: key === 'Backspace' ? null : key,
      inputType,
      cancelable: true,
      bubbles: true
    })
    input.dispatchEvent(beforeInputEvent)
  }
}

describe('Quantity', () => {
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

  it('cycles through Add to cart -> increment -> decrement -> remove -> Add to cart with two-way v-model', async () => {
    const quantity = ref(0)
    const onAdd = vi.fn()
    const onIncrement = vi.fn()
    const onDecrement = vi.fn()
    const onRemove = vi.fn()
    const onChange = vi.fn()

    const host = mountComponent(() => h(TestQuantity, {
      'modelValue': quantity.value,
      'onUpdate:modelValue': (next: number) => {
        quantity.value = next
      },
      'language': 'en-US',
      onAdd,
      onIncrement,
      onDecrement,
      onRemove,
      onChange
    }))

    // Initial state (0): collapsed into Add to cart button
    const addButton = host.querySelector<HTMLButtonElement>('.d1-quantity__add')
    expect(addButton).not.toBeNull()
    expect(addButton?.textContent).toBe('Add to cart')
    expect(addButton?.dataset.icon).toBe('add_shopping_cart')
    expect(host.querySelector('.d1-quantity__decrement')).toBeNull()
    expect(host.querySelector('.d1-quantity__increment')).toBeNull()

    // Click Add to cart -> 1 (delete icon on decrement)
    addButton?.click()
    await nextTick()

    expect(quantity.value).toBe(1)
    expect(onAdd).toHaveBeenCalledTimes(1)
    expect(host.querySelector('.d1-quantity__add')).toBeNull()

    const decrementButton = host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')
    const incrementButton = host.querySelector<HTMLButtonElement>('.d1-quantity__increment')
    expect(decrementButton?.dataset.icon).toBe('delete')
    expect(decrementButton?.getAttribute('aria-label')).toBe('Delete')
    expect(decrementButton?.classList.contains('d1-quantity--remove')).toBe(true)
    expect(host.querySelector('.d1-quantity__value')?.textContent).toBe('1')

    // Click + -> 2 (minus icon on decrement)
    incrementButton?.click()
    await nextTick()

    expect(quantity.value).toBe(2)
    expect(onIncrement).toHaveBeenCalledTimes(1)
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')?.dataset.icon).toBe('remove')
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')?.getAttribute('aria-label')).toBe('Decrease')
    expect(host.querySelector('.d1-quantity__value')?.textContent).toBe('2')

    // Click - -> 1 (back to delete icon)
    host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')?.click()
    await nextTick()

    expect(quantity.value).toBe(1)
    expect(onDecrement).toHaveBeenCalledTimes(1)
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')?.dataset.icon).toBe('delete')

    // Click delete -> 0 (returns to Add to cart button)
    host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')?.click()
    await nextTick()

    expect(quantity.value).toBe(0)
    expect(onRemove).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledTimes(4)
    expect(host.querySelector('.d1-quantity__add')).not.toBeNull()
  })

  it('supports decimal weights, prefix/suffix, and max clamping', async () => {
    const quantity = ref(0)
    const host = mountComponent(() => h(TestQuantity, {
      'modelValue': quantity.value,
      'onUpdate:modelValue': (next: number) => {
        quantity.value = next
      },
      'min': 0.5,
      'step': 0.1,
      'max': 0.7,
      'prefix': '~',
      'suffix': 'kg',
      'language': 'en-US'
    }))

    host.querySelector<HTMLButtonElement>('.d1-quantity__add')?.click()
    await nextTick()
    expect(quantity.value).toBe(0.5)
    expect(host.querySelector('.d1-quantity__prefix')?.textContent).toBe('~')
    expect(host.querySelector('.d1-quantity__value')?.textContent).toBe('~0.5kg')
    expect(host.querySelector('.d1-quantity__suffix')?.textContent).toBe('kg')

    host.querySelector<HTMLButtonElement>('.d1-quantity__increment')?.click()
    await nextTick()
    expect(quantity.value).toBe(0.6)

    host.querySelector<HTMLButtonElement>('.d1-quantity__increment')?.click()
    await nextTick()
    expect(quantity.value).toBe(0.7)
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__increment')?.disabled).toBe(true)
  })

  it('keeps stepper visible at 0 when alwaysOpen is true and disables decrement when not removable', async () => {
    const quantity = ref(0)
    const host = mountComponent(() => h(TestQuantity, {
      'modelValue': quantity.value,
      'onUpdate:modelValue': (next: number) => {
        quantity.value = next
      },
      'alwaysOpen': true,
      'min': 1,
      'removable': false,
      'language': 'en-US'
    }))

    expect(host.querySelector('.d1-quantity__add')).toBeNull()
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')?.disabled).toBe(true)

    host.querySelector<HTMLButtonElement>('.d1-quantity__increment')?.click()
    await nextTick()
    expect(quantity.value).toBe(1)
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')?.disabled).toBe(true)
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')?.dataset.icon).toBe('remove')
  })

  it('supports masked decimal editing, blocks invalid characters and negative signs, and sets decimal mobile keyboard hints', async () => {
    const quantity = ref(1)
    const host = mountComponent(() => h(TestQuantity, {
      'modelValue': quantity.value,
      'onUpdate:modelValue': (next: number) => {
        quantity.value = next
      },
      'editable': true,
      'step': 0.5,
      'max': 5,
      'suffix': 'kg',
      'language': 'ru-RU'
    }))

    const mask = host.querySelector('.d1-quantity__mask')
    const input = host.querySelector<HTMLInputElement>('input[role="spinbutton"]')
    expect(mask).not.toBeNull()
    expect(input).not.toBeNull()
    expect(input?.getAttribute('inputmode')).toBe('decimal')
    expect(input?.getAttribute('pattern')).toBeNull()
    expect(input?.getAttribute('enterkeyhint')).toBe('done')
    expect(mask?.querySelector('.d1-mask__character')?.textContent).toBe('1,0')

    // Focus selects current value; typing letters and '-' is ignored, comma decimal '2,5' is accepted
    input!.focus()
    input!.setSelectionRange(0, input!.value.length)
    dispatchMaskKey(input!, '-')
    dispatchMaskKey(input!, 'a')
    dispatchMaskKey(input!, '2')
    input!.setSelectionRange(1, 1)
    dispatchMaskKey(input!, ',')
    dispatchMaskKey(input!, '5')
    dispatchMaskKey(input!, 'Enter')
    await nextTick()
    expect(quantity.value).toBe(2.5)
    expect(input?.value).toBe('2,5')

    // ArrowUp increments by step and updates mask
    dispatchMaskKey(input!, 'ArrowUp')
    await nextTick()
    expect(quantity.value).toBe(3)
    expect(mask?.querySelector('.d1-mask__character')?.textContent).toBe('3,0')

    // Type new digits and press Escape -> restores committed value in mask
    input!.setSelectionRange(0, input!.value.length)
    dispatchMaskKey(input!, '4')
    dispatchMaskKey(input!, 'Escape')
    await nextTick()
    expect(quantity.value).toBe(3)
    expect(mask?.querySelector('.d1-mask__character')?.textContent).toBe('3,0')

    // Type out-of-range value and blur -> clamps to max (5) and resets mask display
    input!.setSelectionRange(0, input!.value.length)
    dispatchMaskKey(input!, '9')
    input!.setSelectionRange(1, 1)
    dispatchMaskKey(input!, '9')
    input!.dispatchEvent(new FocusEvent('blur'))
    await nextTick()
    expect(quantity.value).toBe(5)
    expect(mask?.querySelector('.d1-mask__character')?.textContent).toBe('5,0')

    // External parent reset clears uncommitted draft and syncs mask
    input!.setSelectionRange(0, input!.value.length)
    dispatchMaskKey(input!, '4')
    quantity.value = 1
    await nextTick()
    expect(mask?.querySelector('.d1-mask__character')?.textContent).toBe('1,0')
  })

  it('enforces integer-only mask and numeric mobile keyboard hints when step and min are integers', async () => {
    const quantity = ref(2)
    const host = mountComponent(() => h(TestQuantity, {
      'modelValue': quantity.value,
      'onUpdate:modelValue': (next: number) => {
        quantity.value = next
      },
      'editable': true,
      'step': 1,
      'max': 99,
      'language': 'en-US'
    }))

    const input = host.querySelector<HTMLInputElement>('input[role="spinbutton"]')
    expect(input).not.toBeNull()
    expect(input?.getAttribute('inputmode')).toBe('numeric')
    expect(input?.getAttribute('pattern')).toBe('[0-9]*')
    expect(input?.getAttribute('enterkeyhint')).toBe('done')

    // Decimal dot, comma, minus and letters are rejected; digits '1' and '5' become 15 even on rapid Enter
    input!.focus()
    input!.setSelectionRange(0, input!.value.length)
    dispatchMaskKey(input!, '1')
    input!.setSelectionRange(1, 1)
    dispatchMaskKey(input!, '.')
    dispatchMaskKey(input!, ',')
    dispatchMaskKey(input!, '-')
    dispatchMaskKey(input!, 'x')
    dispatchMaskKey(input!, '5')
    dispatchMaskKey(input!, 'Enter')
    await nextTick()

    expect(quantity.value).toBe(15)
    expect(input?.value).toBe('15')
  })

  it('merges maskAttrs.inputAttrs without clobbering spinbutton ARIA or mobile keyboard attributes', () => {
    const host = mountComponent(() => h(TestQuantity, {
      value: 2,
      editable: true,
      step: 1,
      maskAttrs: {
        inputAttrs: {
          'data-custom': 'mask-test'
        } as Record<string, unknown>
      }
    }))

    const input = host.querySelector<HTMLInputElement>('input[role="spinbutton"]')
    expect(input).not.toBeNull()
    expect(input?.getAttribute('data-custom')).toBe('mask-test')
    expect(input?.getAttribute('inputmode')).toBe('numeric')
    expect(input?.getAttribute('pattern')).toBe('[0-9]*')
    expect(input?.getAttribute('enterkeyhint')).toBe('done')
  })

  it('falls back to native input when mask component is not registered', async () => {
    const quantity = ref(1)
    const host = mountComponent(() => h(TestQuantityNativeInput, {
      'modelValue': quantity.value,
      'onUpdate:modelValue': (next: number) => {
        quantity.value = next
      },
      'editable': true,
      'step': 0.5,
      'max': 5
    }))

    const input = host.querySelector<HTMLInputElement>('.d1-quantity__input')
    expect(input).not.toBeNull()
    expect(input?.getAttribute('inputmode')).toBe('decimal')

    input!.value = '2,5'
    input!.dispatchEvent(new Event('input', { bubbles: true }))
    input!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', cancelable: true }))
    await nextTick()
    expect(quantity.value).toBe(2.5)
    expect(input?.value).toBe('2.5')
  })

  it('merges custom button attrs, supports slots, and propagates isSkeleton', async () => {
    const host = mountComponent(() => h(TestQuantity, {
      value: 0,
      textAddToCart: 'Buy now',
      isSkeleton: true,
      buttonAddAttrs: {
        primary: true
      }
    }))

    const root = host.querySelector<HTMLDivElement>('.d1-quantity')
    const addButton = host.querySelector<HTMLButtonElement>('.d1-quantity__add')
    expect(root?.classList.contains('d1-skeleton__background')).toBe(false)
    expect(addButton?.textContent).toBe('Buy now')
    expect(addButton?.dataset.primary).toBe('true')
    expect(addButton?.dataset.skeleton).toBe('true')
    expect(host.querySelector('.d1-quantity__value')).toBeNull()

    const slottedHost = mountComponent(() => h(
      TestQuantity,
      { value: 2 },
      {
        decrement: ({ decrement }: { decrement: () => number }) => h('button', { class: 'custom-decrement', onClick: decrement }, '-'),
        value: ({ value }: { value: number }) => h('strong', { class: 'custom-value' }, `${value} items`),
        increment: ({ increment }: { increment: () => number }) => h('button', { class: 'custom-increment', onClick: increment }, '+')
      }
    ))

    expect(slottedHost.querySelector('.custom-value')?.textContent).toBe('2 items')
    slottedHost.querySelector<HTMLButtonElement>('.custom-increment')?.click()
    await nextTick()
    expect(slottedHost.querySelector('.custom-value')?.textContent).toBe('3 items')
  })

  it('applies valueClasses skeleton class to __value in active stepper mode instead of root and toggles reactively', async () => {
    const quantity = ref(0)
    const isSkeleton = ref(true)
    const editable = ref(false)

    const host = mountComponent(() => h(TestQuantity, {
      'modelValue': quantity.value,
      'onUpdate:modelValue': (next: number) => {
        quantity.value = next
      },
      'isSkeleton': isSkeleton.value,
      'editable': editable.value,
      'language': 'en-US'
    }))

    // Collapsed mode: skeleton is applied to the Add to cart button, never to the root
    const root = host.querySelector<HTMLDivElement>('.d1-quantity')
    expect(root?.classList.contains('d1-skeleton__background')).toBe(false)
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__add')?.dataset.skeleton).toBe('true')
    expect(host.querySelector('.d1-quantity__value')).toBeNull()

    // Active non-editable stepper: __value receives d1-skeleton__background, buttons receive isSkeleton, root stays clean
    quantity.value = 2
    await nextTick()

    expect(root?.classList.contains('d1-skeleton__background')).toBe(false)
    const valueSpan = host.querySelector<HTMLElement>('.d1-quantity__value')
    expect(valueSpan?.tagName).toBe('SPAN')
    expect(valueSpan?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')?.dataset.skeleton).toBe('true')
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__increment')?.dataset.skeleton).toBe('true')

    // Active editable stepper: <label> __value also receives d1-skeleton__background
    editable.value = true
    await nextTick()

    const valueLabel = host.querySelector<HTMLElement>('.d1-quantity__value')
    expect(valueLabel?.tagName).toBe('LABEL')
    expect(valueLabel?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(root?.classList.contains('d1-skeleton__background')).toBe(false)

    // Disabling isSkeleton removes the skeleton class from __value and clears button skeleton state
    isSkeleton.value = false
    await nextTick()

    expect(host.querySelector<HTMLElement>('.d1-quantity__value')?.classList.contains('d1-skeleton__background')).toBe(false)
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__decrement')?.dataset.skeleton).toBeUndefined()
    expect(host.querySelector<HTMLButtonElement>('.d1-quantity__increment')?.dataset.skeleton).toBeUndefined()
  })

  it('renders an icon-only add button with aria-label when labelHide is enabled', async () => {
    const quantity = ref(0)
    const host = mountComponent(() => h(TestQuantity, {
      'modelValue': quantity.value,
      'onUpdate:modelValue': (next: number) => {
        quantity.value = next
      },
      'labelHide': true,
      'iconAdd': 'add',
      'textAddToCart': 'Add apple'
    }))

    const addButton = host.querySelector<HTMLButtonElement>('.d1-quantity__add')
    expect(addButton?.textContent).toBe('')
    expect(addButton?.dataset.icon).toBe('add')
    expect(addButton?.getAttribute('aria-label')).toBe('Add apple')

    addButton?.click()
    await nextTick()
    expect(quantity.value).toBe(1)
  })
})

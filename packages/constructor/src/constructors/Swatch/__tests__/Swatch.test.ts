// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import type { SwatchEventData, SwatchItem, SwatchValue } from '../basicTypes'
import type { SwatchExpose } from '../types'
import { TestSwatch } from './testComponents'

const colorItems: SwatchItem[] = [
  { value: 'forest', label: 'Forest Green', color: '#2e6f40' },
  { value: 'cream', label: 'Cream', color: '#f5f0e6' },
  { value: 'navy', label: 'Navy', color: '#1b365d', outOfStock: true },
  { value: 'black', label: 'Black', color: '#111111', disabled: true }
]

describe('Swatch', () => {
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

  it('synchronizes single selection and allowEmpty deselection through two-way v-model and emits', async () => {
    const modelValue = ref<SwatchValue>('forest')
    const allowEmpty = ref(false)
    const onUpdateModelValue = vi.fn((nextValue: SwatchValue) => {
      modelValue.value = nextValue
    })
    const onUpdateValue = vi.fn()
    const onChange = vi.fn()

    const host = mountComponent(() => h(TestSwatch, {
      'modelValue': modelValue.value,
      'allowEmpty': allowEmpty.value,
      'label': 'Color',
      'items': colorItems,
      'onUpdate:modelValue': onUpdateModelValue,
      'onUpdate:value': onUpdateValue,
      onChange
    }))

    const buttons = host.querySelectorAll<HTMLButtonElement>('.d1-swatch__item')
    expect(host.querySelector('.d1-swatch__list')?.getAttribute('aria-readonly')).toBeNull()
    expect(buttons.length).toBe(4)
    expect(buttons[0]?.getAttribute('aria-checked')).toBe('true')
    expect(buttons[0]?.tabIndex).toBe(0)
    expect(buttons[1]?.tabIndex).toBe(-1)
    expect(buttons[2]?.disabled).toBe(true)
    expect(buttons[3]?.disabled).toBe(true)
    expect(host.querySelector('.d1-swatch__selectedLabel')?.textContent).toBe('Forest Green')

    // Clicking active option with allowEmpty=false does not emit or clear
    buttons[0]?.click()
    await nextTick()
    expect(modelValue.value).toBe('forest')
    expect(onChange).not.toHaveBeenCalled()

    // Clicking second option updates v-model, emits update:modelValue, update:value, change
    buttons[1]?.click()
    await nextTick()
    expect(modelValue.value).toBe('cream')
    expect(onUpdateModelValue).toHaveBeenCalledWith('cream')
    expect(onUpdateValue).toHaveBeenCalledWith('cream')
    expect(onChange).toHaveBeenCalledWith('cream', {
      value: 'cream',
      item: colorItems[1],
      selected: true
    } satisfies SwatchEventData)
    expect(buttons[0]?.tabIndex).toBe(-1)
    expect(buttons[1]?.tabIndex).toBe(0)
    expect(buttons[1]?.getAttribute('aria-checked')).toBe('true')
    expect(host.querySelector('.d1-swatch__selectedLabel')?.textContent).toBe('Cream')

    // Clicking active option with allowEmpty=true deselects to undefined
    allowEmpty.value = true
    await nextTick()
    buttons[1]?.click()
    await nextTick()

    expect(modelValue.value).toBeUndefined()
    expect(onUpdateModelValue).toHaveBeenLastCalledWith(undefined)
    expect(onUpdateValue).toHaveBeenLastCalledWith(undefined)
    expect(onChange).toHaveBeenLastCalledWith(undefined, {
      value: undefined,
      item: colorItems[1],
      selected: false
    } satisfies SwatchEventData)
    expect(host.querySelector('.d1-swatch__selectedLabel')).toBeNull()
    expect(buttons[0]?.tabIndex).toBe(0)
  })

  it('supports multiple selection with two-way array v-model and comma-joined selectedLabel', async () => {
    const selectedWeights = ref<SwatchValue>(['500g'])
    const onChange = vi.fn()
    const sizeItems: SwatchItem[] = [
      { value: '250g', label: '250 g' },
      { value: '500g', label: '500 g', caption: 'Popular' },
      { value: '1kg', label: '1 kg', outOfStock: true }
    ]

    const host = mountComponent(() => h(TestSwatch, {
      'modelValue': selectedWeights.value,
      'onUpdate:modelValue': (nextValue: SwatchValue) => {
        selectedWeights.value = nextValue
      },
      'multiple': true,
      'label': 'Weight',
      'shape': 'pill',
      'items': sizeItems,
      onChange
    }))

    const list = host.querySelector('.d1-swatch__list')
    expect(list?.getAttribute('role')).toBe('group')

    const buttons = host.querySelectorAll<HTMLButtonElement>('.d1-swatch__item')
    expect(buttons[0]?.getAttribute('aria-pressed')).toBe('false')
    expect(buttons[1]?.getAttribute('aria-pressed')).toBe('true')
    expect(buttons[1]?.getAttribute('aria-label')).toBe('500 g, Popular')
    expect(buttons[2]?.disabled).toBe(true)

    buttons[0]?.click()
    await nextTick()
    expect(selectedWeights.value).toEqual(['500g', '250g'])
    expect(host.querySelector('.d1-swatch__selectedLabel')?.textContent).toBe('250 g, 500 g')
    expect(buttons[0]?.getAttribute('aria-pressed')).toBe('true')
    expect(onChange).toHaveBeenCalledTimes(1)

    buttons[1]?.click()
    await nextTick()
    expect(selectedWeights.value).toEqual(['250g'])
    expect(host.querySelector('.d1-swatch__selectedLabel')?.textContent).toBe('250 g')
    expect(buttons[1]?.getAttribute('aria-pressed')).toBe('false')
  })

  it('supports keyboard arrow navigation and roving focus while skipping disabled and out-of-stock buttons', async () => {
    const selected = ref<SwatchValue>('forest')
    const host = mountComponent(() => h(
      TestSwatch,
      {
        'modelValue': selected.value,
        'onUpdate:modelValue': (nextValue: SwatchValue) => {
          selected.value = nextValue
        },
        'items': colorItems
      },
      {
        label: () => h('button', { type: 'button', class: 'header-help-button' }, 'Help')
      }
    ))

    const buttons = host.querySelectorAll<HTMLButtonElement>('.d1-swatch__item')
    buttons[0]!.focus()
    expect(document.activeElement).toBe(buttons[0])

    // ArrowRight moves to 'cream' (index 1)
    buttons[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true, bubbles: true }))
    await nextTick()
    expect(selected.value).toBe('cream')
    expect(document.activeElement).toBe(buttons[1])
    expect(buttons[1]?.tabIndex).toBe(0)

    // ArrowRight skips outOfStock (index 2) and disabled (index 3), wrapping to 'forest' (index 0)
    buttons[1]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true, bubbles: true }))
    await nextTick()
    expect(selected.value).toBe('forest')
    expect(document.activeElement).toBe(buttons[0])

    // End jumps to last enabled item ('cream' at index 1)
    buttons[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', cancelable: true, bubbles: true }))
    await nextTick()
    expect(selected.value).toBe('cream')
    expect(document.activeElement).toBe(buttons[1])

    // Home jumps back to first enabled item ('forest' at index 0)
    buttons[1]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', cancelable: true, bubbles: true }))
    await nextTick()
    expect(selected.value).toBe('forest')
    expect(document.activeElement).toBe(buttons[0])
  })

  it('distinguishes readonly (focusable, aria-readonly, aria-disabled, non-mutating) from disabled', async () => {
    const selected = ref<SwatchValue>('forest')
    const readonlyFlag = ref(true)
    const disabledFlag = ref(false)
    const onChange = vi.fn()

    const host = mountComponent(() => h(TestSwatch, {
      'modelValue': selected.value,
      'onUpdate:modelValue': (nextValue: SwatchValue) => {
        selected.value = nextValue
      },
      'readonly': readonlyFlag.value,
      'disabled': disabledFlag.value,
      'items': colorItems.slice(0, 2),
      onChange
    }))

    const list = host.querySelector('.d1-swatch__list')
    const buttons = host.querySelectorAll<HTMLButtonElement>('.d1-swatch__item')

    expect(list?.getAttribute('aria-readonly')).toBe('true')
    expect(buttons[0]?.disabled).toBe(false)
    expect(buttons[0]?.getAttribute('aria-disabled')).toBe('true')
    expect(buttons[1]?.disabled).toBe(false)
    expect(buttons[1]?.getAttribute('aria-disabled')).toBe('true')

    // Click and ArrowRight do not mutate selection in readonly, while ArrowRight still moves focus
    buttons[1]?.click()
    await nextTick()
    expect(selected.value).toBe('forest')
    expect(onChange).not.toHaveBeenCalled()

    buttons[0]!.focus()
    buttons[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true, bubbles: true }))
    await nextTick()
    expect(selected.value).toBe('forest')
    expect(document.activeElement).toBe(buttons[1])

    // Switch to disabled: native disabled is applied, aria-readonly is cleared
    readonlyFlag.value = false
    disabledFlag.value = true
    await nextTick()
    expect(list?.getAttribute('aria-readonly')).toBeNull()
    expect(buttons[0]?.disabled).toBe(true)
    expect(buttons[1]?.disabled).toBe(true)
    expect(buttons[0]?.getAttribute('aria-disabled')).toBeNull()
  })

  it('unlocks out-of-stock clicks when allowOutOfStockClick is true and respects custom textUnavailable', async () => {
    const selected = ref<SwatchValue>('forest')
    const host = mountComponent(() => h(TestSwatch, {
      'modelValue': selected.value,
      'onUpdate:modelValue': (nextValue: SwatchValue) => {
        selected.value = nextValue
      },
      'allowOutOfStockClick': true,
      'textUnavailable': 'Sold out',
      'items': colorItems
    }))

    const buttons = host.querySelectorAll<HTMLButtonElement>('.d1-swatch__item')
    expect(buttons[2]?.disabled).toBe(false)
    expect(buttons[2]?.classList.contains('d1-swatch--outOfStock')).toBe(true)
    expect(buttons[2]?.getAttribute('aria-label')).toBe('Navy, Sold out')
    expect(buttons[2]?.querySelector('.d1-swatch__strike')).not.toBeNull()
    // Explicitly disabled item stays disabled
    expect(buttons[3]?.disabled).toBe(true)

    buttons[2]?.click()
    await nextTick()
    expect(selected.value).toBe('navy')
    expect(buttons[2]?.classList.contains('d1-swatch--selected')).toBe(true)
  })

  it('strips malicious CSS color payloads from inline styles and safely falls back to text swatch', () => {
    const host = mountComponent(() => h(TestSwatch, {
      items: [
        {
          value: 'evil',
          label: 'Malicious',
          color: 'red; background-image: url(https://evil.example/track.png)',
          colorSecondary: 'blue} body { display: none'
        },
        {
          value: 'safe',
          label: 'Safe',
          color: 'oklch(0.65 0.15 240)'
        }
      ]
    }))

    const buttons = host.querySelectorAll<HTMLButtonElement>('.d1-swatch__item')
    expect(buttons[0]?.getAttribute('style')).toBeNull()
    expect(buttons[0]?.classList.contains('d1-swatch--visual')).toBe(false)
    expect(buttons[0]?.querySelector('.d1-swatch__text')?.textContent).toBe('Malicious')
    expect(buttons[0]?.querySelector('.d1-swatch__swatchSecondary')).toBeNull()

    expect(buttons[1]?.style.getPropertyValue('--d1-swatch-sys-color')).toBe('oklch(0.65 0.15 240)')
    expect(buttons[1]?.classList.contains('d1-swatch--visual')).toBe(true)
  })

  it('toggles isSkeleton classes reactively and supports exposed select()/clear() with two-way v-model', async () => {
    const selected = ref<SwatchValue>(0)
    const isSkeleton = ref(true)
    const exposed = ref<SwatchExpose>()
    const numericItems: SwatchItem[] = [
      { value: 0, label: '0', color: '#2e6f40' },
      { value: 1, label: '1', color: '#f5f0e6' }
    ]

    const host = mountComponent(() => h(TestSwatch, {
      'ref': exposed,
      'modelValue': selected.value,
      'onUpdate:modelValue': (nextValue: SwatchValue) => {
        selected.value = nextValue
      },
      'label': 'Level',
      'isSkeleton': isSkeleton.value,
      'items': numericItems
    }))

    expect(host.querySelector('.d1-swatch__label')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(host.querySelector('.d1-swatch__selectedLabel')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(host.querySelector('.d1-swatch__item')?.classList.contains('d1-skeleton__background')).toBe(true)

    isSkeleton.value = false
    await nextTick()
    expect(host.querySelector('[class*="d1-skeleton__"]')).toBeNull()

    // Exposed select() and clear() update v-model and DOM
    expect(exposed.value?.select(1)).toBe(1)
    await nextTick()
    expect(selected.value).toBe(1)
    expect(exposed.value?.getValue()).toBe(1)
    expect(host.querySelector('.d1-swatch__selectedLabel')?.textContent).toBe('1')

    exposed.value?.clear()
    await nextTick()
    expect(selected.value).toBeUndefined()
    expect(exposed.value?.getValue()).toBeUndefined()
    expect(host.querySelector('.d1-swatch__selectedLabel')).toBeNull()
  })
})

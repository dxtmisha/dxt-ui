// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import { TestSelectionCard } from './testComponents'
import type { SelectionCardEventData, SelectionCardValue } from '../basicTypes'
import type { SelectionCardExpose } from '../types'

describe('SelectionCard', () => {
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

  it('toggles standalone selection with two-way v-model feedback loop', async () => {
    const checked = ref(false)
    const onChange = vi.fn<(selected: boolean, data: SelectionCardEventData) => void>()

    const host = mountComponent(() => h(TestSelectionCard, {
      'modelValue': checked.value,
      'onUpdate:modelValue': (next: boolean) => {
        checked.value = next
      },
      'label': 'Priority handling',
      'meta': '+$2.00',
      onChange
    }))

    const root = host.querySelector<HTMLLabelElement>('.d1-selectionCard')!
    const input = host.querySelector<HTMLInputElement>('.d1-selectionCard__input')!

    expect(root.classList.contains('d1-selectionCard--multiple')).toBe(true)
    expect(root.classList.contains('d1-selectionCard--selected')).toBe(false)
    expect(input.type).toBe('checkbox')
    expect(input.checked).toBe(false)

    // First click selects the card
    root.click()
    await nextTick()

    expect(checked.value).toBe(true)
    expect(root.classList.contains('d1-selectionCard--selected')).toBe(true)
    expect(input.checked).toBe(true)
    expect(onChange).toHaveBeenCalledWith(true, {
      selected: true,
      value: true,
      valueVariant: undefined
    })

    // Second click deselects the card
    root.click()
    await nextTick()

    expect(checked.value).toBe(false)
    expect(root.classList.contains('d1-selectionCard--selected')).toBe(false)
    expect(input.checked).toBe(false)
    expect(onChange).toHaveBeenLastCalledWith(false, {
      selected: false,
      value: false,
      valueVariant: undefined
    })
  })

  it('switches single selection across a radio group with two-way v-model:selected', async () => {
    const selected = ref<SelectionCardValue>('courier')
    const onChange = vi.fn()

    const host = mountComponent(() => h('div', [
      h(TestSelectionCard, {
        'selected': selected.value,
        'onUpdate:selected': (next: SelectionCardValue) => {
          selected.value = next
        },
        'name': 'delivery',
        'valueVariant': 'courier',
        'label': 'Courier',
        'data-testid': 'card-courier',
        onChange
      }),
      h(TestSelectionCard, {
        'selected': selected.value,
        'onUpdate:selected': (next: SelectionCardValue) => {
          selected.value = next
        },
        'name': 'delivery',
        'valueVariant': 'pickup',
        'label': 'Store pickup',
        'data-testid': 'card-pickup',
        onChange
      })
    ]))

    const courier = host.querySelector<HTMLLabelElement>('[data-testid="card-courier"]')!
    const pickup = host.querySelector<HTMLLabelElement>('[data-testid="card-pickup"]')!

    expect(courier.classList.contains('d1-selectionCard--selected')).toBe(true)
    expect(courier.classList.contains('d1-selectionCard--multiple')).toBe(false)
    expect(courier.querySelector<HTMLInputElement>('input')?.type).toBe('radio')
    expect(pickup.classList.contains('d1-selectionCard--selected')).toBe(false)

    // Clicking already selected radio card does not emit change or deselect
    courier.click()
    await nextTick()
    expect(selected.value).toBe('courier')
    expect(onChange).not.toHaveBeenCalled()

    // Clicking another radio card switches group value
    pickup.click()
    await nextTick()
    expect(selected.value).toBe('pickup')
    expect(courier.classList.contains('d1-selectionCard--selected')).toBe(false)
    expect(pickup.classList.contains('d1-selectionCard--selected')).toBe(true)
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith(true, {
      selected: true,
      value: 'pickup',
      valueVariant: 'pickup'
    })

    // External parent reset clears selection across the group
    selected.value = undefined
    await nextTick()
    expect(courier.classList.contains('d1-selectionCard--selected')).toBe(false)
    expect(pickup.classList.contains('d1-selectionCard--selected')).toBe(false)
  })

  it('toggles multiple selections in a checkbox group with two-way v-model:selected', async () => {
    const addons = ref<(string | number)[]>(['gift'])

    const host = mountComponent(() => h('div', [
      h(TestSelectionCard, {
        'selected': addons.value,
        'onUpdate:selected': (next: SelectionCardValue) => {
          addons.value = Array.isArray(next) ? next : []
        },
        'multiple': true,
        'name': 'addons',
        'valueVariant': 'gift',
        'label': 'Gift wrap',
        'data-testid': 'addon-gift'
      }),
      h(TestSelectionCard, {
        'selected': addons.value,
        'onUpdate:selected': (next: SelectionCardValue) => {
          addons.value = Array.isArray(next) ? next : []
        },
        'multiple': true,
        'name': 'addons',
        'valueVariant': 'card',
        'label': 'Greeting card',
        'data-testid': 'addon-card'
      })
    ]))

    const gift = host.querySelector<HTMLLabelElement>('[data-testid="addon-gift"]')!
    const card = host.querySelector<HTMLLabelElement>('[data-testid="addon-card"]')!

    expect(gift.classList.contains('d1-selectionCard--selected')).toBe(true)
    expect(gift.classList.contains('d1-selectionCard--multiple')).toBe(true)
    expect(card.classList.contains('d1-selectionCard--selected')).toBe(false)

    card.click()
    await nextTick()
    expect(addons.value).toEqual(['gift', 'card'])
    expect(card.classList.contains('d1-selectionCard--selected')).toBe(true)

    gift.click()
    await nextTick()
    expect(addons.value).toEqual(['card'])
    expect(gift.classList.contains('d1-selectionCard--selected')).toBe(false)
    expect(card.classList.contains('d1-selectionCard--selected')).toBe(true)
  })

  it('supports numeric valueVariant: 0 and uncontrolled :value="true"', async () => {
    const tier = ref<SelectionCardValue>(0)

    const host = mountComponent(() => h('div', [
      h(TestSelectionCard, {
        'modelSelected': tier.value,
        'onUpdate:modelSelected': (next: SelectionCardValue) => {
          tier.value = next
        },
        'name': 'tier',
        'valueVariant': 0,
        'label': 'Free tier',
        'data-testid': 'tier-zero'
      }),
      h(TestSelectionCard, {
        'modelSelected': tier.value,
        'onUpdate:modelSelected': (next: SelectionCardValue) => {
          tier.value = next
        },
        'name': 'tier',
        'valueVariant': 1,
        'label': 'Pro tier',
        'data-testid': 'tier-one'
      }),
      h(TestSelectionCard, {
        'value': true,
        'label': 'Preselected uncontrolled',
        'data-testid': 'uncontrolled-true'
      })
    ]))

    const tierZero = host.querySelector<HTMLLabelElement>('[data-testid="tier-zero"]')!
    const tierOne = host.querySelector<HTMLLabelElement>('[data-testid="tier-one"]')!
    const uncontrolled = host.querySelector<HTMLLabelElement>('[data-testid="uncontrolled-true"]')!

    expect(tierZero.classList.contains('d1-selectionCard--selected')).toBe(true)
    expect(tierZero.querySelector<HTMLInputElement>('input')?.value).toBe('0')
    expect(uncontrolled.classList.contains('d1-selectionCard--selected')).toBe(true)
    expect(uncontrolled.querySelector<HTMLInputElement>('input')?.checked).toBe(true)

    tierOne.click()
    await nextTick()
    expect(tier.value).toBe(1)

    tierZero.click()
    await nextTick()
    expect(tier.value).toBe(0)

    uncontrolled.click()
    await nextTick()
    expect(uncontrolled.classList.contains('d1-selectionCard--selected')).toBe(false)
  })

  it('prevents state mutation on disabled and readonly cards while keeping readonly focusable', async () => {
    const disabledModel = ref(false)
    const readonlyModel = ref(true)
    const readonlyRef = ref<SelectionCardExpose>()
    const onChange = vi.fn()

    const host = mountComponent(() => h('div', [
      h(TestSelectionCard, {
        'modelValue': disabledModel.value,
        'onUpdate:modelValue': (next: boolean) => {
          disabledModel.value = next
        },
        'disabled': true,
        'label': 'Disabled option',
        'data-testid': 'disabled-card',
        onChange
      }),
      h(TestSelectionCard, {
        'ref': readonlyRef,
        'modelValue': readonlyModel.value,
        'onUpdate:modelValue': (next: boolean) => {
          readonlyModel.value = next
        },
        'readonly': true,
        'label': 'Readonly option',
        'data-testid': 'readonly-card',
        onChange
      })
    ]))

    const disabledCard = host.querySelector<HTMLLabelElement>('[data-testid="disabled-card"]')!
    const disabledInput = disabledCard.querySelector<HTMLInputElement>('input')!
    const readonlyCard = host.querySelector<HTMLLabelElement>('[data-testid="readonly-card"]')!
    const readonlyInput = readonlyCard.querySelector<HTMLInputElement>('input')!

    expect(disabledCard.classList.contains('d1-selectionCard--disabled')).toBe(true)
    expect(disabledInput.disabled).toBe(true)
    expect(readonlyCard.classList.contains('d1-selectionCard--readonly')).toBe(true)
    expect(readonlyInput.disabled).toBe(false)
    expect(readonlyInput.getAttribute('aria-readonly')).toBe('true')

    disabledCard.click()
    readonlyCard.click()
    await nextTick()

    expect(disabledModel.value).toBe(false)
    expect(readonlyModel.value).toBe(true)
    expect(readonlyInput.checked).toBe(true)
    expect(readonlyRef.value?.toggle()).toBe(true)
    expect(onChange).not.toHaveBeenCalled()

    readonlyRef.value?.focus()
    expect(document.activeElement).toBe(readonlyInput)
  })

  it('applies invalid, indicatorPosition="end", horizontal, compact, block, indicatorHide, isSkeleton and expose toggle', async () => {
    const selected = ref(false)
    const isSkeleton = ref(true)
    const exposed = ref<SelectionCardExpose>()

    const host = mountComponent(() => h(TestSelectionCard, {
      'ref': exposed,
      'modelValue': selected.value,
      'onUpdate:modelValue': (next: boolean) => {
        selected.value = next
      },
      'invalid': true,
      'indicatorPosition': 'end',
      'horizontal': true,
      'compact': true,
      'block': true,
      'isSkeleton': isSkeleton.value,
      'label': 'Configured card',
      'caption': 'Please select an option',
      'class': 'custom-card',
      'data-testid': 'configured-card'
    }))

    const card = host.querySelector<HTMLLabelElement>('[data-testid="configured-card"]')!
    const input = card.querySelector<HTMLInputElement>('input')!

    expect(card.classList.contains('custom-card')).toBe(true)
    expect(card.classList.contains('d1-selectionCard--invalid')).toBe(true)
    expect(card.classList.contains('d1-selectionCard--indicatorPosition--end')).toBe(true)
    expect(card.classList.contains('d1-selectionCard--horizontal')).toBe(true)
    expect(card.classList.contains('d1-selectionCard--compact')).toBe(true)
    expect(card.classList.contains('d1-selectionCard--block')).toBe(true)
    expect(card.classList.contains('d1-skeleton__border')).toBe(true)
    expect(input.getAttribute('aria-invalid')).toBe('true')

    isSkeleton.value = false
    await nextTick()
    expect(card.classList.contains('d1-skeleton__border')).toBe(false)
    expect(card.querySelector('.d1-selectionCard__label')?.classList.contains('d1-skeleton__text')).toBe(false)

    expect(exposed.value?.toggle()).toBe(true)
    await nextTick()
    expect(selected.value).toBe(true)
    expect(exposed.value?.isSelected()).toBe(true)
    expect(card.classList.contains('d1-selectionCard--selected')).toBe(true)

    const hiddenIndicatorHost = mountComponent(() => h(TestSelectionCard, {
      indicatorHide: true,
      label: 'No indicator'
    }))
    expect(hiddenIndicatorHost.querySelector('.d1-selectionCard--indicatorHide')).not.toBeNull()
    expect(hiddenIndicatorHost.querySelector('.d1-selectionCard__indicator')).toBeNull()
  })
})

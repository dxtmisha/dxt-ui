// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, ref, type ShallowUnwrapRef } from 'vue'

import { TestSteps, TestStepsWithoutIcon } from './testComponents'
import type { StepsSlotData } from '../basicTypes'
import type { StepsExpose } from '../types'

describe('StepsDesign', () => {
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

  it('renders nav/ol/li structure, connectors, indicators, icons, sr-only status text, and handles numeric 0/empty keys', () => {
    const host = mountComponent(() => h(TestSteps, {
      value: 1,
      iconAttrs: { size: 'sm' },
      items: [
        { value: 0, label: 'Cart', caption: 'Step 1', description: '3 items' },
        { value: '', label: 'Delivery', icon: { icon: 'local_shipping', turn: true } },
        { value: 'payment', label: 'Payment', status: 'error', description: 'Card declined' },
        { label: 'Done' }
      ]
    }))

    const nav = host.querySelector('nav.d1-steps')
    expect(nav).not.toBeNull()
    expect(nav?.getAttribute('aria-label')).toBe('Navigation')

    const list = host.querySelector('ol.d1-steps__list')
    expect(list).not.toBeNull()

    const items = host.querySelectorAll('li.d1-steps__item')
    expect(items).toHaveLength(4)

    // Non-clickable renders div triggers instead of buttons
    expect(host.querySelectorAll('button.d1-steps__button')).toHaveLength(0)
    expect(host.querySelectorAll('div.d1-steps__button')).toHaveLength(4)

    // Connectors rendered on all items except last, with aria-hidden="true"
    const connectors = host.querySelectorAll('.d1-steps__connector')
    expect(connectors).toHaveLength(3)
    expect(items[3].querySelector('.d1-steps__connector')).toBeNull()
    connectors.forEach((connector) => {
      expect(connector.getAttribute('aria-hidden')).toBe('true')
    })

    // Step 0: finish icon, caption, description, sr-only '(Completed)'
    const finishIcon = items[0].querySelector('[data-mock-icon="true"]')
    expect(finishIcon?.getAttribute('data-icon')).toBe('check')
    expect(finishIcon?.getAttribute('data-size')).toBe('sm')
    expect(items[0].querySelector('.d1-steps__caption')?.textContent).toBe('Step 1')
    expect(items[0].querySelector('.d1-steps__description')?.textContent).toBe('3 items')
    expect(items[0].querySelector('.d1-steps--srOnly')?.textContent).toBe(' (Completed)')

    // Step 1: active custom object icon via getBind + aria-current="step", no sr-only suffix
    expect(items[1].getAttribute('aria-current')).toBe('step')
    const customIcon = items[1].querySelector('[data-mock-icon="true"]')
    expect(customIcon?.getAttribute('data-icon')).toBe('local_shipping')
    expect(customIcon?.getAttribute('data-turn')).toBe('true')
    expect(customIcon?.getAttribute('data-size')).toBe('sm')
    expect(items[1].querySelector('.d1-steps--srOnly')).toBeNull()

    // Step 2: error icon, aria-invalid="true", sr-only '(Error)'
    expect(items[2].getAttribute('aria-invalid')).toBe('true')
    expect(items[2].querySelector('[data-mock-icon="true"]')?.getAttribute('data-icon')).toBe('close')
    expect(items[2].querySelector('.d1-steps--srOnly')?.textContent).toBe(' (Error)')

    // Step 3: wait step renders 1-based step number, no sr-only suffix
    expect(items[3].querySelector('.d1-steps__number')?.textContent).toBe('4')
    expect(items[3].querySelector('.d1-steps--srOnly')).toBeNull()
  })

  it('renders dot indicators without icons or numbers and handles missing icon component gracefully', () => {
    const dotHost = mountComponent(() => h(TestSteps, {
      value: 1,
      dot: true,
      items: [
        { label: 'Cart' },
        { label: 'Delivery', icon: 'home' },
        { label: 'Done' }
      ]
    }))

    expect(dotHost.querySelector('.d1-steps--dot')).not.toBeNull()
    expect(dotHost.querySelectorAll('.d1-steps__indicator')).toHaveLength(3)
    expect(dotHost.querySelector('[data-mock-icon="true"]')).toBeNull()
    expect(dotHost.querySelector('.d1-steps__number')).toBeNull()

    const noIconHost = mountComponent(() => h(TestStepsWithoutIcon, {
      value: 1,
      items: [{ label: 'Cart' }, { label: 'Delivery' }]
    }))
    expect(noIconHost.querySelectorAll('.d1-steps__indicator')).toHaveLength(2)
  })

  it('applies skeleton utility classes when isSkeleton is true and omits them when false', async () => {
    const isSkeleton = ref(true)
    const host = mountComponent(() => h(TestSteps, {
      value: 0,
      isSkeleton: isSkeleton.value,
      items: [
        { label: 'Cart', caption: 'Step 1', description: 'Review items' },
        { label: 'Done' }
      ]
    }))

    expect(host.querySelector('.d1-steps__indicator')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-steps__label')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(host.querySelector('.d1-steps__caption')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(host.querySelector('.d1-steps__description')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(host.querySelector('.d1-steps__connector')?.classList.contains('d1-skeleton__border')).toBe(true)

    isSkeleton.value = false
    await nextTick()
    expect(host.querySelector('[class*="d1-skeleton__"]')).toBeNull()
  })

  it('supports default, item, indicator, label, and description slots', async () => {
    const items = [
      { label: 'Cart' },
      { label: 'Payment' }
    ]

    // Custom indicator, label, description, and default slots
    const host = mountComponent(() => h(
      TestSteps,
      { value: 1, items },
      {
        default: () => h('div', { class: 'custom-footer' }, 'Extra note'),
        indicator: (slotData: StepsSlotData) => h('em', { class: 'custom-indicator' }, `#${slotData.index + 1}`),
        label: (slotData: StepsSlotData) => h('strong', { class: 'custom-label' }, slotData.item.label.toUpperCase()),
        description: (slotData: StepsSlotData) => h('span', { class: 'custom-description' }, `Status: ${slotData.status}`)
      }
    ))

    expect(host.querySelector('.custom-footer')?.textContent).toBe('Extra note')
    expect(host.querySelectorAll('.custom-indicator')[0].textContent).toBe('#1')
    expect(host.querySelectorAll('.custom-label')[0].textContent).toBe('CART')
    expect(host.querySelectorAll('.d1-steps--srOnly')[0].textContent).toBe(' (Completed)')
    expect(host.querySelectorAll('.custom-description')[0].textContent).toBe('Status: finish')
    expect(host.querySelectorAll('.custom-description')[1].textContent).toBe('Status: process')

    // Full #item slot overrides default item content while preserving <li> ARIA and classes
    const itemSlotHost = mountComponent(() => h(
      TestSteps,
      { value: 0, clickable: true, items },
      {
        item: (slotData: StepsSlotData) => h(
          'button',
          {
            type: 'button',
            class: 'custom-step-item',
            onClick: slotData.select
          },
          `${slotData.item.label}:${slotData.status}`
        )
      }
    ))

    const customButtons = itemSlotHost.querySelectorAll<HTMLButtonElement>('.custom-step-item')
    expect(customButtons).toHaveLength(2)
    expect(customButtons[0].textContent).toBe('Cart:process')
    expect(itemSlotHost.querySelectorAll('li')[0].getAttribute('aria-current')).toBe('step')

    customButtons[1].click()
    await nextTick()
    expect(itemSlotHost.querySelectorAll<HTMLButtonElement>('.custom-step-item')[1].textContent).toBe('Payment:process')
    expect(itemSlotHost.querySelectorAll('li')[1].getAttribute('aria-current')).toBe('step')
  })

  it('exposes elementHtml and imperative navigation methods via initExpose', async () => {
    const exposed = ref<ShallowUnwrapRef<StepsExpose>>()
    const host = mountComponent(() => h(TestSteps, {
      ref: exposed,
      value: 0,
      items: [
        { label: 'One' },
        { label: 'Two', disabled: true },
        { label: 'Three' }
      ]
    }))

    expect(exposed.value).toBeDefined()
    expect(exposed.value?.elementHtml?.tagName).toBe('NAV')
    expect(exposed.value?.getCurrent()).toBe(0)

    expect(exposed.value?.next()).toBe(2)
    await nextTick()
    expect(host.querySelector('[aria-current="step"]')?.textContent).toContain('Three')

    expect(exposed.value?.previous()).toBe(0)
    await nextTick()
    expect(host.querySelector('[aria-current="step"]')?.textContent).toContain('One')

    expect(exposed.value?.setCurrent(2)).toBe(2)
    await nextTick()
    expect(exposed.value?.getCurrent()).toBe(2)
    expect(host.querySelector('[aria-current="step"]')?.textContent).toContain('Three')
  })
})

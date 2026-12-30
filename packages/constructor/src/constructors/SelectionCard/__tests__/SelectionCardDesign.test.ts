// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import { TestSelectionCard, TestSelectionCardWithoutBadge } from './testComponents'
import type { SelectionCardSlotData } from '../basicTypes'
import type { SelectionCardExpose } from '../types'

describe('SelectionCardDesign', () => {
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

  it('renders semantic label root, hidden input, indicator, leading media, text parts and expose API', async () => {
    const exposed = ref<SelectionCardExpose & { elementHtml?: HTMLLabelElement }>()

    const host = mountComponent(() => h(TestSelectionCard, {
      ref: exposed,
      label: 'Courier delivery',
      labelId: '  courier-label  ',
      meta: '$4.90',
      description: 'Delivered tomorrow',
      descriptionId: '  courier-desc  ',
      caption: 'Free returns',
      icon: 'local_shipping',
      badge: 'Fast'
    }))

    const root = host.querySelector<HTMLLabelElement>('.d1-selectionCard')
    const input = host.querySelector<HTMLInputElement>('.d1-selectionCard__input')
    const indicator = host.querySelector('.d1-selectionCard__indicator')
    const iconWrapper = host.querySelector('.d1-selectionCard__icon')
    const iconMock = host.querySelector('[data-mock="icon"]')
    const badgeMock = host.querySelector<HTMLElement>('[data-mock="badge"]')

    expect(root?.tagName).toBe('LABEL')
    expect(exposed.value?.elementHtml).toBe(root)
    expect(input?.type).toBe('checkbox')
    expect(input?.getAttribute('aria-labelledby')).toBe('courier-label')
    expect(input?.getAttribute('aria-describedby')).toBe('courier-desc')
    expect(indicator?.getAttribute('aria-hidden')).toBe('true')
    expect(iconWrapper?.getAttribute('aria-hidden')).toBe('true')
    expect(iconMock?.getAttribute('data-icon')).toBe('local_shipping')
    expect(iconMock?.getAttribute('data-active')).toBe('false')
    expect(host.querySelector('.d1-selectionCard__label')?.id).toBe('courier-label')
    expect(host.querySelector('.d1-selectionCard__label')?.textContent).toBe('Courier delivery')
    expect(host.querySelector('.d1-selectionCard__meta')?.textContent).toBe('$4.90')
    expect(host.querySelector('.d1-selectionCard__description')?.id).toBe('courier-desc')
    expect(host.querySelector('.d1-selectionCard__description')?.textContent).toBe('Delivered tomorrow')
    expect(host.querySelector('.d1-selectionCard__caption')?.textContent).toBe('Free returns')
    expect(badgeMock?.textContent).toBe('Fast')
    expect(badgeMock?.dataset.overlap).toBe('static')
    expect(badgeMock?.dataset.size).toBe('sm')

    // Exposed toggle updates selected state and icon active flag
    expect(exposed.value?.isSelected()).toBe(false)
    expect(exposed.value?.toggle()).toBe(true)
    await nextTick()

    expect(exposed.value?.isSelected()).toBe(true)
    expect(root?.classList.contains('d1-selectionCard--selected')).toBe(true)
    expect(host.querySelector('[data-mock="icon"]')?.getAttribute('data-active')).toBe('true')

    // Exposed focus targets the hidden native input
    exposed.value?.focus()
    expect(document.activeElement).toBe(input)
  })

  it('prefers leading image over icon when both are provided', () => {
    const host = mountComponent(() => h(TestSelectionCard, {
      label: 'Express box',
      image: '/express.png',
      icon: 'local_shipping'
    }))

    expect(host.querySelector('.d1-selectionCard__image [data-mock="image"]')?.getAttribute('src')).toBe('/express.png')
    expect(host.querySelector('.d1-selectionCard__icon')).toBeNull()
  })

  it('renders badge objects, numeric 0 values, and preserves badgeAttrs.isSkeleton without undefined overwrite', () => {
    const host = mountComponent(() => h(TestSelectionCard, {
      label: 0,
      meta: '0',
      description: 0,
      caption: '0',
      badge: { label: 'Popular', palette: 'green' },
      badgeAttrs: { isSkeleton: true }
    }))

    expect(host.querySelector('.d1-selectionCard__label')?.textContent).toBe('0')
    expect(host.querySelector('.d1-selectionCard__meta')?.textContent).toBe('0')
    expect(host.querySelector('.d1-selectionCard__description')?.textContent).toBe('0')
    expect(host.querySelector('.d1-selectionCard__caption')?.textContent).toBe('0')

    const badge = host.querySelector<HTMLElement>('[data-mock="badge"]')
    expect(badge?.textContent).toBe('Popular')
    expect(badge?.dataset.palette).toBe('green')
    expect(badge?.dataset.skeleton).toBe('true')

    const dotHost = mountComponent(() => h(TestSelectionCard, {
      label: 'Dot badge',
      badge: { dot: true }
    }))
    expect(dotHost.querySelector<HTMLElement>('[data-mock="badge"]')?.dataset.dot).toBe('true')
  })

  it('handles badge fallback safely without registered Badge component', () => {
    const stringHost = mountComponent(() => h(TestSelectionCardWithoutBadge, {
      label: 'String badge',
      badge: 'New'
    }))
    expect(stringHost.querySelector('.d1-selectionCard__badge')?.textContent).toBe('New')

    const zeroHost = mountComponent(() => h(TestSelectionCardWithoutBadge, {
      label: 'Zero badge',
      badge: 0
    }))
    expect(zeroHost.querySelector('.d1-selectionCard__badge')?.textContent).toBe('0')

    const objectHost = mountComponent(() => h(TestSelectionCardWithoutBadge, {
      label: 'Object badge',
      badge: { label: 'Best value', palette: 'emerald' },
      isSkeleton: true
    }))
    const fallbackBadge = objectHost.querySelector('.d1-selectionCard__badge')
    expect(fallbackBadge?.textContent).toBe('Best value')
    expect(fallbackBadge?.textContent).not.toContain('[object Object]')
    expect(fallbackBadge?.classList.contains('d1-skeleton__background')).toBe(true)

    const emptyObjectHost = mountComponent(() => h(TestSelectionCardWithoutBadge, {
      label: 'Dot only',
      badge: { dot: true }
    }))
    expect(emptyObjectHost.querySelector('.d1-selectionCard__badge')).toBeNull()

    const whitespaceHost = mountComponent(() => h(TestSelectionCardWithoutBadge, {
      label: 'Blank badge',
      badge: '   '
    }))
    expect(whitespaceHost.querySelector('.d1-selectionCard__badge')).toBeNull()
  })

  it('renders all custom slots with reactive SelectionCardSlotData', async () => {
    const receivedFlags: boolean[] = []

    const host = mountComponent(() => h(
      TestSelectionCard,
      { value: false },
      {
        leading: (data: SelectionCardSlotData) => h('em', { class: 'slot-leading' }, data.multiple ? 'multi' : 'single'),
        label: (data: SelectionCardSlotData) => {
          receivedFlags.push(data.selected)
          return h('strong', { class: 'slot-label' }, data.selected ? 'Selected title' : 'Idle title')
        },
        badge: () => h('span', { class: 'slot-badge' }, 'VIP'),
        meta: () => h('span', { class: 'slot-meta' }, '$0'),
        description: () => h('span', { class: 'slot-desc' }, 'Custom description'),
        caption: () => h('span', { class: 'slot-caption' }, 'Custom caption'),
        footer: (data: SelectionCardSlotData) => h('button', {
          type: 'button',
          class: 'slot-footer-btn',
          onClick: (event: MouseEvent) => {
            event.preventDefault()
            data.toggle()
          }
        }, 'Toggle'),
        default: () => h('span', { class: 'slot-default' }, 'Extra body')
      }
    ))

    expect(host.querySelector('.slot-leading')?.textContent).toBe('multi')
    expect(host.querySelector('.slot-label')?.textContent).toBe('Idle title')
    expect(host.querySelector('.slot-badge')?.textContent).toBe('VIP')
    expect(host.querySelector('.slot-meta')?.textContent).toBe('$0')
    expect(host.querySelector('.slot-desc')?.textContent).toBe('Custom description')
    expect(host.querySelector('.slot-caption')?.textContent).toBe('Custom caption')
    expect(host.querySelector('.slot-default')?.textContent).toBe('Extra body')

    host.querySelector<HTMLButtonElement>('.slot-footer-btn')?.click()
    await nextTick()

    expect(host.querySelector('.slot-label')?.textContent).toBe('Selected title')
    expect(receivedFlags).toContain(false)
    expect(receivedFlags).toContain(true)
  })

  it('applies structured skeleton classes across root, indicator, leading, text and badge', () => {
    const host = mountComponent(() => h(TestSelectionCard, {
      isSkeleton: true,
      icon: 'star',
      label: 'Pro plan',
      meta: '$19',
      badge: 'Save 20%',
      description: 'Unlimited projects',
      caption: 'Billed yearly'
    }))

    expect(host.querySelector('.d1-selectionCard')?.classList.contains('d1-skeleton__border')).toBe(true)
    expect(host.querySelector('.d1-selectionCard__indicator')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-selectionCard__icon')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-selectionCard__label')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(host.querySelector('.d1-selectionCard__meta')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(host.querySelector('.d1-selectionCard__description')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(host.querySelector('.d1-selectionCard__caption')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(host.querySelector<HTMLElement>('[data-mock="badge"]')?.dataset.skeleton).toBe('true')
  })

  it('omits content wrapper when no label, meta, badge, description, caption or slots are provided', () => {
    const host = mountComponent(() => h(TestSelectionCard, {
      ariaLabel: 'Icon-only option',
      icon: 'check'
    }))

    expect(host.querySelector('.d1-selectionCard__content')).toBeNull()
    expect(host.querySelector('.d1-selectionCard__input')?.getAttribute('aria-label')).toBe('Icon-only option')
  })
})

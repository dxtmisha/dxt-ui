// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, reactive, ref } from 'vue'

import type { ResultStatus } from '../basicTypes'
import { TestResult } from './testComponents'

describe('Result', () => {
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

  it.each<{
    status: ResultStatus
    icon: string
    role: string
    live: string
  }>([
    { status: 'success', icon: 'check_circle', role: 'status', live: 'polite' },
    { status: 'error', icon: 'error', role: 'alert', live: 'assertive' },
    { status: 'warning', icon: 'warning', role: 'status', live: 'polite' },
    { status: 'info', icon: 'info', role: 'status', live: 'polite' },
    { status: 'empty', icon: 'inbox', role: 'status', live: 'polite' }
  ])('renders status="$status" with icon="$icon", role="$role", and aria-live="$live"', ({ status, icon, role, live }) => {
    const host = mountComponent(() => h(TestResult, {
      status,
      label: `Heading ${status}`,
      description: `Details ${status}`
    }))

    const root = host.querySelector('.d1-result')
    const labelElement = host.querySelector('.d1-result__label')
    const descriptionElement = host.querySelector('.d1-result__description')

    expect(root?.classList.contains(`d1-result--status--${status}`)).toBe(true)
    expect(root?.getAttribute('role')).toBe(role)
    expect(root?.getAttribute('aria-live')).toBe(live)
    expect(root?.getAttribute('aria-atomic')).toBe('true')
    expect(root?.getAttribute('aria-labelledby')).toBe(labelElement?.id)
    expect(root?.getAttribute('aria-describedby')).toBe(descriptionElement?.id)
    expect(host.querySelector('.d1-result__icon')?.getAttribute('data-icon')).toBe(icon)
  })

  it('renders label, subtitle, description including numeric 0 and wires custom labelId/descriptionId', () => {
    const host = mountComponent(() => h(TestResult, {
      label: 0,
      labelId: 'custom-label-id',
      subtitle: 0,
      description: 0,
      descriptionId: 'custom-description-id'
    }))

    const root = host.querySelector('.d1-result')
    expect(root?.getAttribute('aria-labelledby')).toBe('custom-label-id')
    expect(root?.getAttribute('aria-describedby')).toBe('custom-description-id')
    expect(host.querySelector('#custom-label-id')?.textContent).toBe('0')
    expect(host.querySelector('.d1-result__subtitle')?.textContent).toBe('0')
    expect(host.querySelector('#custom-description-id')?.textContent).toBe('0')
  })

  it('projects all 7 slots cleanly without #default colliding with #label', () => {
    const host = mountComponent(() => h(
      TestResult,
      { status: 'success' },
      {
        image: () => h('img', { class: 'slot-hero', src: '/ok.svg', alt: 'Success' }),
        label: () => h('strong', { class: 'slot-label' }, 'Payment complete'),
        subtitle: () => h('span', { class: 'slot-subtitle' }, 'Order #2026-99'),
        description: () => h('p', { class: 'slot-description' }, 'Confirmation emailed'),
        default: () => h('div', { class: 'slot-extra' }, 'Receipt summary'),
        actions: () => h('button', { class: 'slot-action', type: 'button' }, 'View receipt')
      }
    ))

    const root = host.querySelector('.d1-result')
    const labelElement = host.querySelector('.d1-result__label')
    const descriptionElement = host.querySelector('.d1-result__description')

    expect(host.querySelector('.slot-hero')).not.toBeNull()
    expect(labelElement?.querySelector('.slot-label')?.textContent).toBe('Payment complete')
    expect(labelElement?.querySelector('.slot-extra')).toBeNull()
    expect(host.querySelectorAll('.slot-extra')).toHaveLength(1)
    expect(host.querySelector('.d1-result__extra .slot-extra')?.textContent).toBe('Receipt summary')
    expect(host.querySelector('.d1-result__subtitle .slot-subtitle')?.textContent).toBe('Order #2026-99')
    expect(descriptionElement?.querySelector('.slot-description')?.textContent).toBe('Confirmation emailed')
    expect(host.querySelector('.d1-result__actions .slot-action')?.textContent).toBe('View receipt')
    expect(root?.getAttribute('aria-labelledby')).toBe(labelElement?.id)
    expect(root?.getAttribute('aria-describedby')).toBe(descriptionElement?.id)

    const defaultOnlyHost = mountComponent(() => h(
      TestResult,
      { status: 'info' },
      {
        icon: () => h('span', { class: 'slot-icon-glyph' }, 'i'),
        default: () => h('div', { class: 'extra-only' }, 'Standalone details')
      }
    ))

    expect(defaultOnlyHost.querySelector('.d1-result')?.getAttribute('aria-labelledby')).toBeNull()
    expect(defaultOnlyHost.querySelector('.d1-result__header')).toBeNull()
    expect(defaultOnlyHost.querySelector('.d1-result__icon .slot-icon-glyph')?.textContent).toBe('i')
    expect(defaultOnlyHost.querySelectorAll('.extra-only')).toHaveLength(1)
  })

  it('renders actionsList and actionsSecondary with dynamic alignment and emits actions, actionsLite, and actionsTo', async () => {
    const onActions = vi.fn()
    const onActionsLite = vi.fn()
    const onActionsTo = vi.fn()
    const secondary = ref<Record<string, unknown>[] | undefined>(undefined)

    const host = mountComponent(() => h(TestResult, {
      status: 'error',
      label: 'Sync failed',
      actionsList: [
        { label: 'Retry', value: 'retry', detail: { attempt: 1 } },
        { label: 'Go home', value: 'home', to: '/home' }
      ],
      actionsSecondary: secondary.value,
      onActions,
      onActionsLite,
      onActionsTo
    }))

    const actionsContainer = host.querySelector('.d1-actions')
    expect(actionsContainer?.getAttribute('data-align')).toBe('center')
    expect(actionsContainer?.getAttribute('data-padding-by-indent')).toBe('false')

    const buttons = host.querySelectorAll<HTMLButtonElement>('.d1-actions button')
    expect(buttons).toHaveLength(2)

    buttons[0]?.click()
    expect(onActions).toHaveBeenCalledTimes(1)
    expect(onActionsLite).toHaveBeenCalledWith({
      type: 'click',
      value: 'retry',
      detail: { attempt: 1 }
    })
    expect(onActionsTo).not.toHaveBeenCalled()

    buttons[1]?.click()
    expect(onActionsTo).toHaveBeenCalledTimes(1)
    expect(onActionsTo).toHaveBeenCalledWith({
      type: 'click',
      value: 'home',
      detail: undefined
    })

    secondary.value = [{ label: 'Cancel', value: 'cancel' }]
    await nextTick()

    expect(host.querySelector('.d1-actions')?.getAttribute('data-align')).toBe('right')
    expect(host.querySelectorAll('.d1-actions__secondary')).toHaveLength(1)
  })

  it('forwards image load event from embedded image component', () => {
    const onLoad = vi.fn()
    const host = mountComponent(() => h(TestResult, {
      image: 'https://example.com/illustration.png',
      imageAttrs: { alt: 'Order complete illustration' },
      label: 'All set',
      onLoad
    }))

    const imageElement = host.querySelector<HTMLSpanElement>('.d1-image')
    expect(imageElement).not.toBeNull()
    expect(imageElement?.getAttribute('data-value')).toBe('https://example.com/illustration.png')
    expect(imageElement?.getAttribute('data-alt')).toBe('Order complete illustration')

    imageElement?.dispatchEvent(new Event('load'))
    expect(onLoad).toHaveBeenCalledTimes(1)
    expect(onLoad).toHaveBeenCalledWith(expect.objectContaining({
      type: 'image'
    }))
  })

  it('applies element-level skeleton classes across bordered root, icon, image, label, subtitle, description, and actions', async () => {
    const isSkeleton = ref(false)
    const image = ref<string | undefined>(undefined)

    const host = mountComponent(() => h(TestResult, {
      status: 'info',
      bordered: true,
      label: 'Loading title',
      subtitle: 'Loading subtitle',
      description: 'Loading details',
      image: image.value,
      actionsList: [{ label: 'Continue' }],
      actionsSecondary: [{ label: 'Back' }],
      actionsAttrs: {
        buttonAttrs: { primary: true },
        buttonSecondaryAttrs: { outline: true }
      },
      isSkeleton: isSkeleton.value
    }))

    expect(host.querySelector('.d1-result')?.classList.contains('d1-skeleton__border')).toBe(false)
    expect(host.querySelector('.d1-result__icon')?.classList.contains('d1-skeleton__background')).toBe(false)
    expect(host.querySelector('.d1-result__label')?.classList.contains('d1-skeleton__text')).toBe(false)
    expect(host.querySelector('.d1-result__subtitle')?.classList.contains('d1-skeleton__textVariant')).toBe(false)
    expect(host.querySelector('.d1-result__description')?.classList.contains('d1-skeleton__text')).toBe(false)
    expect(host.querySelector('.d1-actions__list')?.getAttribute('data-skeleton')).toBeNull()

    isSkeleton.value = true
    await nextTick()

    expect(host.querySelector('.d1-result')?.classList.contains('d1-skeleton__border')).toBe(true)
    expect(host.querySelector('.d1-result__icon')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-result__label')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(host.querySelector('.d1-result__subtitle')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(host.querySelector('.d1-result__description')?.classList.contains('d1-skeleton__text')).toBe(true)

    const primaryButton = host.querySelector('.d1-actions__list')
    const secondaryButton = host.querySelector('.d1-actions__secondary')
    expect(primaryButton?.getAttribute('data-skeleton')).toBe('true')
    expect(primaryButton?.getAttribute('data-primary')).toBe('true')
    expect(secondaryButton?.getAttribute('data-skeleton')).toBe('true')
    expect(secondaryButton?.getAttribute('data-outline')).toBe('true')

    image.value = '/loading-hero.png'
    await nextTick()

    expect(host.querySelector('.d1-result__image')?.classList.contains('d1-skeleton__background')).toBe(true)
  })

  it('reactively updates status, compact, size, palette, iconHide, dynamic icon aria-hidden, and media switching', async () => {
    const state = reactive({
      status: 'info' as ResultStatus,
      compact: false,
      bordered: false,
      size: 'md',
      palette: undefined as string | undefined,
      iconHide: false,
      dynamic: false,
      image: undefined as string | undefined
    })

    const host = mountComponent(() => h(TestResult, {
      status: state.status,
      compact: state.compact,
      bordered: state.bordered,
      size: state.size,
      palette: state.palette,
      iconHide: state.iconHide,
      iconAttrs: {
        dynamic: state.dynamic,
        ariaLabel: state.dynamic ? 'Reload' : undefined
      },
      image: state.image,
      label: 'Reactive result'
    }))

    const root = host.querySelector('.d1-result')
    expect(root?.getAttribute('role')).toBe('status')
    expect(root?.classList.contains('d1-result--size--md')).toBe(true)
    expect(host.querySelector('.d1-result__media')?.getAttribute('aria-hidden')).toBe('true')

    state.status = 'error'
    state.compact = true
    state.bordered = true
    state.size = 'lg'
    state.palette = 'violet'
    state.iconHide = true
    state.dynamic = true
    await nextTick()

    expect(root?.getAttribute('role')).toBe('alert')
    expect(root?.getAttribute('aria-live')).toBe('assertive')
    expect(root?.classList.contains('d1-result--status--error')).toBe(true)
    expect(root?.classList.contains('d1-result--compact')).toBe(true)
    expect(root?.classList.contains('d1-result--bordered')).toBe(true)
    expect(root?.classList.contains('d1-result--size--lg')).toBe(true)
    expect(root?.classList.contains('d1-palette--violet')).toBe(true)
    expect(host.querySelector('.d1-result__icon')?.getAttribute('data-icon')).toBe('error')
    expect(host.querySelector('.d1-result__icon')?.getAttribute('data-hide')).toBe('true')
    expect(host.querySelector('.d1-result__media')?.getAttribute('aria-hidden')).toBeNull()

    state.image = '/switch-to-image.png'
    await nextTick()

    expect(host.querySelector('.d1-image')?.getAttribute('data-value')).toBe('/switch-to-image.png')
    expect(host.querySelector('.d1-icon')).toBeNull()

    state.image = undefined
    state.status = 'success'
    state.dynamic = false
    await nextTick()

    expect(host.querySelector('.d1-image')).toBeNull()
    expect(host.querySelector('.d1-result__icon')?.getAttribute('data-icon')).toBe('check_circle')
    expect(host.querySelector('.d1-result__media')?.getAttribute('aria-hidden')).toBe('true')
  })
})

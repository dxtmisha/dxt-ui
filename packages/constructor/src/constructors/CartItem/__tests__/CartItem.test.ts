// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import { TestCartItem } from './testComponents'

describe('CartItem', () => {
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

  it('renders inside Cell using #leading (checkbox + thumbnail), context (title + meta), and #trailing (price + quantity + actions)', async () => {
    const quantity = ref(2)
    const selected = ref(true)
    const favorite = ref(false)
    const onRemove = vi.fn()

    const host = mountComponent(() => h(TestCartItem, {
      'label': 'Organic Milk 3.2%',
      'meta': '1 L',
      'description': 'Fresh farm delivery',
      'image': '/milk.jpg',
      'price': 240,
      'priceOld': 280,
      'currency': 'USD',
      'language': 'en-US',
      'selectable': true,
      'selected': selected.value,
      'onUpdate:selected': (next: boolean) => {
        selected.value = next
      },
      'quantity': quantity.value,
      'onUpdate:quantity': (next: number) => {
        quantity.value = next
      },
      'favoriteShow': true,
      'favorite': favorite.value,
      'onUpdate:favorite': (next: boolean) => {
        favorite.value = next
      },
      onRemove
    }))

    // Verify Cell with #leading container is used
    const leading = host.querySelector('.d1-cell__contextLeading')
    expect(leading).not.toBeNull()
    expect(leading?.querySelector('input[type="checkbox"]')).not.toBeNull()
    expect(leading?.querySelector('img[src="/milk.jpg"]')).not.toBeNull()

    // Title & meta inside Cell context
    expect(host.querySelector('.d1-cartItem__title')?.textContent).toBe('Organic Milk 3.2%')
    expect(host.querySelector('.d1-cartItem__meta')?.textContent).toBe('1 L · Fresh farm delivery')

    // Price, Quantity & actions inside Cell trailing
    const trailing = host.querySelector('.d1-cell__contextTrailing')
    expect(trailing?.querySelector('.d1-price')).not.toBeNull()
    expect(trailing?.querySelector('.d1-quantity')).not.toBeNull()

    // Increment quantity via embedded Quantity
    trailing?.querySelector<HTMLButtonElement>('.d1-quantity__increment')?.click()
    await nextTick()
    expect(quantity.value).toBe(3)

    // Toggle checkbox selection
    const checkbox = leading?.querySelector<HTMLInputElement>('input[type="checkbox"]')
    checkbox!.checked = false
    checkbox!.dispatchEvent(new Event('change'))
    await nextTick()
    expect(selected.value).toBe(false)

    // Toggle favorite button
    const favoriteButton = trailing?.querySelector<HTMLButtonElement>('.d1-cartItem__favorite')
    expect(favoriteButton?.getAttribute('aria-pressed')).toBe('false')
    favoriteButton?.click()
    await nextTick()
    expect(favorite.value).toBe(true)
    expect(favoriteButton?.getAttribute('aria-pressed')).toBe('true')

    // Click remove button
    trailing?.querySelector<HTMLButtonElement>('.d1-cartItem__remove')?.click()
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('renders read-only order-history mode with static quantity and hides remove button', () => {
    const host = mountComponent(() => h(TestCartItem, {
      label: 'Sourdough Bread',
      meta: '450 g',
      price: 95,
      currency: 'USD',
      language: 'en-US',
      quantity: 2,
      unit: 'pcs',
      readonly: true
    }))

    expect(host.querySelector('.d1-quantity')).toBeNull()
    expect(host.querySelector('.d1-cartItem__quantityStatic')?.textContent).toBe('× 2 pcs')
    expect(host.querySelector('.d1-cartItem__remove')).toBeNull()
  })

  it('renders unavailable state with default status text, hides quantity, disables checkbox, and allows remove', () => {
    const onRemove = vi.fn()
    const host = mountComponent(() => h(TestCartItem, {
      label: 'Seasonal Berries',
      image: '/berries.jpg',
      price: 320,
      quantity: 1,
      selectable: true,
      unavailable: true,
      onRemove
    }))

    expect(host.querySelector('.d1-cartItem--unavailable')).not.toBeNull()
    expect(host.querySelector('.d1-cartItem__status')?.textContent).toBe('Unavailable')
    expect(host.querySelector('.d1-quantity')).toBeNull()
    expect(host.querySelector<HTMLInputElement>('input[type="checkbox"]')?.disabled).toBe(true)

    host.querySelector<HTMLButtonElement>('.d1-cartItem__remove')?.click()
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('supports product link on title and thumbnail plus custom slots', () => {
    const host = mountComponent(() => h(
      TestCartItem,
      {
        label: 'Avocado',
        image: '/avocado.jpg',
        href: '/products/avocado',
        removable: false
      },
      {
        body: () => h('div', { class: 'promo-note' }, 'Delivered chilled')
      }
    ))

    const titleLink = host.querySelector<HTMLAnchorElement>('.d1-cartItem__link')
    const mediaLink = host.querySelector<HTMLAnchorElement>('a.d1-cartItem__media')
    expect(titleLink?.getAttribute('href')).toBe('/products/avocado')
    expect(mediaLink?.getAttribute('href')).toBe('/products/avocado')
    expect(mediaLink?.getAttribute('aria-hidden')).toBe('true')
    expect(host.querySelector('.promo-note')?.textContent).toBe('Delivered chilled')
  })
})

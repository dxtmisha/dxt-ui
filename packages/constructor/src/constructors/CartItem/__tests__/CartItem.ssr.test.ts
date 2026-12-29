// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TestCartItem } from './testComponents'

describe('CartItem (SSR)', () => {
  it('renders cart, readonly and unavailable states on the server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const cartHtml = await renderToString(createSSRApp({
      render: () => h(TestCartItem, {
        label: 'Organic Milk',
        meta: '1 L',
        image: '/milk.jpg',
        price: 120,
        currency: 'USD',
        language: 'en-US',
        quantity: 2,
        selectable: true,
        selected: true,
        favoriteShow: true
      })
    }))

    expect(cartHtml).toContain('d1-cell__contextLeading')
    expect(cartHtml).toContain('Organic Milk')
    expect(cartHtml).toContain('1 L')
    expect(cartHtml).toContain('d1-quantity')

    const readonlyHtml = await renderToString(createSSRApp({
      render: () => h(TestCartItem, {
        label: 'Sourdough Bread',
        quantity: 3,
        unit: 'pcs',
        readonly: true,
        language: 'en-US'
      })
    }))
    expect(readonlyHtml).toContain('× 3 pcs')

    const unavailableHtml = await renderToString(createSSRApp({
      render: () => h(TestCartItem, {
        label: 'Out of stock item',
        unavailable: true
      })
    }))
    expect(unavailableHtml).toContain('d1-cartItem--unavailable')
    expect(unavailableHtml).toContain('Unavailable')

    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
    warn.mockRestore()
    error.mockRestore()
  })
})

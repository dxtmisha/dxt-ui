// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TestCardMedia, TestPrice, TestProductCard, TestRating } from './testComponents'

describe('ProductCard, CardMedia, Price and Rating (SSR)', () => {
  it('renders on the server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h('div', [
        h(TestProductCard, { label: 'Chair', image: 'chair.png', price: 75, priceOld: 100, rating: 4.5 }),
        h(TestCardMedia, { badges: ['New'] }),
        h(TestPrice, { value: 1, language: 'en-US' }),
        h(TestRating, { value: 2 })
      ])
    }))

    for (const name of ['productCard', 'cardMedia', 'price', 'rating']) {
      expect(html).toContain(`d1-${name}`)
    }

    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })
})

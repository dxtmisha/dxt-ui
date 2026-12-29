// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TestPrice } from '../../ProductCard/__tests__/testComponents'

describe('Price (SSR)', () => {
  it('renders on the server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestPrice, { value: 75, valueOld: 100, currency: 'USD', language: 'en-US' })
    }))

    expect(html).toContain('$75.00')
    expect(html).toContain('Old price')
    expect(html).toContain('-25%')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })

  it('renders Offer microdata on the server when schema is enabled', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    const html = await renderToString(createSSRApp({
      render: () => h(TestPrice, { value: 75, currency: 'USD', language: 'en-US', schema: true })
    }))

    expect(html).toContain('itemtype="https://schema.org/Offer"')
    expect(html).toContain('itemprop="price" content="75"')
    expect(html).toContain('itemprop="priceCurrency" content="USD"')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })
})

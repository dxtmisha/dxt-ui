// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TestPricingCard } from './testComponents'

describe('PricingCard (SSR)', () => {
  it('renders on the server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestPricingCard, { label: 'Pro', price: 12, currency: 'USD', features: ['One', { label: 'Two', included: false }] })
    }))

    expect(html).toContain('d1-pricingCard__label')
    expect(html).toContain('Not included')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
    vi.restoreAllMocks()
  })
})

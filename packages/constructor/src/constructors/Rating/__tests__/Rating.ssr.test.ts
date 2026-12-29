// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TestRating } from '../../ProductCard/__tests__/testComponents'

describe('Rating (SSR)', () => {
  it('renders on the server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestRating, { value: 4.5, count: 12 })
    }))

    expect(html).toContain('d1-rating__list')
    expect(html).toContain('aria-label="Rating 4.5 out of 5"')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })

  it('renders AggregateRating microdata on the server when schema is enabled', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    const html = await renderToString(createSSRApp({
      render: () => h(TestRating, { value: 4.5, count: 12, schema: true })
    }))

    expect(html).toContain('itemtype="https://schema.org/AggregateRating"')
    expect(html).toContain('itemprop="ratingValue" content="4.5"')
    expect(html).toContain('itemprop="ratingCount" content="12"')
    expect(html).toContain('itemprop="bestRating" content="5"')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })
})

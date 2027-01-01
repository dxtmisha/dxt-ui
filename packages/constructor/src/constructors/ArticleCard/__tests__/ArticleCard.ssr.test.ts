// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TestArticleCard } from '../../ArticleCard/__tests__/testComponents'

describe('ArticleCard (SSR)', () => {
  it('renders on the server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestArticleCard, { label: 'Headline', image: 'a.png', href: '/a', date: '2026-12-31', schema: true })
    }))

    expect(html).toContain('d1-articleCard')
    expect(html).toContain('Headline')
    expect(html).not.toContain('<script')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })
})

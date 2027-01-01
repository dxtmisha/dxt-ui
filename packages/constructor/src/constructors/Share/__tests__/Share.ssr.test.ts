// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TestShare } from '../../ArticleCard/__tests__/testComponents'

describe('Share (SSR)', () => {
  it('renders on the server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warn = vi.spyOn(console, 'warn')
    const error = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestShare, { url: 'https://example.com/' })
    }))

    expect(html).toContain('d1-share')
    expect(html).toContain('sharer.php')
    expect(html).not.toContain('<script')
    expect(warn).not.toHaveBeenCalled()
    expect(error).not.toHaveBeenCalled()
  })
})

// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import './testWarnings'
import { TestFooter } from './footerTestComponent'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('Footer (SSR)', () => {
  it('renders the footer landmark without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestFooter, null, { default: () => 'Copyright' })
    }))

    expect(html).toContain('<footer')
    expect(html).toContain('Copyright')
  })
})

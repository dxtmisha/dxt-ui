// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import './testWarnings'
import { TestSocialItem } from './socialTestComponents'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('SocialItem (SSR)', () => {
  it('renders the profile link without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestSocialItem, { type: 'github', value: 'dxtmisha', icon: 'code' })
    }))

    expect(html).toContain('href="https://github.com/dxtmisha"')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).toContain('aria-label="GitHub"')
  })
})

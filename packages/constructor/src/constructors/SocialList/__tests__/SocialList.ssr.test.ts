// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import './testWarnings'
import { TestSocialList } from './socialListTestComponent'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('SocialList (SSR)', () => {
  it('renders the group of links without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestSocialList, { ariaLabel: 'Socials', list: [{ type: 'github', value: 'dxtmisha' }] })
    }))

    expect(html).toContain('role="group"')
    expect(html).toContain('href="https://github.com/dxtmisha"')
    expect(html).toContain('>GitHub<')
  })
})

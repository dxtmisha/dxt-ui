// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { ChatQuoteDesign } from '../ChatQuoteDesign'
import { defaultsChatQuote, type ChatQuoteProps } from '../props'
import type { ChatQuoteClasses, ChatQuoteComponents, ChatQuoteExpose } from '../types'

describe('ChatQuote (SSR)', () => {
  beforeEach(() => {
    ServerStorage.reset()
    const request: Record<string, unknown> = {}
    ServerStorage.init(() => request)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders cleanly on server without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        return new ChatQuoteDesign<ChatQuoteComponents, ChatQuoteExpose, ChatQuoteClasses, ChatQuoteProps>(
          'd1.chatQuote',
          { ...defaultsChatQuote, author: 'AI', text: 'SSR quote text', clickable: true, removable: true }
        ).render()
      }
    })))

    expect(html).toContain('AI')
    expect(html).toContain('SSR quote text')
    expect(html).toContain('aria-label="Remove quote"')
  })
})

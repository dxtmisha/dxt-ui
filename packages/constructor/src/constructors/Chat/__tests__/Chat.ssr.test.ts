// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { ChatDesign } from '../ChatDesign'
import { defaultsChat, type ChatProps } from '../props'
import type { ChatClasses, ChatComponents, ChatExpose } from '../types'

describe('Chat (SSR)', () => {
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
        return new ChatDesign<ChatComponents, ChatExpose, ChatClasses, ChatProps>(
          'd1.chat',
          {
            ...defaultsChat,
            emptyTitle: 'AI & Operator Chat',
            suggestions: [{ value: 'help', label: 'Help me' }],
            typingText: 'Connecting...'
          }
        ).render()
      }
    })))

    expect(html).toContain('role="region"')
    expect(html).toContain('role="log"')
    expect(html).toContain('AI &amp; Operator Chat')
    expect(html).toContain('Help me')
    expect(html).toContain('Connecting...')
  })
})

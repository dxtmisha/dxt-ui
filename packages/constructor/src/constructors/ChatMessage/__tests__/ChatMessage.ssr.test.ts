// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { ChatMessageDesign } from '../ChatMessageDesign'
import { defaultsChatMessage, type ChatMessageProps } from '../props'
import type { ChatMessageClasses, ChatMessageComponents, ChatMessageExpose } from '../types'

describe('ChatMessage (SSR)', () => {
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
        return new ChatMessageDesign<ChatMessageComponents, ChatMessageExpose, ChatMessageClasses, ChatMessageProps>(
          'd1.chatMessage',
          {
            ...defaultsChatMessage,
            id: 'ssr-1',
            authorName: 'Assistant',
            authorBadge: 'AI',
            content: 'Server rendered message',
            time: 'Just now',
            copyable: true
          }
        ).render()
      }
    })))

    expect(html).toContain('Server rendered message')
    expect(html).toContain('Assistant')
    expect(html).toContain('AI')
    expect(html).toContain('Just now')
  })
})

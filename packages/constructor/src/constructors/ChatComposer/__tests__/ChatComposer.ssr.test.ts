// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { ChatComposerDesign } from '../ChatComposerDesign'
import { defaultsChatComposer, type ChatComposerProps } from '../props'
import type { ChatComposerClasses, ChatComposerComponents, ChatComposerExpose } from '../types'

describe('ChatComposer (SSR)', () => {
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
        return new ChatComposerDesign<ChatComposerComponents, ChatComposerExpose, ChatComposerClasses, ChatComposerProps>(
          'd1.chatComposer',
          {
            ...defaultsChatComposer,
            quoteInline: true,
            quotes: [{ id: 'q1', text: 'Quoted SSR' }],
            attachments: [{ id: 'a1', name: 'spec.pdf', status: 'uploaded' }]
          }
        ).render()
      }
    })))

    expect(html).toContain('Quoted SSR')
    expect(html).toContain('spec.pdf')
    expect(html).toContain('Type a message')
  })
})

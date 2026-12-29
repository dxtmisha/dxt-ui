// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { ChatChoicesDesign } from '../ChatChoicesDesign'
import { defaultsChatChoices, type ChatChoicesProps } from '../props'
import type { ChatChoicesClasses, ChatChoicesComponents, ChatChoicesExpose } from '../types'

describe('ChatChoices (SSR)', () => {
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
        return new ChatChoicesDesign<ChatChoicesComponents, ChatChoicesExpose, ChatChoicesClasses, ChatChoicesProps>(
          'd1.chatChoices',
          {
            ...defaultsChatChoices,
            question: 'Choose a plan',
            options: [
              { value: 'free', label: 'Free' },
              { value: 'pro', label: 'Pro' }
            ]
          }
        ).render()
      }
    })))

    expect(html).toContain('Choose a plan')
    expect(html).toContain('role="group"')
    expect(html).toContain('Free')
    expect(html).toContain('Pro')
  })
})

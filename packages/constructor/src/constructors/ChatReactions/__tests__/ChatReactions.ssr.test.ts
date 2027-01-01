// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { createTestComponent } from '../../../classes/__tests__/communicationTestComponents'
import { ChatReactionsDesign } from '../ChatReactionsDesign'
import { defaultsChatReactions } from '../props'

const TestChatReactions = createTestComponent('chatReactions', ChatReactionsDesign, defaultsChatReactions, ['list', 'addable', 'disabled'])

describe('ChatReactions (SSR)', () => {
  it('renders on the server without browser APIs', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestChatReactions, { list: [{ value: 'ok', count: 2 }] })
    }))

    expect(html).toContain('role="group"')
    expect(html).toContain('ok 2')
  })
})

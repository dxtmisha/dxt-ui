// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { createTestComponent } from '../../../classes/__tests__/communicationTestComponents'
import { ChatDividerDesign } from '../ChatDividerDesign'
import { defaultsChatDivider } from '../props'

const TestChatDivider = createTestComponent('chatDivider', ChatDividerDesign, defaultsChatDivider, ['label', 'type'])

describe('ChatDivider (SSR)', () => {
  it('renders on the server without browser APIs', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestChatDivider, { label: 'Today' })
    }))

    expect(html).toContain('role="separator"')
    expect(html).toContain('Today')
  })
})

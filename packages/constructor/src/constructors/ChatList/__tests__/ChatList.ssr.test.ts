// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { createTestComponent, stubs, TestChatListItem } from '../../../classes/__tests__/communicationTestComponents'
import { ChatListDesign } from '../ChatListDesign'
import { defaultsChatList } from '../props'

const TestChatList = createTestComponent(
  'chatList',
  ChatListDesign,
  defaultsChatList,
  ['list', 'selected'],
  [],
  { ...stubs, chatListItem: TestChatListItem }
)

describe('ChatList (SSR)', () => {
  it('renders on the server without browser APIs', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestChatList, { list: [{ id: 1, name: 'Anna' }] })
    }))

    expect(html).toContain('<ul')
    expect(html).toContain('Anna')
  })
})

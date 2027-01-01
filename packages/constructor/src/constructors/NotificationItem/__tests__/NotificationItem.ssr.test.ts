// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { TestNotificationItem } from '../../../classes/__tests__/communicationTestComponents'

describe('NotificationItem (SSR)', () => {
  it('renders on the server without browser APIs', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestNotificationItem, { headline: 'Order', unread: true })
    }))

    expect(html).toContain('Order')
    expect(html).toContain('Unread')
  })
})

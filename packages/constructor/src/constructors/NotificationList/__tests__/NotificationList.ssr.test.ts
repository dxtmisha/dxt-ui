// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { createTestComponent, stubs, TestNotificationItem } from '../../../classes/__tests__/communicationTestComponents'
import { NotificationListDesign } from '../NotificationListDesign'
import { defaultsNotificationList } from '../props'

const TestNotificationList = createTestComponent(
  'notificationList',
  NotificationListDesign,
  defaultsNotificationList,
  ['list', 'headerHide', 'readAllHide'],
  [],
  { ...stubs, notificationItem: TestNotificationItem }
)

describe('NotificationList (SSR)', () => {
  it('renders on the server without browser APIs', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSSRApp({
      render: () => h(TestNotificationList, { list: [{ id: 1, headline: 'One' }] })
    }))

    expect(html).toContain('Notifications')
    expect(html).toContain('One')
  })
})

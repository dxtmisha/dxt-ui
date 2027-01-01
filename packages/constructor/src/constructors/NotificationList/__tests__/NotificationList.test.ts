// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick, reactive } from 'vue'

import { createTestComponent, mount, stubs, TestNotificationItem, unmountAll } from '../../../classes/__tests__/communicationTestComponents'
import { NotificationListDesign } from '../NotificationListDesign'
import { defaultsNotificationList } from '../props'

const TestNotificationList = createTestComponent(
  'notificationList',
  NotificationListDesign,
  defaultsNotificationList,
  ['list', 'headerHide', 'readAllHide', 'autoHide'],
  ['select', 'remove', 'readAll'],
  { ...stubs, notificationItem: TestNotificationItem }
)

afterEach(unmountAll)

describe('NotificationList', () => {
  const list = [
    { id: 1, headline: 'One', unread: true, removable: true },
    { id: 2, headline: 'Two' }
  ]

  it('renders the header and forwards events of the rows', () => {
    const onSelect = vi.fn()
    const onRemove = vi.fn()
    const onReadAll = vi.fn()
    const host = mount(() => h(TestNotificationList, { list, onSelect, onRemove, onReadAll }))

    expect(host.querySelector('.d1-notificationList__title')?.textContent).toBe('Notifications')
    expect(host.querySelectorAll('li')).toHaveLength(2)

    host.querySelector<HTMLButtonElement>('.d1-notificationList__readAll')?.click()
    host.querySelector<HTMLButtonElement>('.d1-notificationItem__area')?.click()
    host.querySelector<HTMLButtonElement>('.d1-notificationItem__remove')?.click()

    expect(onReadAll).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledWith(1, list[0])
    expect(onRemove).toHaveBeenCalledWith(1, list[0])
  })

  it('hides the read-all button without unread rows and shows the empty state', async () => {
    const props = reactive<{ list: typeof list }>({ list: list.slice(1) })
    const host = mount(() => h(TestNotificationList, { ...props }))

    expect(host.querySelector('.d1-notificationList__readAll')).toBeNull()

    props.list = []
    await nextTick()

    expect(host.querySelector('.d1-notificationList__empty')?.textContent).toBe('No notifications')
  })

  it('drops dismissed rows with autoHide and then shows the empty state', async () => {
    const onRemove = vi.fn()
    const rows = [
      { id: 1, headline: 'One', unread: true, removable: true },
      { id: 2, headline: 'Two', removable: true }
    ]
    const host = mount(() => h(TestNotificationList, { list: rows, autoHide: true, onRemove }))

    host.querySelector<HTMLButtonElement>('.d1-notificationItem__remove')?.click()
    await nextTick()

    expect(onRemove).toHaveBeenCalledWith(1, rows[0])
    expect(host.querySelectorAll('li')).toHaveLength(1)
    expect(host.querySelector('.d1-notificationList__readAll')).toBeNull()

    host.querySelector<HTMLButtonElement>('.d1-notificationItem__remove')?.click()
    await nextTick()

    expect(host.querySelector('.d1-notificationList__empty')?.textContent).toBe('No notifications')
  })

  it('drops a row that asks for autoHide itself', async () => {
    const host = mount(() => h(TestNotificationList, {
      list: [
        { id: 1, headline: 'One', removable: true, autoHide: true },
        { id: 2, headline: 'Two', removable: true }
      ]
    }))

    host.querySelectorAll<HTMLButtonElement>('.d1-notificationItem__remove').forEach(button => button.click())
    await nextTick()

    expect(host.querySelectorAll('li')).toHaveLength(1)
    expect(host.textContent).toContain('Two')
  })

  it('emits select for a row that opens a router address', () => {
    const onSelect = vi.fn()
    const rows = [{ id: 1, headline: 'One', to: '/orders/1' }]
    const host = mount(() => h(TestNotificationList, { list: rows, onSelect }))

    host.querySelector<HTMLAnchorElement>('a.d1-notificationItem__area')?.click()

    expect(onSelect.mock.calls).toEqual([[1, rows[0]]])
  })

  it('shows a dismissed row again when the parent returns it to the list', async () => {
    const rows = [
      { id: 1, headline: 'One', removable: true },
      { id: 2, headline: 'Two', removable: true }
    ]
    const props = reactive<{ list: typeof rows }>({ list: rows })
    const host = mount(() => h(TestNotificationList, { ...props, autoHide: true }))

    host.querySelector<HTMLButtonElement>('.d1-notificationItem__remove')?.click()
    await nextTick()

    props.list = rows.slice(1)
    await nextTick()
    props.list = rows
    await nextTick()

    expect(host.querySelectorAll('li')).toHaveLength(2)
  })

  it('moves the focus to a neighbouring row when the focused one hides itself', async () => {
    const rows = [
      { id: 1, headline: 'One', removable: true },
      { id: 2, headline: 'Two', removable: true }
    ]
    const host = mount(() => h(TestNotificationList, { list: rows, autoHide: true }))
    const press = async () => {
      const button = host.querySelectorAll<HTMLButtonElement>('.d1-notificationItem__remove')
      const last = button[button.length - 1]

      last?.focus()
      last?.click()
      await nextTick()
      await nextTick()
    }

    await press()
    expect(document.activeElement?.closest('li')?.textContent).toContain('One')

    await press()
    expect(host.contains(document.activeElement)).toBe(true)
  })

  it('keeps the focus in the list when only disabled rows are left', async () => {
    const rows = [
      { id: 1, headline: 'One', removable: true },
      { id: 2, headline: 'Two', disabled: true }
    ]
    const host = mount(() => h(TestNotificationList, { list: rows, autoHide: true }))
    const remove = host.querySelector<HTMLButtonElement>('.d1-notificationItem__remove')

    remove?.focus()
    remove?.click()
    await nextTick()
    await nextTick()

    expect(document.activeElement).toBe(host.querySelector('ul'))
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick, reactive } from 'vue'

import { createTestComponent, mount, stubs, TestChatListItem, unmountAll } from '../../../classes/__tests__/communicationTestComponents'
import { ChatListDesign } from '../ChatListDesign'
import { defaultsChatList } from '../props'

const TestChatList = createTestComponent(
  'chatList',
  ChatListDesign,
  defaultsChatList,
  ['list', 'selected'],
  ['select', 'update:selected'],
  { ...stubs, chatListItem: TestChatListItem }
)

afterEach(unmountAll)

describe('ChatList', () => {
  const list = [
    { id: 1, name: 'Anna', message: 'Hi' },
    { id: 2, name: 'Boris', message: 'Bye', disabled: true }
  ]

  it('renders rows and marks the selected one', () => {
    const host = mount(() => h(TestChatList, { list, selected: 1 }))
    const rows = host.querySelectorAll('li > button')

    expect(rows).toHaveLength(2)
    expect(rows[0]?.getAttribute('aria-current')).toBe('true')
    expect(rows[1]?.getAttribute('aria-current')).toBeNull()
  })

  it('emits select and the new model value, ignoring disabled rows', () => {
    const onSelect = vi.fn()
    const onUpdate = vi.fn()
    const host = mount(() => h(TestChatList, { list, 'onSelect': onSelect, 'onUpdate:selected': onUpdate }))
    const rows = host.querySelectorAll<HTMLButtonElement>('li > button')

    rows[0]?.click()
    rows[1]?.click()

    expect(onSelect.mock.calls).toEqual([[1, list[0]]])
    expect(onUpdate.mock.calls).toEqual([[1]])
  })

  it('renders the empty state and the row slots', async () => {
    const props = reactive<{ list: typeof list }>({ list: [] })
    const host = mount(() => h(TestChatList, { ...props }, { message: () => 'custom preview' }))

    expect(host.querySelector('.d1-chatList__empty')?.textContent).toBe('No conversations yet')

    props.list = list
    await nextTick()

    expect(host.querySelector('.d1-chatListItem__message')?.textContent).toBe('custom preview')
  })

  it('emits select for a row that opens a router address', () => {
    const onSelect = vi.fn()
    const onUpdate = vi.fn()
    const rows = [{ id: 1, name: 'Anna', to: '/chats/1' }]
    const host = mount(() => h(TestChatList, { 'list': rows, onSelect, 'onUpdate:selected': onUpdate }))

    host.querySelector<HTMLAnchorElement>('li > a')?.click()

    expect(onSelect.mock.calls).toEqual([[1, rows[0]]])
    expect(onUpdate.mock.calls).toEqual([[1]])
  })
})

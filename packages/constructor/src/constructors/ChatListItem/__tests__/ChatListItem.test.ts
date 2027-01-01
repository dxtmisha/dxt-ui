// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'

import { mount, TestChatListItem, unmountAll } from '../../../classes/__tests__/communicationTestComponents'

afterEach(unmountAll)

describe('ChatListItem', () => {
  it('renders name, message, time and unread counter inside a button', () => {
    const host = mount(() => h(TestChatListItem, { name: 'Anna', message: 'Hi', time: '12:30', unread: 2, avatar: 'a.png' }))
    const root = host.querySelector('button')

    expect(root?.getAttribute('type')).toBe('button')
    expect(root?.classList.contains('d1-chatListItem--unread')).toBe(true)
    expect(root?.querySelector('.d1-chatListItem__name')?.textContent).toBe('Anna')
    expect(root?.querySelector('.d1-chatListItem__message')?.textContent).toBe('Hi')
    expect(root?.querySelector('.d1-chatListItem__time')?.textContent).toBe('12:30')
    expect(root?.querySelector('[data-stub="badge"]')?.textContent).toBe('2')
    expect(root?.querySelector('.d1-chatListItem__status')?.textContent).toBe('Unread')
    expect(root?.querySelector('[data-stub="avatar"]')?.getAttribute('data-image')).toBe('a.png')
  })

  it('shows typing instead of the message and hides an empty counter', () => {
    const host = mount(() => h(TestChatListItem, { name: 'Anna', message: 'Hi', typing: true, unread: 0 }))

    expect(host.querySelector('.d1-chatListItem__message')?.textContent).toBe('Typing...')
    expect(host.querySelector('[data-stub="badge"]')).toBeNull()
  })

  it('is a link with aria-current when an address is set and selected', () => {
    const host = mount(() => h(TestChatListItem, { name: 'Anna', href: '/chat/1', selected: true }))
    const root = host.querySelector('a')

    expect(root?.getAttribute('href')).toBe('/chat/1')
    expect(root?.getAttribute('aria-current')).toBe('page')
  })

  it('emits click and stays silent while disabled', () => {
    const onClick = vi.fn()
    const disabledClick = vi.fn()
    const host = mount(() => h('div', [
      h(TestChatListItem, { name: 'A', onClick }),
      h(TestChatListItem, { name: 'B', disabled: true, onClick: disabledClick })
    ]))
    const buttons = host.querySelectorAll('button')

    buttons[0]?.click()
    buttons[1]?.click()

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(disabledClick).not.toHaveBeenCalled()
    expect(buttons[1]?.disabled).toBe(true)
  })

  it('keeps the decorative avatar out of the interactive content of the row', () => {
    const host = mount(() => h(TestChatListItem, { name: 'Anna' }))

    expect(host.querySelector('[data-stub="avatar"]')?.hasAttribute('readonly')).toBe(true)
  })
})

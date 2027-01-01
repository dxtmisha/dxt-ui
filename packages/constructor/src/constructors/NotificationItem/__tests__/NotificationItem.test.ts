// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick, reactive } from 'vue'

import { mount, TestNotificationItem, unmountAll } from '../../../classes/__tests__/communicationTestComponents'

afterEach(unmountAll)

describe('NotificationItem', () => {
  it('renders headline, description, time, icon and unread status', () => {
    const host = mount(() => h(TestNotificationItem, {
      headline: 'Order',
      description: 'Shipped',
      time: 'now',
      icon: 'box',
      unread: true
    }))

    expect(host.querySelector('.d1-notificationItem__title')?.textContent).toBe('Order')
    expect(host.querySelector('.d1-notificationItem__description')?.textContent).toBe('Shipped')
    expect(host.querySelector('time')?.textContent).toBe('now')
    expect(host.querySelector('[data-stub="icon"]')?.getAttribute('data-icon')).toBe('box')
    expect(host.querySelector('.d1-notificationItem__status')?.textContent).toBe('Unread')
  })

  it('keeps the dismiss button outside the clickable area', () => {
    const onClick = vi.fn()
    const onRemove = vi.fn()
    const host = mount(() => h(TestNotificationItem, { id: 5, headline: 'A', removable: true, onClick, onRemove }))
    const remove = host.querySelector<HTMLButtonElement>('[data-stub="button"]')

    expect(host.querySelector('.d1-notificationItem__area [data-stub="button"]')).toBeNull()
    expect(remove?.getAttribute('aria-label')).toBe('Close')

    remove?.click()

    expect(onRemove).toHaveBeenCalledWith(5)
    expect(onClick).not.toHaveBeenCalled()

    host.querySelector<HTMLButtonElement>('.d1-notificationItem__area')?.click()

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('hides itself after the dismiss button only with autoHide', async () => {
    const onRemove = vi.fn()
    const host = mount(() => h('div', [
      h(TestNotificationItem, { id: 1, headline: 'Kept', removable: true }),
      h(TestNotificationItem, { id: 2, headline: 'Hidden', removable: true, autoHide: true, onRemove })
    ]))

    host.querySelectorAll<HTMLButtonElement>('.d1-notificationItem__remove').forEach(button => button.click())
    await nextTick()

    expect(onRemove).toHaveBeenCalledWith(2)
    expect(host.querySelectorAll('.d1-notificationItem__area')).toHaveLength(1)
    expect(host.textContent).toContain('Kept')
    expect(host.textContent).not.toContain('Hidden')
  })

  it('renders a link when an address is set', () => {
    const host = mount(() => h(TestNotificationItem, { headline: 'A', href: '/order/1' }))

    expect(host.querySelector('a.d1-notificationItem__area')?.getAttribute('href')).toBe('/order/1')
  })

  it('shows itself again when the component is reused for another notification', async () => {
    const props = reactive({ id: 1, headline: 'One' })
    const host = mount(() => h(TestNotificationItem, { ...props, removable: true, autoHide: true }))

    host.querySelector<HTMLButtonElement>('.d1-notificationItem__remove')?.click()
    await nextTick()

    expect(host.textContent).not.toContain('One')

    props.id = 2
    props.headline = 'Two'
    await nextTick()

    expect(host.textContent).toContain('Two')
  })

  it('keeps the decorative avatar out of the interactive content of the row', () => {
    const host = mount(() => h(TestNotificationItem, { headline: 'A', avatar: 'a.png' }))

    expect(host.querySelector('[data-stub="avatar"]')?.hasAttribute('readonly')).toBe(true)
  })
})

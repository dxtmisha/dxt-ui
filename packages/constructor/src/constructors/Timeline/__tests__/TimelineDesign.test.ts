// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import { TestTimeline } from './testComponents'
import type { TimelineItem, TimelineSlotData } from '../basicTypes'
import type { TimelineExpose } from '../types'

describe('TimelineDesign', () => {
  const cleanups: (() => void)[] = []

  const mountTimeline = (render: () => ReturnType<typeof h>) => {
    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp({ render })
    app.mount(host)

    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    return host
  }

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('renders semantic <ol>, <li>, <time>, BEM subclasses, and exposes elementHtml ref', () => {
    const exposed = ref<TimelineExpose>()
    const items: TimelineItem[] = [
      {
        id: 'placed',
        label: 'Order placed',
        timestamp: '09:15',
        caption: 'Online checkout',
        description: 'Payment confirmed',
        status: 'success'
      },
      {
        id: 'packed',
        label: 'Packed at warehouse',
        timestamp: '11:40',
        active: true
      }
    ]

    const host = mountTimeline(() => h(TestTimeline, {
      ref: exposed,
      ariaLabel: 'Order history',
      items
    }))

    const rootElement = host.querySelector('ol')
    expect(rootElement).not.toBeNull()
    expect(exposed.value?.elementHtml).toBe(rootElement)
    expect(rootElement?.classList.contains('d1-timeline')).toBe(true)
    expect(rootElement?.classList.contains('d1-timeline__list')).toBe(true)
    expect(rootElement?.getAttribute('aria-label')).toBe('Order history')

    const listItems = host.querySelectorAll('li')
    expect(listItems).toHaveLength(2)

    expect(listItems[0]?.getAttribute('aria-current')).toBeNull()
    expect(listItems[0]?.querySelector('time.d1-timeline__timestamp')?.textContent).toBe('09:15')
    expect(listItems[0]?.querySelector('.d1-timeline__label')?.textContent).toBe('Order placed')
    expect(listItems[0]?.querySelector('.d1-timeline__caption')?.textContent).toBe('Online checkout')
    expect(listItems[0]?.querySelector('.d1-timeline__description')?.textContent).toBe('Payment confirmed')
    expect(listItems[0]?.querySelector('.d1-timeline__dot')?.getAttribute('aria-hidden')).toBe('true')
    expect(listItems[0]?.querySelector('.d1-timeline__connector')?.getAttribute('aria-hidden')).toBe('true')

    expect(listItems[1]?.getAttribute('aria-current')).toBe('step')
    expect(listItems[1]?.classList.contains('d1-timeline--last')).toBe(true)
    expect(listItems[1]?.querySelector('.d1-timeline__connector')).toBeNull()
  })

  it('places pending node at the end normally and at the top with a connector when reverse is true', async () => {
    const isReversed = ref(false)
    const items = ref<TimelineItem[]>([
      { id: 'first', label: 'First event', status: 'success' },
      { id: 'second', label: 'Second event', status: 'active' }
    ])

    const host = mountTimeline(() => h(TestTimeline, {
      items: items.value,
      reverse: isReversed.value,
      pending: 'Awaiting handoff'
    }))

    // Normal order: First -> Second (connector) -> Pending (--last, no connector)
    let listItems = host.querySelectorAll('li')
    expect(listItems).toHaveLength(3)
    expect(listItems[0]?.textContent).toContain('First event')
    expect(listItems[0]?.querySelector('.d1-timeline__connector')).not.toBeNull()
    expect(listItems[1]?.textContent).toContain('Second event')
    expect(listItems[1]?.classList.contains('d1-timeline--last')).toBe(false)
    expect(listItems[1]?.querySelector('.d1-timeline__connector')).not.toBeNull()
    expect(listItems[2]?.classList.contains('d1-timeline__pending')).toBe(true)
    expect(listItems[2]?.classList.contains('d1-timeline--last')).toBe(true)
    expect(listItems[2]?.querySelector('.d1-timeline__connector')).toBeNull()
    expect(listItems[2]?.querySelector('.d1-timeline__label')?.textContent).toBe('Awaiting handoff')

    // Reverse order: Pending (connector, not --last) -> Second (connector) -> First (--last, no connector)
    isReversed.value = true
    await nextTick()

    listItems = host.querySelectorAll('li')
    expect(listItems).toHaveLength(3)
    expect(listItems[0]?.classList.contains('d1-timeline__pending')).toBe(true)
    expect(listItems[0]?.classList.contains('d1-timeline--last')).toBe(false)
    expect(listItems[0]?.querySelector('.d1-timeline__connector')).not.toBeNull()
    expect(listItems[1]?.textContent).toContain('Second event')
    expect(listItems[1]?.classList.contains('d1-timeline--last')).toBe(false)
    expect(listItems[1]?.querySelector('.d1-timeline__connector')).not.toBeNull()
    expect(listItems[2]?.textContent).toContain('First event')
    expect(listItems[2]?.classList.contains('d1-timeline--last')).toBe(true)
    expect(listItems[2]?.querySelector('.d1-timeline__connector')).toBeNull()

    // Reverse + pending with empty items: Pending is sole item (--last, no connector)
    items.value = []
    await nextTick()

    listItems = host.querySelectorAll('li')
    expect(listItems).toHaveLength(1)
    expect(listItems[0]?.classList.contains('d1-timeline__pending')).toBe(true)
    expect(listItems[0]?.classList.contains('d1-timeline--last')).toBe(true)
    expect(listItems[0]?.querySelector('.d1-timeline__connector')).toBeNull()
  })

  it('resolves string and object IconValue via getBind, merges iconAttrs, and ignores blank icons', () => {
    const items: TimelineItem[] = [
      { id: 0, label: 'String icon', icon: 'local_shipping' },
      { id: 'pending', label: 'Object icon', icon: { icon: 'inventory_2', turn: true } },
      { label: 'Blank icon falls back to dot', icon: '   ' }
    ]

    const host = mountTimeline(() => h(TestTimeline, {
      items,
      pending: 'Final step',
      iconAttrs: { size: 'sm' }
    }))

    const listItems = host.querySelectorAll('li')
    expect(listItems).toHaveLength(4)

    const firstIconWrapper = listItems[0]?.querySelector('.d1-timeline__icon')
    const firstMockIcon = firstIconWrapper?.querySelector('.mock-icon')
    expect(firstIconWrapper?.getAttribute('aria-hidden')).toBe('true')
    expect(firstMockIcon?.getAttribute('data-icon')).toBe('local_shipping')
    expect(firstMockIcon?.getAttribute('data-size')).toBe('sm')
    expect(firstMockIcon?.getAttribute('aria-hidden')).toBe('true')

    const secondIconWrapper = listItems[1]?.querySelector('.d1-timeline__icon')
    const secondMockIcon = secondIconWrapper?.querySelector('.mock-icon')
    expect(secondMockIcon?.getAttribute('data-icon')).toBe('inventory_2')
    expect(secondMockIcon?.getAttribute('data-turn')).toBe('true')
    expect(secondMockIcon?.getAttribute('data-size')).toBe('sm')
    expect(secondMockIcon?.getAttribute('aria-hidden')).toBe('true')

    expect(listItems[2]?.querySelector('.d1-timeline__icon')).toBeNull()
    expect(listItems[2]?.querySelector('.d1-timeline__dot')).not.toBeNull()
  })

  it('supports #dot, #label, #description, #timestamp, #pending, and #default slots', () => {
    const capturedSlotData: TimelineSlotData[] = []
    const items: TimelineItem[] = [
      { id: 'a', label: 'Raw label', description: 'Raw desc', timestamp: '10:00', status: 'active' }
    ]

    const host = mountTimeline(() => h(
      TestTimeline,
      { items },
      {
        dot: (slotData: TimelineSlotData) => {
          capturedSlotData.push(slotData)
          return h('span', { class: 'slot-dot' }, `#${slotData.index + 1}`)
        },
        label: (slotData: TimelineSlotData) => h('strong', { class: 'slot-label' }, `Custom: ${slotData.item.label}`),
        description: (slotData: TimelineSlotData) => h('p', { class: 'slot-description' }, `Desc: ${slotData.status}`),
        timestamp: (slotData: TimelineSlotData) => h('span', { class: 'slot-timestamp' }, `At ${slotData.item.timestamp}`),
        pending: () => h('span', { class: 'slot-pending' }, 'Waiting slot'),
        default: () => h('li', { class: 'slot-default-entry' }, 'Trailing entry')
      }
    ))

    expect(capturedSlotData).toHaveLength(1)
    expect(capturedSlotData[0]).toMatchObject({
      index: 0,
      status: 'active',
      active: true,
      isLast: false
    })

    // Custom #dot slot must NOT force aria-hidden="true" onto its container
    const iconContainer = host.querySelector('.d1-timeline__icon')
    expect(iconContainer).not.toBeNull()
    expect(iconContainer?.getAttribute('aria-hidden')).toBeNull()
    expect(iconContainer?.querySelector('.slot-dot')?.textContent).toBe('#1')

    expect(host.querySelector('.slot-label')?.textContent).toBe('Custom: Raw label')
    expect(host.querySelector('.slot-description')?.textContent).toBe('Desc: active')
    expect(host.querySelector('time.d1-timeline__timestamp .slot-timestamp')?.textContent).toBe('At 10:00')
    expect(host.querySelector('.d1-timeline__pending .slot-pending')?.textContent).toBe('Waiting slot')
    expect(host.querySelector('ol > li.slot-default-entry')?.textContent).toBe('Trailing entry')
  })

  it('supports #item slot replacing internal item structure while keeping <li> classes and aria-current', () => {
    const items: TimelineItem[] = [
      { id: 'one', label: 'Step one', status: 'success' },
      { id: 'two', label: 'Step two', active: true }
    ]

    const host = mountTimeline(() => h(
      TestTimeline,
      { items },
      {
        item: (slotData: TimelineSlotData) => h(
          'div',
          { class: 'custom-full-item' },
          `${slotData.index}:${slotData.item.label}:${slotData.isLast}`
        )
      }
    ))

    const listItems = host.querySelectorAll('li')
    expect(listItems).toHaveLength(2)
    expect(listItems[0]?.classList.contains('d1-timeline--status--success')).toBe(true)
    expect(listItems[0]?.querySelector('.d1-timeline__rail')).toBeNull()
    expect(listItems[0]?.querySelector('.custom-full-item')?.textContent).toBe('0:Step one:false')

    expect(listItems[1]?.getAttribute('aria-current')).toBe('step')
    expect(listItems[1]?.classList.contains('d1-timeline--last')).toBe(true)
    expect(listItems[1]?.querySelector('.custom-full-item')?.textContent).toBe('1:Step two:true')
  })

  it('applies skeleton classes across item nodes, connectors, and reverse pending node', () => {
    const host = mountTimeline(() => h(TestTimeline, {
      isSkeleton: true,
      reverse: true,
      pending: 'Syncing...',
      items: [
        {
          label: 'Created',
          timestamp: '09:00',
          caption: 'Web',
          description: 'Initial record'
        },
        {
          label: 'Dispatched',
          timestamp: '12:00',
          icon: 'local_shipping'
        }
      ]
    }))

    const listItems = host.querySelectorAll('li')
    expect(listItems).toHaveLength(3)

    // Leading pending item in reverse mode has skeleton dot, connector border, and label text
    expect(listItems[0]?.querySelector('.d1-timeline__dot')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(listItems[0]?.querySelector('.d1-timeline__connector')?.classList.contains('d1-skeleton__border')).toBe(true)
    expect(listItems[0]?.querySelector('.d1-timeline__label')?.classList.contains('d1-skeleton__text')).toBe(true)

    // Reversed first data item (Dispatched) has skeleton icon background, connector border, label, timestamp
    expect(listItems[1]?.querySelector('.d1-timeline__icon')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(listItems[1]?.querySelector('.d1-timeline__connector')?.classList.contains('d1-skeleton__border')).toBe(true)
    expect(listItems[1]?.querySelector('.d1-timeline__label')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(listItems[1]?.querySelector('.d1-timeline__timestamp')?.classList.contains('d1-skeleton__textVariant')).toBe(true)

    // Final data item (Created) has skeleton caption and description textVariant classes
    expect(listItems[2]?.querySelector('.d1-timeline__caption')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(listItems[2]?.querySelector('.d1-timeline__description')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import { TestTimeline } from './testComponents'
import type { TimelineItem, TimelineStatus } from '../basicTypes'

describe('Timeline', () => {
  const cleanups: (() => void)[] = []

  const mountComponent = (render: () => ReturnType<typeof h>) => {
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

  it('renders all six semantic statuses with accurate classes and aria-current="step"', () => {
    const statuses: TimelineStatus[] = ['default', 'active', 'success', 'warning', 'error', 'muted']
    const items: TimelineItem[] = statuses.map((status, index) => ({
      id: status,
      label: `Event ${index + 1}`,
      status
    }))

    const host = mountComponent(() => h(TestTimeline, { items }))
    const listItems = host.querySelectorAll('li')

    expect(listItems).toHaveLength(statuses.length)
    statuses.forEach((status, index) => {
      const currentItem = listItems[index]
      expect(currentItem?.classList.contains(`d1-timeline--status--${status}`)).toBe(true)
      expect(currentItem?.classList.contains('d1-timeline--active')).toBe(status === 'active')
      expect(currentItem?.getAttribute('aria-current')).toBe(status === 'active' ? 'step' : null)
      expect(currentItem?.classList.contains('d1-timeline--odd')).toBe(index % 2 === 1)
      expect(currentItem?.classList.contains('d1-timeline--last')).toBe(index === statuses.length - 1)
    })
  })

  it('supports reverse ordering without mutating caller items', () => {
    const items: TimelineItem[] = [
      { id: '1', label: 'Ordered', timestamp: '09:00', status: 'success' },
      { id: '2', label: 'Packed', timestamp: '10:00', status: 'warning' },
      { id: '3', label: 'Shipped', timestamp: '11:00', status: 'active' }
    ]

    const host = mountComponent(() => h(TestTimeline, {
      items,
      reverse: true
    }))

    const labels = Array.from(host.querySelectorAll('.d1-timeline__label')).map(node => node.textContent)
    expect(labels).toEqual(['Shipped', 'Packed', 'Ordered'])
    expect(items.map(entry => entry.label)).toEqual(['Ordered', 'Packed', 'Shipped'])

    const listItems = host.querySelectorAll('li')
    expect(listItems[0]?.getAttribute('aria-current')).toBe('step')
    expect(listItems[0]?.querySelector('.d1-timeline__connector')).not.toBeNull()
    expect(listItems[2]?.classList.contains('d1-timeline--last')).toBe(true)
    expect(listItems[2]?.querySelector('.d1-timeline__connector')).toBeNull()
  })

  it('renders pending states for boolean true, string label, custom slot, and reverse + pending', () => {
    const items: TimelineItem[] = [
      { label: 'Created', status: 'success' },
      { label: 'Packed', status: 'active' }
    ]

    // Boolean pending: renders pulsing dot without empty content wrapper and provides accessible Loading label
    const booleanHost = mountComponent(() => h(TestTimeline, { items, pending: true }))
    const booleanPending = booleanHost.querySelector('.d1-timeline__pending')
    expect(booleanPending).not.toBeNull()
    expect(booleanPending?.classList.contains('d1-timeline--last')).toBe(true)
    expect(booleanPending?.getAttribute('aria-label')).toBe('Loading')
    expect(booleanPending?.querySelector('.d1-timeline__dot')).not.toBeNull()
    expect(booleanPending?.querySelector('.d1-timeline__content')).toBeNull()
    expect(booleanPending?.querySelector('.d1-timeline__label')).toBeNull()

    // String pending: renders label inside pending content without redundant aria-label
    const stringHost = mountComponent(() => h(TestTimeline, { items, pending: 'Waiting for delivery...' }))
    expect(stringHost.querySelector('.d1-timeline__pending')?.getAttribute('aria-label')).toBeNull()
    expect(stringHost.querySelector('.d1-timeline__pending .d1-timeline__label')?.textContent).toBe('Waiting for delivery...')

    // Slot pending without boolean/string prop
    const slotHost = mountComponent(() => h(
      TestTimeline,
      { items },
      { pending: () => h('em', { class: 'pending-em' }, 'Live courier ETA') }
    ))
    expect(slotHost.querySelector('.d1-timeline__pending .pending-em')?.textContent).toBe('Live courier ETA')

    // Reverse + pending: pending appears FIRST with connector down to most recent item
    const reverseHost = mountComponent(() => h(TestTimeline, {
      items,
      reverse: true,
      pending: 'Next milestone'
    }))
    const reverseItems = reverseHost.querySelectorAll('li')
    expect(reverseItems).toHaveLength(3)
    expect(reverseItems[0]?.classList.contains('d1-timeline__pending')).toBe(true)
    expect(reverseItems[0]?.classList.contains('d1-timeline--last')).toBe(false)
    expect(reverseItems[0]?.querySelector('.d1-timeline__connector')).not.toBeNull()
    expect(reverseItems[1]?.textContent).toContain('Packed')
    expect(reverseItems[2]?.textContent).toContain('Created')
    expect(reverseItems[2]?.classList.contains('d1-timeline--last')).toBe(true)
  })

  it.each(['start', 'end', 'alternate'] as const)('applies align="%s" modifier class', (align) => {
    const host = mountComponent(() => h(TestTimeline, {
      align,
      items: [
        { label: 'One' },
        { label: 'Two' }
      ]
    }))

    expect(host.querySelector('ol')?.classList.contains(`d1-timeline--align--${align}`)).toBe(true)
  })

  it('applies direction="vertical"|"horizontal", tabindex="0" only on horizontal, and compact modifier', () => {
    const verticalHost = mountComponent(() => h(TestTimeline, {
      direction: 'vertical',
      items: [{ label: 'Step 1' }]
    }))
    const verticalRoot = verticalHost.querySelector('ol')
    expect(verticalRoot?.classList.contains('d1-timeline--direction--vertical')).toBe(true)
    expect(verticalRoot?.getAttribute('tabindex')).toBeNull()

    const horizontalHost = mountComponent(() => h(TestTimeline, {
      direction: 'horizontal',
      compact: true,
      items: [{ label: 'Step 1' }, { label: 'Step 2' }]
    }))
    const horizontalRoot = horizontalHost.querySelector('ol')
    expect(horizontalRoot?.classList.contains('d1-timeline--direction--horizontal')).toBe(true)
    expect(horizontalRoot?.classList.contains('d1-timeline--compact')).toBe(true)
    expect(horizontalRoot?.getAttribute('tabindex')).toBe('0')
  })

  it('renders empty list cleanly with zero items and handles reactive prop updates', async () => {
    const items = ref<TimelineItem[]>([])
    const direction = ref<'vertical' | 'horizontal'>('vertical')
    const align = ref<'start' | 'end' | 'alternate'>('start')
    const reverse = ref(false)
    const pending = ref<boolean | string>(false)
    const compact = ref(false)
    const isSkeleton = ref(false)

    const host = mountComponent(() => h(TestTimeline, {
      'data-testid': 'timeline-reactive',
      'class': 'extra-custom-class',
      'items': items.value,
      'direction': direction.value,
      'align': align.value,
      'reverse': reverse.value,
      'pending': pending.value,
      'compact': compact.value,
      'isSkeleton': isSkeleton.value
    }))

    const rootElement = host.querySelector('ol[data-testid="timeline-reactive"]')
    expect(rootElement).not.toBeNull()
    expect(rootElement?.classList.contains('extra-custom-class')).toBe(true)
    expect(rootElement?.classList.contains('d1-timeline')).toBe(true)
    expect(rootElement?.querySelectorAll('li')).toHaveLength(0)

    items.value = [
      { id: 'step-1', label: 'Created', status: 'success' },
      { id: 'step-2', label: 'In progress', status: 'active' }
    ]
    direction.value = 'horizontal'
    align.value = 'alternate'
    compact.value = true
    pending.value = 'Finalizing'
    reverse.value = true
    isSkeleton.value = true
    await nextTick()

    expect(rootElement?.classList.contains('d1-timeline--direction--horizontal')).toBe(true)
    expect(rootElement?.classList.contains('d1-timeline--align--alternate')).toBe(true)
    expect(rootElement?.classList.contains('d1-timeline--compact')).toBe(true)
    expect(rootElement?.getAttribute('tabindex')).toBe('0')

    const listItems = rootElement?.querySelectorAll('li') ?? []
    expect(listItems).toHaveLength(3)
    expect(listItems[0]?.classList.contains('d1-timeline__pending')).toBe(true)
    expect(listItems[0]?.querySelector('.d1-timeline__connector')?.classList.contains('d1-skeleton__border')).toBe(true)
    expect(listItems[1]?.textContent).toContain('In progress')
    expect(listItems[2]?.textContent).toContain('Created')
    expect(rootElement?.querySelectorAll('[class*="d1-skeleton__"]').length).toBeGreaterThan(0)

    isSkeleton.value = false
    direction.value = 'vertical'
    pending.value = false
    await nextTick()

    expect(rootElement?.getAttribute('tabindex')).toBeNull()
    expect(rootElement?.querySelectorAll('[class*="d1-skeleton__"]')).toHaveLength(0)
    expect(rootElement?.querySelector('.d1-timeline__pending')).toBeNull()
    expect(rootElement?.querySelectorAll('li')).toHaveLength(2)
  })
})

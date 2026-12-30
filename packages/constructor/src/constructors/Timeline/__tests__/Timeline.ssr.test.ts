// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, effectScope, h, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { DesignName, ServerStorage } from '@dxtmisha/functional'

import { Timeline } from '../Timeline'
import type { TimelineItem, TimelineSlotData } from '../basicTypes'
import { TestTimeline } from './testComponents'

describe('Timeline (SSR)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('evaluates Timeline orchestrator and renders vertical, horizontal, reverse+pending, and skeleton states on server without browser APIs or warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warnSpy = vi.spyOn(console, 'warn')
    const errorSpy = vi.spyOn(console, 'error')

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const scope = effectScope()
    const orchestrator = scope.run(() => new Timeline(
      {
        direction: 'horizontal',
        ariaLabel: 'Shipment progress',
        reverse: true,
        pending: 'Delivering',
        isSkeleton: true,
        items: [
          { id: '1', label: 'Ordered', status: 'success' },
          { id: '2', label: 'Shipped', status: 'active' }
        ]
      },
      ref<HTMLOListElement | undefined>(undefined),
      new DesignName('d1.timeline')
    ))!

    expect(orchestrator.getItems().map(entry => entry.label)).toEqual(['Shipped', 'Ordered'])
    expect(orchestrator.binds).toEqual({
      'aria-label': 'Shipment progress',
      'tabindex': 0
    })
    expect(orchestrator.getSkeletonClass('classText')).toEqual({ 'd1-skeleton__text': true })
    scope.stop()

    const items: TimelineItem[] = [
      {
        id: 'ordered',
        label: 'Order placed',
        timestamp: '09:15',
        caption: 'Web store',
        description: 'Payment confirmed',
        icon: 'receipt_long',
        status: 'success'
      },
      {
        id: 'transit',
        label: 'In transit',
        timestamp: '14:20',
        icon: { icon: 'local_shipping', turn: true },
        status: 'active'
      },
      {
        id: 'delivered',
        label: 'Delivered',
        status: 'muted'
      }
    ]

    const verticalHtml = await renderToString(createSSRApp({
      render: () => h(TestTimeline, {
        ariaLabel: 'Order tracking',
        align: 'alternate',
        items
      })
    }))

    expect(verticalHtml).toContain('<ol')
    expect(verticalHtml).toContain('aria-label="Order tracking"')
    expect(verticalHtml).toContain('d1-timeline--align--alternate')
    expect(verticalHtml).toContain('aria-current="step"')
    expect(verticalHtml).toContain('<time class="d1-timeline__timestamp">09:15</time>')
    expect(verticalHtml).toContain('data-icon="receipt_long"')
    expect(verticalHtml).toContain('data-icon="local_shipping"')
    expect(verticalHtml).toContain('data-turn="true"')
    expect(verticalHtml).not.toContain('tabindex="0"')

    const horizontalReversePendingHtml = await renderToString(createSSRApp({
      render: () => h(TestTimeline, {
        direction: 'horizontal',
        compact: true,
        reverse: true,
        pending: 'Waiting for courier',
        isSkeleton: true,
        items
      })
    }))

    expect(horizontalReversePendingHtml).toContain('d1-timeline--direction--horizontal')
    expect(horizontalReversePendingHtml).toContain('d1-timeline--compact')
    expect(horizontalReversePendingHtml).toContain('tabindex="0"')
    expect(horizontalReversePendingHtml).toContain('d1-skeleton__text')
    expect(horizontalReversePendingHtml).toContain('d1-skeleton__border')
    expect(horizontalReversePendingHtml.indexOf('Waiting for courier')).toBeLessThan(
      horizontalReversePendingHtml.indexOf('Delivered')
    )

    expect(warnSpy).not.toHaveBeenCalled()
    expect(errorSpy).not.toHaveBeenCalled()
  })

  it('renders empty list and custom slots cleanly on the server without warnings', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const warnSpy = vi.spyOn(console, 'warn')
    const errorSpy = vi.spyOn(console, 'error')

    const emptyHtml = await renderToString(createSSRApp({
      render: () => h(TestTimeline, { items: [] })
    }))
    expect(emptyHtml).toContain('<ol')
    expect(emptyHtml).not.toContain('<li')

    const slottedHtml = await renderToString(createSSRApp({
      render: () => h(
        TestTimeline,
        {
          items: [{ id: 'a', label: 'Step A', status: 'active' }]
        },
        {
          dot: (slotData: TimelineSlotData) => h('span', { class: 'ssr-dot' }, `#${slotData.index + 1}`),
          label: (slotData: TimelineSlotData) => h('strong', slotData.item.label),
          pending: () => h('span', { class: 'ssr-pending' }, 'Loading next'),
          default: () => h('li', { class: 'ssr-trailing' }, 'Footer item')
        }
      )
    }))

    expect(slottedHtml).toContain('class="ssr-dot"')
    expect(slottedHtml).toContain('#1')
    expect(slottedHtml).toContain('<strong>Step A</strong>')
    expect(slottedHtml).toContain('class="ssr-pending"')
    expect(slottedHtml).toContain('class="ssr-trailing"')
    expect(warnSpy).not.toHaveBeenCalled()
    expect(errorSpy).not.toHaveBeenCalled()
  })

  it('produces deterministic HTML across repeated renders and isolates SSR requests', async () => {
    const firstStorage: Record<string, unknown> = {}
    const secondStorage: Record<string, unknown> = {}

    const renderOnce = (storage: Record<string, unknown>, label: string, pendingText: string) => {
      ServerStorage.init(() => storage)
      return renderToString(createSSRApp({
        render: () => h(TestTimeline, {
          ariaLabel: label,
          pending: pendingText,
          items: [
            { id: '1', label: `${label} step 1`, status: 'success' },
            { id: '2', label: `${label} step 2`, active: true }
          ]
        })
      }))
    }

    const firstRender = await renderOnce(firstStorage, 'Request A', 'Pending A')
    const repeatFirstRender = await renderOnce(firstStorage, 'Request A', 'Pending A')
    const secondRender = await renderOnce(secondStorage, 'Request B', 'Pending B')

    expect(firstRender).toBe(repeatFirstRender)
    expect(firstRender).toContain('Request A step 1')
    expect(firstRender).toContain('Pending A')
    expect(firstRender).not.toContain('Request B')

    expect(secondRender).toContain('Request B step 1')
    expect(secondRender).toContain('Pending B')
    expect(secondRender).not.toContain('Request A')
    expect(secondRender).not.toContain('Pending A')
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import { type ConstrClasses, DesignName, ErrorCenter } from '@dxtmisha/functional'

import { Descriptions, type DescriptionsConstructors } from '../Descriptions'
import { DescriptionsDesign } from '../DescriptionsDesign'
import type { DescriptionsItem } from '../basicTypes'
import type { DescriptionsProps } from '../props'
import type {
  DescriptionsClasses,
  DescriptionsComponents,
  DescriptionsExpose,
  DescriptionsSlots
} from '../types'
import { MockIcon, TestDescriptions } from './testComponents'

const cleanups: Array<() => void> = []
const originalClipboard = navigator.clipboard

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.useRealTimers()
  ErrorCenter.setIsConsole(true)
  Object.defineProperty(navigator, 'clipboard', {
    value: originalClipboard,
    configurable: true
  })
})

class InspectableDescriptions extends Descriptions {
  get instantiatedItems(): Partial<Record<keyof DescriptionsConstructors, unknown>> {
    return this.instances
  }
}

function mountDescriptions(
  initialProps: DescriptionsProps = {},
  slots?: DescriptionsSlots
): { container: HTMLElement, state: DescriptionsProps } {
  const container = document.createElement('div')
  document.body.appendChild(container)
  cleanups.push(() => container.remove())

  const state = reactive<DescriptionsProps>({ ...initialProps })

  const Host = defineComponent({
    setup() {
      const classes = computed<ConstrClasses>(() => ({
        main: { 'd1-descriptions': true }
      }))
      const design = new DescriptionsDesign<
        DescriptionsComponents,
        DescriptionsExpose,
        DescriptionsClasses,
        DescriptionsProps
      >(
        'd1.descriptions',
        state,
        {
          classes,
          components: { icon: MockIcon }
        }
      )

      return design.render()
    }
  })

  const app = createApp({
    render: () => h(Host, null, slots as Record<string, () => unknown>)
  })
  app.mount(container)
  cleanups.push(() => app.unmount())

  return { container, state }
}

function mountTestDescriptions(
  initialProps: DescriptionsProps & { onCopy?: (value: string, item: DescriptionsItem) => void } = {},
  slots?: DescriptionsSlots
): { container: HTMLElement, state: DescriptionsProps & { onCopy?: (value: string, item: DescriptionsItem) => void } } {
  const container = document.createElement('div')
  document.body.appendChild(container)
  cleanups.push(() => container.remove())

  const state = reactive({ ...initialProps })
  const app = createApp({
    render: () => h(TestDescriptions, state, slots as Record<string, () => unknown>)
  })
  app.mount(container)
  cleanups.push(() => app.unmount())

  return { container, state }
}

describe('Descriptions (integrated component)', () => {
  it('emits PropertyValue microdata only when schema is enabled without skeleton', async () => {
    const { container, state } = mountDescriptions({
      items: [
        { label: 'Material', value: 'Oak' },
        { label: 'Stock', value: 0 },
        { label: 'SKU', value: 'CHR-01', copyable: true },
        { label: 'Missing value' },
        { label: 'Empty value', value: '' }
      ]
    })
    await nextTick()

    expect(container.querySelector('[itemprop], [itemscope]')).toBeNull()

    state.schema = true
    await nextTick()

    const markedItems = container.querySelectorAll('[itemtype="https://schema.org/PropertyValue"]')
    expect(markedItems).toHaveLength(3)
    expect(markedItems[0]?.getAttribute('itemprop')).toBe('additionalProperty')
    expect(markedItems[0]?.querySelector('dt')?.getAttribute('itemprop')).toBe('name')
    expect(markedItems[0]?.querySelector('dt')?.textContent).toBe('Material')
    expect(markedItems[0]?.querySelector('meta[itemprop="name"]')).toBeNull()
    expect(markedItems[0]?.querySelector('[itemprop="value"]')?.textContent).toBe('Oak')

    expect(markedItems[1]?.querySelector('[itemprop="value"]')?.textContent).toBe('0')

    // Copy button must stay outside itemprop="value"
    const skuValue = markedItems[2]?.querySelector('[itemprop="value"]')
    expect(skuValue?.textContent).toBe('CHR-01')
    expect(skuValue?.querySelector('button')).toBeNull()
    expect(markedItems[2]?.querySelector('button.d1-descriptions__copy')).not.toBeNull()

    const allItems = container.querySelectorAll('.d1-descriptions__item')
    expect(allItems).toHaveLength(5)
    expect(allItems[3]?.getAttribute('itemtype')).toBeNull()
    expect(allItems[4]?.getAttribute('itemtype')).toBeNull()

    state.colon = true
    await nextTick()

    const colonItem = container.querySelectorAll('[itemtype="https://schema.org/PropertyValue"]')[0]
    expect(colonItem?.querySelector('dt')?.textContent).toBe('Material:')
    expect(colonItem?.querySelector('dt')?.getAttribute('itemprop')).toBeNull()
    expect(colonItem?.querySelector('dt > meta[itemprop="name"]')?.getAttribute('content')).toBe('Material')

    state.isSkeleton = true
    await nextTick()

    expect(container.querySelector('[itemprop], [itemscope]')).toBeNull()
  })

  it('skips PropertyValue microdata when custom item slot replaces default rendering and respects label/value slots', async () => {
    const { container: withItemSlot } = mountDescriptions(
      {
        schema: true,
        items: [{ label: 'Weight', value: '5 kg' }]
      },
      {
        item: ({ item }) => h('div', `${item.label}: ${item.value}`)
      }
    )
    const { container: withValueSlot } = mountDescriptions(
      {
        schema: true,
        colon: true,
        items: [{ label: 'Weight' }]
      },
      {
        itemLabel: ({ item }) => item.label,
        itemValue: () => '5 kg'
      }
    )
    await nextTick()

    expect(withItemSlot.querySelector('[itemprop], [itemscope]')).toBeNull()

    const item = withValueSlot.querySelector('[itemtype="https://schema.org/PropertyValue"]')
    expect(item?.querySelector('dt')?.getAttribute('itemprop')).toBe('name')
    expect(item?.querySelector('meta[itemprop="name"]')).toBeNull()
    expect(item?.querySelector('[itemprop="value"]')?.textContent).toBe('5 kg')
  })

  it('lazily instantiates DescriptionsSchema only when schema is enabled without skeleton', () => {
    let instance!: InspectableDescriptions
    const state = reactive<DescriptionsProps>({
      items: [{ label: 'Material', value: 'Oak' }]
    })

    const Host = defineComponent({
      setup() {
        instance = new InspectableDescriptions(
          state,
          ref<HTMLDivElement | undefined>(),
          new DesignName('d1.descriptions')
        )
        return () => null
      }
    })

    const container = document.createElement('div')
    const app = createApp(Host)
    app.mount(container)
    cleanups.push(() => app.unmount())

    expect(instance.instantiatedItems.schema).toBeUndefined()
    expect(instance.callInstance('schema', schema => schema.is(), false)).toBe(false)
    expect(instance.instantiatedItems.schema).toBeUndefined()

    state.schema = true
    expect(instance.callInstance('schema', schema => schema.is(), false)).toBe(true)
    expect(instance.instantiatedItems.schema).toBeDefined()
  })

  it('renders horizontal and vertical layouts, columns 1-3, span CSS vars, and row-based striped --even classes', async () => {
    const { container, state } = mountTestDescriptions({
      layout: 'horizontal',
      columns: 2,
      striped: true,
      colon: true,
      items: [
        { key: 'sku', label: 'SKU', value: 'APL-4092' },
        { key: 'weight', label: 'Weight', value: '1.2 kg' },
        { key: 'origin', label: 'Origin', value: 'Dalat, Vietnam' },
        { key: 'shelf', label: 'Shelf life', value: '14 days' },
        { key: 'storage', label: 'Storage', value: 'Keep refrigerated', span: 2 }
      ]
    })

    const root = container.querySelector<HTMLDivElement>('.d1-descriptions')
    expect(root?.classList.contains('d1-descriptions--layout--horizontal')).toBe(true)
    expect(root?.classList.contains('d1-descriptions--striped')).toBe(true)
    expect(root?.style.getPropertyValue('--d1-descriptions-sys-columns')).toBe('2')

    const itemsTwoColumns = Array.from(container.querySelectorAll<HTMLDivElement>('.d1-descriptions__item'))
    expect(itemsTwoColumns).toHaveLength(5)
    expect(itemsTwoColumns[0]?.querySelector('dt')?.textContent).toBe('SKU:')
    // 2 columns: row 0 -> [0, 1], row 1 (even) -> [2, 3], row 2 -> [4 (span 2)]
    expect(itemsTwoColumns.map(item => item.classList.contains('d1-descriptions--even'))).toEqual([
      false,
      false,
      true,
      true,
      false
    ])
    expect(itemsTwoColumns[4]?.style.getPropertyValue('--d1-descriptions-sys-span')).toBe('2')

    // Switch to 3 columns and vertical layout reactively
    state.columns = 3
    state.layout = 'vertical'
    state.colon = false
    await nextTick()

    expect(root?.classList.contains('d1-descriptions--layout--vertical')).toBe(true)
    expect(root?.style.getPropertyValue('--d1-descriptions-sys-columns')).toBe('3')
    expect(container.querySelector('dt')?.textContent).toBe('SKU')

    // 3 columns: row 0 -> [0, 1, 2], row 1 (even) -> [3, 4(span 2)]
    const itemsThreeColumns = Array.from(container.querySelectorAll<HTMLDivElement>('.d1-descriptions__item'))
    expect(itemsThreeColumns.map(item => item.classList.contains('d1-descriptions--even'))).toEqual([
      false,
      false,
      false,
      true,
      true
    ])

    // Switch to 1 column: every second item is even and span var is cleared
    state.columns = 1
    await nextTick()
    const itemsOneColumn = Array.from(container.querySelectorAll<HTMLDivElement>('.d1-descriptions__item'))
    expect(itemsOneColumn.map(item => item.classList.contains('d1-descriptions--even'))).toEqual([
      false,
      true,
      false,
      true,
      false
    ])
    expect(itemsOneColumn[4]?.style.getPropertyValue('--d1-descriptions-sys-span')).toBe('')
  })

  it('applies bordered, dotted, striped, and compact modifier classes and renders leaders', async () => {
    const { container, state } = mountTestDescriptions({
      bordered: true,
      dotted: true,
      striped: true,
      compact: true,
      items: [
        { label: 'Subtotal', value: '$42.50' },
        { label: 'Total', value: '$47.40' }
      ]
    })

    const root = container.querySelector('.d1-descriptions')
    expect(root?.classList.contains('d1-descriptions--bordered')).toBe(true)
    expect(root?.classList.contains('d1-descriptions--dotted')).toBe(true)
    expect(root?.classList.contains('d1-descriptions--striped')).toBe(true)
    expect(root?.classList.contains('d1-descriptions--compact')).toBe(true)
    expect(container.querySelectorAll('.d1-descriptions__leader')).toHaveLength(2)

    state.dotted = false
    await nextTick()
    expect(container.querySelectorAll('.d1-descriptions__leader')).toHaveLength(0)
  })

  it('copies value on click, emits copy event, toggles feedback icon and aria-label, and resets after timer', async () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    })

    const onCopy = vi.fn()
    const orderItem: DescriptionsItem = { key: 'ord', label: 'Order ID', value: 'ORD-2026-0042', copyable: true }

    const { container } = mountTestDescriptions({
      items: [
        orderItem,
        { key: 'weight', label: 'Weight', value: '1.2 kg' }
      ],
      onCopy
    })

    const copyButton = container.querySelector<HTMLButtonElement>('.d1-descriptions__copy')
    expect(copyButton).not.toBeNull()
    expect(copyButton?.getAttribute('aria-label')).toBe('Copy: Order ID')
    expect(copyButton?.classList.contains('d1-descriptions--copied')).toBe(false)
    expect(copyButton?.querySelector('[data-icon]')?.getAttribute('data-icon')).toBe('content_copy')

    copyButton?.click()
    await Promise.resolve()
    await Promise.resolve()
    await nextTick()

    expect(writeText).toHaveBeenCalledWith('ORD-2026-0042')
    expect(onCopy).toHaveBeenCalledTimes(1)
    expect(onCopy).toHaveBeenCalledWith('ORD-2026-0042', orderItem)
    expect(copyButton?.classList.contains('d1-descriptions--copied')).toBe(true)
    expect(copyButton?.getAttribute('aria-label')).toBe('Copied to the clipboard: Order ID')
    expect(copyButton?.querySelector('[data-icon]')?.getAttribute('data-icon')).toBe('check')

    vi.advanceTimersByTime(1800)
    await nextTick()

    expect(copyButton?.classList.contains('d1-descriptions--copied')).toBe(false)
    expect(copyButton?.getAttribute('aria-label')).toBe('Copy: Order ID')
    expect(copyButton?.querySelector('[data-icon]')?.getAttribute('data-icon')).toBe('content_copy')
  })

  it('supports custom copy icons and labels and keeps state unchanged on clipboard failure', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Denied'))
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    })
    ErrorCenter.setIsConsole(false)

    const originalExecCommand = document.execCommand
    document.execCommand = vi.fn().mockReturnValue(false)

    try {
      const onCopy = vi.fn()
      const { container } = mountTestDescriptions({
        iconCopy: 'copy_all',
        iconCopied: 'done_all',
        textCopy: 'Copy code',
        textCopiedClipboard: 'Code copied',
        items: [{ key: 'sku', label: 'SKU', value: 'APL-4092', copyable: true }],
        onCopy
      })

      const copyButton = container.querySelector<HTMLButtonElement>('.d1-descriptions__copy')
      expect(copyButton?.getAttribute('aria-label')).toBe('Copy code: SKU')
      expect(copyButton?.querySelector('[data-icon]')?.getAttribute('data-icon')).toBe('copy_all')

      copyButton?.click()
      await Promise.resolve()
      await Promise.resolve()
      await nextTick()

      expect(onCopy).not.toHaveBeenCalled()
      expect(copyButton?.classList.contains('d1-descriptions--copied')).toBe(false)
      expect(copyButton?.getAttribute('aria-label')).toBe('Copy code: SKU')
      expect(copyButton?.querySelector('[data-icon]')?.getAttribute('data-icon')).toBe('copy_all')
    } finally {
      document.execCommand = originalExecCommand
    }
  })

  it('keeps #label strictly inside header and #default strictly below the list without duplication', () => {
    const { container } = mountTestDescriptions(
      {
        labelId: 'custom-label-id',
        items: [{ label: 'Origin', value: 'Vietnam' }]
      },
      {
        label: () => h('span', { class: 'header-label-slot' }, 'Product info'),
        default: () => h('p', { class: 'footer-default-slot' }, 'Disclaimer note')
      }
    )

    const root = container.querySelector('.d1-descriptions')
    expect(root?.getAttribute('role')).toBe('region')
    expect(root?.getAttribute('aria-labelledby')).toBe('custom-label-id')

    // #label renders inside header > heading > label
    expect(container.querySelectorAll('.header-label-slot')).toHaveLength(1)
    expect(container.querySelector('.d1-descriptions__header .d1-descriptions__label .header-label-slot')?.textContent).toBe('Product info')

    // #default renders exactly once below <dl>, never inside header
    expect(container.querySelectorAll('.footer-default-slot')).toHaveLength(1)
    expect(container.querySelector('.d1-descriptions__header .footer-default-slot')).toBeNull()
    expect(root?.lastElementChild?.classList.contains('footer-default-slot')).toBe(true)
  })

  it('passes reactive copied state and copy callback into #itemValue slot', async () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    })

    const onCopy = vi.fn()
    const { container } = mountTestDescriptions(
      {
        items: [{ key: 'code', label: 'Promo', value: 'FRESH20', copyable: true }],
        onCopy
      },
      {
        itemValue: ({ item, copied, copy }) => h(
          'button',
          {
            type: 'button',
            class: 'slot-copy-trigger',
            onClick: () => { void copy() }
          },
          copied ? `${item.value} (copied)` : String(item.value)
        )
      }
    )

    const trigger = container.querySelector<HTMLButtonElement>('.slot-copy-trigger')
    expect(trigger?.textContent).toBe('FRESH20')

    trigger?.click()
    await Promise.resolve()
    await Promise.resolve()
    await nextTick()

    expect(trigger?.textContent).toBe('FRESH20 (copied)')
    expect(onCopy).toHaveBeenCalledTimes(1)
  })

  it('handles empty or fully hidden items, skeleton toggles, and reactive updates cleanly', async () => {
    const { container, state } = mountTestDescriptions(
      {
        label: 'Empty list',
        items: [{ label: 'Secret', value: 'Hidden', hide: true }]
      },
      {
        default: () => h('div', { class: 'empty-fallback' }, 'No visible specifications')
      }
    )

    expect(container.querySelector('dl')).toBeNull()
    expect(container.querySelector('.d1-descriptions__label')?.textContent).toBe('Empty list')
    expect(container.querySelector('.empty-fallback')?.textContent).toBe('No visible specifications')

    state.items = [
      { label: 'EAN', value: '89385059741928938505974192', copyable: true }
    ]
    state.bordered = true
    state.isSkeleton = true
    await nextTick()

    expect(container.querySelector('dl.d1-descriptions__list')?.classList.contains('d1-skeleton__border')).toBe(true)
    expect(container.querySelector('.d1-descriptions__term')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(container.querySelector('.d1-descriptions__value')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(container.querySelector('.d1-descriptions__copy')?.classList.contains('d1-skeleton__none')).toBe(true)

    state.isSkeleton = false
    await nextTick()

    expect(container.querySelector('[class*="d1-skeleton__"]')).toBeNull()
  })
})

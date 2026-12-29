// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import { type ConstrClasses, DesignName } from '@dxtmisha/functional'

import { Descriptions, type DescriptionsConstructors } from '../Descriptions'
import { DescriptionsDesign } from '../DescriptionsDesign'
import type { DescriptionsProps } from '../props'
import type {
  DescriptionsClasses,
  DescriptionsComponents,
  DescriptionsExpose,
  DescriptionsSlots
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: [String, Object]
  },
  setup(props, { attrs }) {
    return () => h('span', { ...attrs, 'data-icon': String(props.icon ?? '') })
  }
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
})

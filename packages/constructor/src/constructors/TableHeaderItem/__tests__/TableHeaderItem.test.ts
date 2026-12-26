// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  computed,
  createApp,
  defineComponent,
  h,
  nextTick,
  provide,
  reactive,
  ref,
  type Ref
} from 'vue'
import type { ConstrClasses, SortColumnItem, SortDir } from '@dxtmisha/functional'

import type { SortColumn } from '../../../types/sortTypes'
import { TableHeaderItem, type TableHeaderItemConstructors } from '../TableHeaderItem'
import { TableHeaderItemDesign } from '../TableHeaderItemDesign'
import type { TableHeaderItemProps } from '../props'
import type {
  TableHeaderItemClasses,
  TableHeaderItemComponents,
  TableHeaderItemExpose,
  TableHeaderItemSlots
} from '../types'

const mountedCleanups: Array<() => void> = []

afterEach(() => {
  mountedCleanups.splice(0).reverse().forEach(unmount => unmount())
  vi.restoreAllMocks()
})

class InspectableTableHeaderItem extends TableHeaderItem {
  get instantiatedItems(): Partial<Record<keyof TableHeaderItemConstructors, unknown>> {
    return this.instances as Partial<Record<keyof TableHeaderItemConstructors, unknown>>
  }
}

const MockChip = defineComponent({
  name: 'MockChip',
  props: {
    ariaLabel: String,
    disabled: Boolean,
    icon: [String, Object],
    selected: Boolean,
    label: [String, Number]
  },
  emits: ['click'],
  setup(props, { attrs, emit }) {
    return () => h(
      'button',
      {
        'type': 'button',
        'disabled': props.disabled || undefined,
        'aria-label': props.ariaLabel,
        'aria-disabled': props.disabled ? 'true' : undefined,
        'class': ['mock-chip', attrs.class],
        'data-selected': String(Boolean(props.selected)),
        'data-disabled': String(Boolean(props.disabled)),
        'data-icon': typeof props.icon === 'string'
          ? props.icon
          : JSON.stringify(props.icon ?? ''),
        'onClick': (event: MouseEvent) => emit('click', event)
      },
      'sort'
    )
  }
})

const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    ariaLabel: String,
    dynamic: Boolean,
    icon: [String, Object]
  },
  setup(props, { attrs }) {
    return () => h('span', {
      ...attrs,
      'role': props.dynamic ? 'button' : undefined,
      'tabindex': props.dynamic ? '0' : undefined,
      'aria-label': props.dynamic ? props.ariaLabel : undefined,
      'aria-hidden': props.dynamic ? undefined : 'true',
      'data-dynamic': String(Boolean(props.dynamic)),
      'class': ['mock-icon', attrs.class],
      'data-icon': typeof props.icon === 'string' ? props.icon : JSON.stringify(props.icon ?? '')
    })
  }
})

const MockTooltip = defineComponent({
  name: 'MockTooltip',
  props: {
    label: String,
    description: String
  },
  setup(props, { attrs, slots }) {
    const open = ref(false)
    const controlBinds = {
      'class': 'mock-tooltip-trigger',
      'aria-expanded': 'false',
      'onClick': () => {
        open.value = !open.value
      },
      'onMouseover': () => {},
      'onMouseout': () => {}
    }

    return () => h(
      'span',
      {
        'class': ['mock-tooltip', attrs.class],
        'data-label': props.label,
        'data-description': props.description
      },
      [
        slots.control?.({
          ...controlBinds,
          open,
          binds: controlBinds
        }),
        slots.body
          ? h('span', { class: 'mock-tooltip-body' }, slots.body())
          : undefined
      ]
    )
  }
})

interface MountOptions {
  props?: TableHeaderItemProps
  slots?: TableHeaderItemSlots
  attrs?: Record<string, unknown>
  providedSortColumn?: Ref<SortColumn | undefined>
  providedSortDir?: Ref<SortDir | undefined>
}

async function mountTableHeaderItem(options: MountOptions = {}) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  mountedCleanups.push(() => host.remove())

  const props = reactive<TableHeaderItemProps>({ ...(options.props ?? {}) })
  const emittedSort: SortColumnItem[] = []
  let logicInstance!: InspectableTableHeaderItem

  class TestTableHeaderItemDesign extends TableHeaderItemDesign<
    TableHeaderItemComponents,
    TableHeaderItemExpose,
    TableHeaderItemClasses,
    TableHeaderItemProps
  > {
    get logic(): InspectableTableHeaderItem {
      return this.item as InspectableTableHeaderItem
    }
  }

  const Host = defineComponent({
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      const classes = computed<ConstrClasses>(() => ({
        main: {
          'd1-tableHeaderItem': true,
          'd1-tableHeaderItem--selected': props.selected,
          'd1-tableHeaderItem--disabled': props.disabled,
          'd1-tableHeaderItem--dividerX': props.dividerX,
          'd1-tableHeaderItem--dividerY': props.dividerY,
          'd1-tableHeaderItem--labelClamp': props.labelClamp,
          'd1-tableHeaderItem--stickyTop': props.stickyTop,
          'd1-tableHeaderItem--stickyLeft': props.stickyLeft
        }
      }))

      const design = new TestTableHeaderItemDesign(
        'd1.tableHeaderItem',
        props,
        {
          classes,
          slots,
          components: {
            chip: MockChip,
            icon: MockIcon,
            tooltip: MockTooltip
          },
          emits: (event: 'sort', item: SortColumnItem) => {
            if (event === 'sort') {
              emittedSort.push(item)
            }
          }
        } as unknown as ConstructorParameters<typeof TableHeaderItemDesign>[2],
        InspectableTableHeaderItem as unknown as typeof TableHeaderItem
      )

      logicInstance = design.logic
      const render = design.render()

      return () => h(render, attrs)
    }
  })

  const ProviderWrapper = defineComponent({
    setup() {
      if (options.providedSortColumn) {
        provide('sortColumn', options.providedSortColumn)
      }

      if (options.providedSortDir) {
        provide('sortDir', options.providedSortDir)
      }

      return () => h('table', [
        h('thead', [
          h('tr', [
            h(
              Host,
              options.attrs ?? {},
              (options.slots ?? {}) as Record<string, () => unknown>
            )
          ])
        ])
      ])
    }
  })

  const app = createApp(ProviderWrapper)
  app.mount(host)
  mountedCleanups.push(() => app.unmount())

  await nextTick()

  return {
    host,
    props,
    emittedSort,
    logic: logicInstance
  }
}

describe('TableHeaderItem (Integration)', () => {
  it('should render default th when empty, omit optional ARIA/body, and keep all 6 helpers lazy', async () => {
    const { host, logic } = await mountTableHeaderItem({
      attrs: { class: 'custom-header', style: { width: '160px' } }
    })

    const root = host.querySelector('.d1-tableHeaderItem') as HTMLTableCellElement
    expect(root).not.toBeNull()
    expect(root.tagName).toBe('TH')
    expect(root.classList.contains('custom-header')).toBe(true)
    expect(root.style.width).toBe('160px')
    expect(root.getAttribute('aria-disabled')).toBeNull()
    expect(root.getAttribute('aria-selected')).toBeNull()
    expect(root.getAttribute('aria-sort')).toBeNull()
    expect(root.getAttribute('scope')).toBeNull()
    expect(root.querySelector('.d1-tableHeaderItem__body')).toBeNull()
    expect(root.querySelector('.d1-tableHeaderItem__label')).toBeNull()
    expect(root.querySelector('.d1-tableHeaderItem__description')).toBeNull()

    expect(logic.hasInstance('chip')).toBe(false)
    expect(logic.hasInstance('description')).toBe(false)
    expect(logic.hasInstance('label')).toBe(false)
    expect(logic.hasInstance('skeleton')).toBe(false)
    expect(logic.hasInstance('sort')).toBe(false)
    expect(logic.hasInstance('tooltip')).toBe(false)
  })

  it('should render label, description, numeric 0, scope, Unicode content, and skeleton reactively', async () => {
    const { host, props, logic } = await mountTableHeaderItem({
      props: {
        label: 0,
        description: 0,
        index: 0,
        scope: 'col',
        colspan: 2,
        rowspan: 1,
        selected: true,
        disabled: true,
        isSkeleton: false
      }
    })

    const root = host.querySelector('.d1-tableHeaderItem') as HTMLTableCellElement
    expect(root.getAttribute('scope')).toBe('col')
    expect(root.getAttribute('colspan')).toBe('2')
    expect(root.getAttribute('rowspan')).toBe('1')
    expect(root.getAttribute('data-index')).toBe('0')
    expect(root.getAttribute('aria-selected')).toBe('true')
    expect(root.getAttribute('aria-disabled')).toBe('true')

    const body = root.querySelector('.d1-tableHeaderItem__body') as HTMLElement
    expect(body).not.toBeNull()
    expect(body.querySelector('.d1-tableHeaderItem__label')?.textContent).toBe('0')
    expect(root.querySelector('.d1-tableHeaderItem__description')?.textContent).toBe('0')

    expect(logic.hasInstance('label')).toBe(true)
    expect(logic.hasInstance('description')).toBe(true)
    expect(logic.hasInstance('skeleton')).toBe(false)
    expect(logic.hasInstance('chip')).toBe(false)
    expect(logic.hasInstance('sort')).toBe(false)
    expect(logic.hasInstance('tooltip')).toBe(false)

    props.label = 'Nguyễn — Привет 🚀'
    props.description = 'Học tiếng Việt / 日本語'
    props.isSkeleton = true
    await nextTick()

    expect(logic.hasInstance('skeleton')).toBe(true)
    const labelElement = root.querySelector('.d1-tableHeaderItem__label') as HTMLElement
    const descriptionElement = root.querySelector('.d1-tableHeaderItem__description') as HTMLElement
    expect(labelElement.textContent).toBe('Nguyễn — Привет 🚀')
    expect(descriptionElement.textContent).toBe('Học tiếng Việt / 日本語')
    expect(labelElement.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(descriptionElement.classList.contains('d1-skeleton__textVariant')).toBe(true)
  })

  it('should execute full 3-state sort cycle via chip click and synchronize aria-sort with provided refs', async () => {
    const providedSortColumn = ref<SortColumn | undefined>(undefined)
    const providedSortDir = ref<SortDir | undefined>(undefined)

    const { host, props, emittedSort, logic } = await mountTableHeaderItem({
      props: {
        label: 'Price',
        index: 'price',
        showSort: true,
        iconSort: 'swap_vert',
        iconArrowUp: 'arrow_upward',
        iconArrowDown: 'arrow_downward'
      },
      providedSortColumn,
      providedSortDir
    })

    const root = host.querySelector('.d1-tableHeaderItem') as HTMLTableCellElement
    const chipButton = root.querySelector('.mock-chip') as HTMLButtonElement
    expect(chipButton).not.toBeNull()
    expect(chipButton.getAttribute('aria-label')).toBe('Price')
    expect(chipButton.dataset.selected).toBe('false')
    expect(chipButton.dataset.disabled).toBe('false')
    expect(chipButton.dataset.icon).toBe('swap_vert')
    expect(root.getAttribute('aria-sort')).toBeNull()
    expect(logic.hasInstance('chip')).toBe(true)
    expect(logic.hasInstance('sort')).toBe(true)

    // Click 1: unsorted -> asc
    chipButton.click()
    await nextTick()
    expect(emittedSort[0]).toEqual({ column: 'price', dir: 'asc' })

    providedSortColumn.value = 'price'
    providedSortDir.value = 'asc'
    await nextTick()
    expect(root.getAttribute('aria-sort')).toBe('ascending')
    expect(chipButton.dataset.selected).toBe('true')
    expect(JSON.parse(chipButton.dataset.icon ?? '{}')).toEqual({
      icon: 'arrow_upward',
      iconActive: 'arrow_downward',
      active: false
    })

    // Click 2: asc -> desc
    chipButton.click()
    await nextTick()
    expect(emittedSort[1]).toEqual({ column: 'price', dir: 'desc' })

    providedSortDir.value = 'desc'
    await nextTick()
    expect(root.getAttribute('aria-sort')).toBe('descending')
    expect(JSON.parse(chipButton.dataset.icon ?? '{}')).toEqual({
      icon: 'arrow_upward',
      iconActive: 'arrow_downward',
      active: true
    })

    // Click 3: desc -> undefined
    chipButton.click()
    await nextTick()
    expect(emittedSort[2]).toEqual({ column: undefined, dir: undefined })

    // Switching sortColumn to another column clears aria-sort on this column
    providedSortColumn.value = 'name'
    providedSortDir.value = 'asc'
    await nextTick()
    expect(root.getAttribute('aria-sort')).toBeNull()
    expect(chipButton.dataset.selected).toBe('false')

    // Disabling header disables sort chip and suppresses sort emit
    props.disabled = true
    await nextTick()
    expect(chipButton.dataset.disabled).toBe('true')
    expect(chipButton.getAttribute('aria-disabled')).toBe('true')
    chipButton.click()
    await nextTick()
    expect(emittedSort).toHaveLength(3)

    // Disabling showSort hides sort chip cleanly after creation
    props.disabled = false
    props.showSort = false
    await nextTick()
    expect(root.querySelector('.mock-chip')).toBeNull()
  })

  it('should render tooltip with control icon and custom tooltip/context slots, keeping tooltip lazy when absent', async () => {
    const { host, props, logic } = await mountTableHeaderItem({
      props: {
        label: 'Status',
        iconTooltip: 'info'
      },
      slots: {
        context: () => h('div', { class: 'custom-context' }, 'Extra Context')
      }
    })

    const root = host.querySelector('.d1-tableHeaderItem') as HTMLTableCellElement
    expect(root.querySelector('.mock-tooltip')).toBeNull()
    expect(root.querySelector('.custom-context')?.textContent).toBe('Extra Context')
    expect(logic.hasInstance('tooltip')).toBe(false)

    props.tooltipLabel = 'Status info'
    props.tooltipDescription = 'Current workflow status'
    await nextTick()

    expect(logic.hasInstance('tooltip')).toBe(true)
    const tooltipElement = root.querySelector('.mock-tooltip') as HTMLElement
    expect(tooltipElement).not.toBeNull()
    expect(tooltipElement.dataset.label).toBe('Status info')
    expect(tooltipElement.dataset.description).toBe('Current workflow status')

    const controlIcon = tooltipElement.querySelector('.mock-icon') as HTMLElement
    expect(controlIcon).not.toBeNull()
    expect(controlIcon.dataset.icon).toBe('info')
    expect(controlIcon.dataset.dynamic).toBe('true')
    expect(controlIcon.getAttribute('role')).toBe('button')
    expect(controlIcon.getAttribute('tabindex')).toBe('0')
    expect(controlIcon.getAttribute('aria-label')).toBe('Status info')
    expect(controlIcon.getAttribute('aria-hidden')).toBeNull()
    expect(controlIcon.dataset.eventType).toBe('tooltip')
    expect(controlIcon.classList.contains('d1-tableHeaderItem__tooltip')).toBe(true)
    expect(controlIcon.classList.contains('mock-tooltip-trigger')).toBe(true)
  })

  it('should render tooltip slot content, preserve external attrs.scope, and compose external click handlers via mergeProps', async () => {
    const onClick = vi.fn()
    const { host, logic } = await mountTableHeaderItem({
      props: { label: 'Help' },
      slots: {
        tooltip: () => h('span', { class: 'slot-tooltip-content' }, 'Custom Help Body')
      },
      attrs: { scope: 'colgroup', onClick }
    })

    const root = host.querySelector('.d1-tableHeaderItem') as HTMLTableCellElement
    expect(logic.hasInstance('tooltip')).toBe(true)
    expect(root.getAttribute('scope')).toBe('colgroup')
    expect(root.querySelector('.slot-tooltip-content')?.textContent).toBe('Custom Help Body')
    const iconElement = root.querySelector('.mock-icon') as HTMLElement
    expect(iconElement.getAttribute('data-icon')).toBe('help-circle')
    expect(iconElement.getAttribute('aria-label')).toBe('Help')

    root.click()
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('should link tooltip control via aria-labelledby when label comes from #default slot, and fall back to index otherwise', async () => {
    const slotted = await mountTableHeaderItem({
      props: { index: 'all-slots' },
      slots: {
        default: () => h('span', 'Slotted Header Label'),
        tooltip: () => h('span', 'Slotted Tooltip Body')
      }
    })

    const labelElement = slotted.host.querySelector('.d1-tableHeaderItem__label') as HTMLElement
    const slottedTooltipIcon = slotted.host.querySelector('.mock-icon') as HTMLElement
    expect(labelElement.id).toBeTruthy()
    expect(slottedTooltipIcon.getAttribute('aria-labelledby')).toBe(labelElement.id)
    expect(slottedTooltipIcon.getAttribute('aria-label')).toBeNull()

    const indexOnly = await mountTableHeaderItem({
      props: { index: 'meta-column' },
      slots: {
        tooltip: () => h('span', 'Index Fallback Tooltip')
      }
    })

    const indexTooltipIcon = indexOnly.host.querySelector('.mock-icon') as HTMLElement
    expect(indexTooltipIcon.getAttribute('aria-label')).toBe('meta-column')
    expect(indexTooltipIcon.getAttribute('aria-labelledby')).toBeNull()
  })
})

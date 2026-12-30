// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Descriptions } from '../Descriptions'
import { DescriptionsCopy } from '../DescriptionsCopy'
import type { DescriptionsItem } from '../basicTypes'
import type { DescriptionsProps } from '../props'
import type { DescriptionsSlots } from '../types'

describe('Descriptions (Unit)', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  const createOrchestrator = (
    initialProps: Partial<DescriptionsProps> = {},
    slots?: DescriptionsSlots,
    constructors?: ConstructorParameters<typeof Descriptions>[6]
  ) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<DescriptionsProps>({
      columns: 1,
      colon: false,
      iconCopy: 'content_copy',
      iconCopied: 'check',
      ...initialProps
    })
    const element = ref<HTMLDivElement | undefined>(undefined)
    const naming = new DesignName('d1.descriptions')
    const emits = vi.fn()

    const instance = scope.run(() => new Descriptions(
      props,
      element,
      naming,
      undefined,
      slots,
      emits,
      constructors
    ))!

    return { props, element, naming, emits, instance }
  }

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
  })

  it('clamps columns to 1..6 across boundary, decimal, negative, and non-finite inputs and syncs styles', () => {
    const { props, instance } = createOrchestrator({ columns: undefined })

    expect(instance.getColumns()).toBe(1)
    expect(instance.styles).toEqual({ '--d1-descriptions-sys-columns': '1' })

    const cases: Array<[number | undefined, number]> = [
      [0, 1],
      [-4, 1],
      [1, 1],
      [2, 2],
      [3.9, 3],
      [6, 6],
      [7, 6],
      [100, 6],
      [Number.NaN, 1],
      [Number.POSITIVE_INFINITY, 1],
      [Number.NEGATIVE_INFINITY, 1]
    ]

    for (const [input, expected] of cases) {
      props.columns = input
      expect(instance.getColumns()).toBe(expected)
      expect(instance.styles).toEqual({ '--d1-descriptions-sys-columns': String(expected) })
    }
  })

  it('computes visual row indices across 1, 2, and 3 columns with column spans and wrapping', () => {
    const { props, instance } = createOrchestrator({ columns: 1 })

    const items: DescriptionsItem[] = [
      { label: 'SKU', value: 'A' },
      { label: 'Weight', value: 'B', span: 2 },
      { label: 'Origin', value: 'C' },
      { label: 'Shelf', value: 'D' }
    ]

    expect(instance.getItemRowIndices([])).toEqual([])
    expect(instance.getItemRowIndices(items)).toEqual([0, 1, 2, 3])

    props.columns = 2
    // Row 0: SKU (col 0..1), Weight (span 2 does not fit remaining 1 col -> wraps to Row 1)
    // Row 1: Weight (col 0..2), Row 2: Origin (col 0..1), Shelf (col 1..2)
    expect(instance.getItemRowIndices(items)).toEqual([0, 1, 2, 2])

    const twoColumnBalanced: DescriptionsItem[] = [
      { label: 'A', value: '1' },
      { label: 'B', value: '2' },
      { label: 'Full', value: '3', span: 2 },
      { label: 'C', value: '4' },
      { label: 'Oversized', value: '5', span: 5 }
    ]
    expect(instance.getItemRowIndices(twoColumnBalanced)).toEqual([0, 0, 1, 2, 3])

    props.columns = 3
    const threeColumnItems: DescriptionsItem[] = [
      { label: 'A', value: '1' },
      { label: 'B', value: '2' },
      { label: 'Span2', value: '3', span: 2 },
      { label: 'C', value: '4' },
      { label: 'Span3', value: '5', span: 3 },
      { label: 'BadSpan', value: '6', span: -2 },
      { label: 'DecimalSpan', value: '7', span: 2.9 }
    ]
    // Row 0: A(1), B(1) -> col 2; Span2 wraps to Row 1 (0..2); C fits Row 1 (2..3)
    // Row 2: Span3 (0..3); Row 3: BadSpan(1 -> 0..1), DecimalSpan(2 -> 1..3)
    expect(instance.getItemRowIndices(threeColumnItems)).toEqual([0, 0, 1, 1, 2, 3, 3])
  })

  it('computes --*-sys-span styles only when columns > 1 and normalized span > 1', () => {
    const { props, instance } = createOrchestrator({ columns: 1 })

    expect(instance.getItemStyles({ label: 'A', span: 2 })).toEqual({})

    props.columns = 3
    expect(instance.getItemStyles({ label: 'NoSpan' })).toEqual({})
    expect(instance.getItemStyles({ label: 'One', span: 1 })).toEqual({})
    expect(instance.getItemStyles({ label: 'Zero', span: 0 })).toEqual({})
    expect(instance.getItemStyles({ label: 'Negative', span: -1 })).toEqual({})
    expect(instance.getItemStyles({ label: 'NaN', span: Number.NaN })).toEqual({})
    expect(instance.getItemStyles({ label: 'Nullish', span: null as unknown as number })).toEqual({})
    expect(instance.getItemStyles({ label: 'Two', span: 2 })).toEqual({ '--d1-descriptions-sys-span': '2' })
    expect(instance.getItemStyles({ label: 'Decimal', span: 2.7 })).toEqual({ '--d1-descriptions-sys-span': '2' })
    expect(instance.getItemStyles({ label: 'Clamped', span: 8 })).toEqual({ '--d1-descriptions-sys-span': '3' })
  })

  it('filters hidden items and generates stable item keys preserving numeric zero', () => {
    const { props, instance } = createOrchestrator({ items: undefined })

    expect(instance.getItems()).toEqual([])

    props.items = [
      { key: 0, label: 'ZeroKey', value: 'A' },
      { key: 'sku', label: 'SKU', value: 'B' },
      { label: 'Hidden', value: 'C', hide: true },
      { label: 'Generated', value: 'D' }
    ]

    const visible = instance.getItems()
    expect(visible).toHaveLength(3)
    expect(visible.map(entry => entry.label)).toEqual(['ZeroKey', 'SKU', 'Generated'])

    expect(instance.getItemKey(visible[0]!, 0)).toBe(0)
    expect(instance.getItemKey(visible[1]!, 1)).toBe('sku')
    expect(instance.getItemKey(visible[2]!, 2)).toBe('2-Generated')
  })

  it('builds role="region" ARIA attributes from ariaLabel, label prop, and #label slot while ignoring #default', () => {
    const { props, instance } = createOrchestrator({}, {
      default: () => 'Footer note'
    })

    // #default slot must NOT instantiate label or emit aria-labelledby
    expect(instance.aria).toEqual({})
    expect(instance.binds).toEqual({})
    expect(instance.hasInstance('label')).toBe(false)

    // ariaLabel sets role="region" + aria-label without instantiating label
    props.ariaLabel = 'Order metadata'
    expect(instance.aria).toEqual({
      'role': 'region',
      'aria-label': 'Order metadata'
    })
    expect(instance.binds).toEqual(instance.aria)
    expect(instance.hasInstance('label')).toBe(false)

    // Clearing ariaLabel and providing label prop uses role="region" + aria-labelledby
    props.ariaLabel = undefined
    props.label = 'Specs'
    props.labelId = 'specs-heading'
    expect(instance.aria).toEqual({
      'role': 'region',
      'aria-labelledby': 'specs-heading'
    })
    expect(instance.hasInstance('label')).toBe(true)

    // Removing label reactively drops role="region" and aria-labelledby
    props.label = undefined
    expect(instance.aria).toEqual({})

    // #label slot triggers role="region" + aria-labelledby
    const withLabelSlot = createOrchestrator(
      { labelId: 'slot-heading' },
      { label: () => 'Custom title' }
    )
    expect(withLabelSlot.instance.aria).toEqual({
      'role': 'region',
      'aria-labelledby': 'slot-heading'
    })
  })

  it('keeps optional dependencies lazy and supports DI constructor overrides', () => {
    const { props, instance } = createOrchestrator({
      items: [{ label: 'Weight', value: '1 kg' }]
    })

    expect(instance.hasInstance('copy')).toBe(false)
    expect(instance.hasInstance('description')).toBe(false)
    expect(instance.hasInstance('label')).toBe(false)
    expect(instance.hasInstance('schema')).toBe(false)
    expect(instance.hasInstance('skeleton')).toBe(false)

    // Checking non-copyable item and skeleton class when inactive does not instantiate helpers
    expect(instance.isItemCopied(props.items![0]!, 0)).toBe(false)
    expect(instance.getSkeletonClass('classText')).toEqual({})
    expect(instance.hasInstance('copy')).toBe(false)
    expect(instance.hasInstance('skeleton')).toBe(false)

    // Enabling skeleton returns requested utility classes and reverts cleanly when disabled
    props.isSkeleton = true
    expect(instance.getSkeletonClass('classText')).toEqual({ 'd1-skeleton__text': true })
    expect(instance.getSkeletonClass('classTextVariant')).toEqual({ 'd1-skeleton__textVariant': true })
    expect(instance.getSkeletonClass('classBorder')).toEqual({ 'd1-skeleton__border': true })
    expect(instance.getSkeletonClass('classNone')).toEqual({ 'd1-skeleton__none': true })
    expect(instance.hasInstance('skeleton')).toBe(true)

    props.isSkeleton = false
    expect(instance.getSkeletonClass('classText')).toEqual({})

    // Dependency injection override for copy controller
    const copySpy = vi.fn().mockResolvedValue(undefined)
    class CustomCopy extends DescriptionsCopy {
      override isCopied(key: string | number): boolean {
        return key === 'sku'
      }

      override copy(key: string | number, item: DescriptionsItem): Promise<void> {
        return copySpy(key, item)
      }
    }

    const injected = createOrchestrator(
      {
        textCopy: 'Copy value',
        textCopiedClipboard: 'Done!'
      },
      undefined,
      { copy: CustomCopy }
    )

    const copyableItem: DescriptionsItem = { key: 'sku', label: 'SKU', value: 'APL-1', copyable: true }
    expect(injected.instance.isItemCopied(copyableItem, 0)).toBe(true)

    const copyBinds = injected.instance.getCopyBinds(copyableItem, 0)
    expect(copyBinds).toMatchObject({
      'type': 'button',
      'aria-label': 'Done!: SKU'
    })

    const unlabeledCopyBinds = injected.instance.getCopyBinds({ key: 'blank', label: '   ', value: 'APL-2', copyable: true }, 1)
    expect(unlabeledCopyBinds).toMatchObject({
      'type': 'button',
      'aria-label': 'Copy value'
    })

    ;(copyBinds.onClick as () => void)()
    expect(copySpy).toHaveBeenCalledWith('sku', copyableItem)

    const slotData = injected.instance.getSlotData(copyableItem, 0)
    expect(slotData).toMatchObject({
      item: copyableItem,
      index: 0,
      copied: true
    })
    void slotData.copy()
    expect(copySpy).toHaveBeenCalledTimes(2)
  })
})

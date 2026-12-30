// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { SkeletonInclude } from '../../Skeleton'
import { Timeline, type TimelineConstructors } from '../Timeline'
import type { TimelineItem, TimelineStatus } from '../basicTypes'
import type { TimelineProps } from '../props'
import type { TimelineSlots } from '../types'

describe('Timeline (Unit)', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  const createOrchestrator = (
    initialProps: Partial<TimelineProps> = {},
    slots?: TimelineSlots,
    constructors?: Partial<TimelineConstructors>
  ) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<TimelineProps>({
      direction: 'vertical',
      align: 'start',
      ...initialProps
    })
    const element = ref<HTMLOListElement | undefined>(undefined)
    const naming = new DesignName('d1.timeline')

    const instance = scope.run(() => new Timeline(
      props,
      element,
      naming,
      undefined,
      slots,
      undefined,
      constructors
    ))!

    return { props, element, naming, instance }
  }

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
  })

  it('returns ordered items in normal and reverse order without mutating the source array', () => {
    const sourceItems: TimelineItem[] = [
      { id: 1, label: 'Order placed' },
      { id: 2, label: 'Packed' },
      { id: 3, label: 'Delivered' }
    ]
    const { props, instance } = createOrchestrator({ items: sourceItems })

    const normalOrder = instance.getItems()
    expect(normalOrder.map(entry => entry.label)).toEqual(['Order placed', 'Packed', 'Delivered'])
    expect(normalOrder).not.toBe(sourceItems)

    props.reverse = true
    const reversedOrder = instance.getItems()
    expect(reversedOrder.map(entry => entry.label)).toEqual(['Delivered', 'Packed', 'Order placed'])
    expect(sourceItems.map(entry => entry.label)).toEqual(['Order placed', 'Packed', 'Delivered'])
  })

  it('handles missing or non-array items safely in getItems()', () => {
    const { props, instance } = createOrchestrator()

    expect(instance.getItems()).toEqual([])

    props.items = undefined
    expect(instance.getItems()).toEqual([])

    props.items = null as unknown as TimelineItem[]
    expect(instance.getItems()).toEqual([])
  })

  it('resolves hasPending() and getPendingLabel() across boolean, string, empty, and slot inputs', () => {
    const { props, instance } = createOrchestrator()

    expect(instance.hasPending()).toBe(false)
    expect(instance.getPendingLabel()).toBe('')

    props.pending = false
    expect(instance.hasPending()).toBe(false)
    expect(instance.getPendingLabel()).toBe('')

    props.pending = ''
    expect(instance.hasPending()).toBe(false)
    expect(instance.getPendingLabel()).toBe('')

    props.pending = true
    expect(instance.hasPending()).toBe(true)
    expect(instance.getPendingLabel()).toBe('')
    expect(instance.hasInstance('text')).toBe(false)
    expect(instance.getPendingAria()).toEqual({ 'aria-label': 'Loading' })
    expect(instance.hasInstance('text')).toBe(true)

    props.textLoading = 'Fetching updates'
    expect(instance.getPendingAria()).toEqual({ 'aria-label': 'Fetching updates' })

    props.pending = 'Waiting for courier'
    expect(instance.hasPending()).toBe(true)
    expect(instance.getPendingLabel()).toBe('Waiting for courier')
    expect(instance.getPendingAria()).toEqual({})

    const slotted = createOrchestrator({}, { pending: () => 'Custom pending' })
    expect(slotted.instance.hasPending()).toBe(true)
    expect(slotted.instance.getPendingLabel()).toBe('')
    expect(slotted.instance.getPendingAria()).toEqual({})
    expect(slotted.instance.hasInstance('text')).toBe(false)
  })

  it.each<{
    name: string
    item: TimelineItem
    expectedStatus: TimelineStatus
    expectedActive: boolean
    expectedAria: Record<string, unknown>
  }>([
    {
      name: 'default when neither status nor active is set',
      item: { label: 'Created' },
      expectedStatus: 'default',
      expectedActive: false,
      expectedAria: {}
    },
    {
      name: 'active via active boolean flag',
      item: { label: 'Processing', active: true },
      expectedStatus: 'active',
      expectedActive: true,
      expectedAria: { 'aria-current': 'step' }
    },
    {
      name: 'active via explicit status',
      item: { label: 'In transit', status: 'active' },
      expectedStatus: 'active',
      expectedActive: true,
      expectedAria: { 'aria-current': 'step' }
    },
    {
      name: 'success status',
      item: { label: 'Completed', status: 'success' },
      expectedStatus: 'success',
      expectedActive: false,
      expectedAria: {}
    },
    {
      name: 'warning status with active flag preserves warning color and active semantics',
      item: { label: 'Delayed', status: 'warning', active: true },
      expectedStatus: 'warning',
      expectedActive: true,
      expectedAria: { 'aria-current': 'step' }
    },
    {
      name: 'error status',
      item: { label: 'Failed', status: 'error' },
      expectedStatus: 'error',
      expectedActive: false,
      expectedAria: {}
    },
    {
      name: 'muted status',
      item: { label: 'Upcoming', status: 'muted' },
      expectedStatus: 'muted',
      expectedActive: false,
      expectedAria: {}
    }
  ])('resolves status, active state, and item ARIA: $name', ({
    item,
    expectedStatus,
    expectedActive,
    expectedAria
  }) => {
    const { instance } = createOrchestrator()

    expect(instance.getItemStatus(item)).toBe(expectedStatus)
    expect(instance.isItemActive(item)).toBe(expectedActive)
    expect(instance.getItemAria(item)).toEqual(expectedAria)
  })

  it('builds getItemClasses() with status, active, --last, and --odd parity flags', () => {
    const { instance } = createOrchestrator()

    expect(instance.getItemClasses({ label: 'Step 1', status: 'success' }, 0, false)).toEqual({
      'd1-timeline--status--success': true,
      'd1-timeline--active': false,
      'd1-timeline--last': false,
      'd1-timeline--odd': false
    })

    expect(instance.getItemClasses({ label: 'Step 2', active: true }, 1, false)).toEqual({
      'd1-timeline--status--active': true,
      'd1-timeline--active': true,
      'd1-timeline--last': false,
      'd1-timeline--odd': true
    })

    expect(instance.getItemClasses({ label: 'Step 3', status: 'muted' }, 2, true)).toEqual({
      'd1-timeline--status--muted': true,
      'd1-timeline--active': false,
      'd1-timeline--last': true,
      'd1-timeline--odd': false
    })
  })

  it('builds getPendingClasses() for trailing pending (isLast=true) and leading reverse+pending (isLast=false)', () => {
    const { instance } = createOrchestrator()

    expect(instance.getPendingClasses()).toEqual({ 'd1-timeline--last': true })
    expect(instance.getPendingClasses(true)).toEqual({ 'd1-timeline--last': true })
    expect(instance.getPendingClasses(false)).toEqual({ 'd1-timeline--last': false })
  })

  it('builds getSlotData() with resolved status, active, index, item, and isLast', () => {
    const { instance } = createOrchestrator()
    const entry: TimelineItem = { id: 'step-2', label: 'Packed', status: 'warning', active: true }

    expect(instance.getSlotData(entry, 1, true)).toEqual({
      index: 1,
      item: entry,
      status: 'warning',
      active: true,
      isLast: true
    })
  })

  it('computes root aria, binds (including tabindex=0 on horizontal), and classes', () => {
    const { props, instance } = createOrchestrator()

    expect(instance.aria).toEqual({})
    expect(instance.binds).toEqual({})
    expect(instance.classes).toEqual({})

    props.ariaLabel = 'Order delivery timeline'
    expect(instance.aria).toEqual({ 'aria-label': 'Order delivery timeline' })
    expect(instance.binds).toEqual({ 'aria-label': 'Order delivery timeline' })
    expect(instance.binds.tabindex).toBeUndefined()

    props.direction = 'horizontal'
    expect(instance.binds).toEqual({
      'aria-label': 'Order delivery timeline',
      'tabindex': 0
    })

    props.ariaLabel = undefined
    expect(instance.binds).toEqual({ tabindex: 0 })
  })

  it('lazily instantiates skeleton dependency and resolves skeleton utility classes only when isSkeleton is true', () => {
    const { props, instance } = createOrchestrator({ isSkeleton: false })

    expect(instance.hasInstance('skeleton')).toBe(false)
    expect(instance.getSkeletonClass('classText')).toEqual({})
    expect(instance.getSkeletonClass('classBorder')).toEqual({})
    expect(instance.hasInstance('skeleton')).toBe(false)

    props.isSkeleton = true
    expect(instance.getSkeletonClass('classText')).toEqual({ 'd1-skeleton__text': true })
    expect(instance.hasInstance('skeleton')).toBe(true)
    expect(instance.getSkeletonClass('classTextVariant')).toEqual({ 'd1-skeleton__textVariant': true })
    expect(instance.getSkeletonClass('classBackground')).toEqual({ 'd1-skeleton__background': true })
    expect(instance.getSkeletonClass('classBorder')).toEqual({ 'd1-skeleton__border': true })

    props.isSkeleton = false
    expect(instance.getSkeletonClass('classText')).toEqual({})
    expect(instance.getSkeletonClass('classBorder')).toEqual({})
  })

  it('supports dependency injection override for skeleton constructor', () => {
    const skeletonSpy = vi.fn()

    class CustomSkeletonInclude extends SkeletonInclude {
      constructor(...parameters: ConstructorParameters<typeof SkeletonInclude>) {
        super(...parameters)
        skeletonSpy()
      }
    }

    const { props, instance } = createOrchestrator(
      { isSkeleton: false },
      undefined,
      { skeleton: CustomSkeletonInclude }
    )

    expect(skeletonSpy).not.toHaveBeenCalled()
    expect(instance.getSkeletonClass('classText')).toEqual({})
    expect(skeletonSpy).not.toHaveBeenCalled()

    props.isSkeleton = true
    expect(instance.getSkeletonClass('classText')).toEqual({ 'd1-skeleton__text': true })
    expect(skeletonSpy).toHaveBeenCalledTimes(1)
  })
})

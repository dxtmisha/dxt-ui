// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, h, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { DescriptionInclude } from '../../../classes/DescriptionInclude'
import { LabelInclude } from '../../../classes/LabelInclude'
import { ActionsInclude } from '../../Actions'
import { IconInclude } from '../../Icon'
import { ImageInclude } from '../../Image'
import { SkeletonInclude } from '../../Skeleton'
import { Result, type ResultConstructors } from '../Result'
import type { ResultStatus } from '../basicTypes'
import { defaultsResult, type ResultProps } from '../props'
import type { ResultSlots } from '../types'

describe('Result (Unit)', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  const createOrchestrator = (
    initialProps: Partial<ResultProps> = {},
    slots?: ResultSlots,
    constructors?: Partial<ResultConstructors>
  ) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<ResultProps>({
      ...(defaultsResult as ResultProps),
      ...initialProps
    })
    const element = ref<HTMLDivElement | undefined>(undefined)
    const naming = new DesignName('d1.result')
    const emits = vi.fn()

    const instance = scope.run(() => new Result(
      props,
      element,
      naming,
      undefined,
      slots,
      emits,
      constructors
    ))!

    return { props, element, naming, emits, instance, scope }
  }

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
  })

  describe('Status icon resolution and overrides', () => {
    it.each<{ status: ResultStatus | undefined, expectedIcon: string }>([
      { status: undefined, expectedIcon: 'info' },
      { status: 'info', expectedIcon: 'info' },
      { status: 'success', expectedIcon: 'check_circle' },
      { status: 'error', expectedIcon: 'error' },
      { status: 'warning', expectedIcon: 'warning' },
      { status: 'empty', expectedIcon: 'inbox' }
    ])('resolves default status icon "$expectedIcon" for status=$status', ({ status, expectedIcon }) => {
      const { instance } = createOrchestrator({ status })

      expect(instance.getStatusIcon()).toBe(expectedIcon)
    })

    it('prioritizes explicit icon over status defaults and supports custom status icon props', () => {
      const { props, instance } = createOrchestrator({
        status: 'success',
        iconSuccess: 'verified'
      })

      expect(instance.getStatusIcon()).toBe('verified')

      props.icon = 'celebration'
      expect(instance.getStatusIcon()).toBe('celebration')

      props.icon = { icon: 'rocket_launch', dynamic: true }
      expect(instance.getStatusIcon()).toEqual({ icon: 'rocket_launch', dynamic: true })

      props.icon = ''
      expect(instance.getStatusIcon()).toBe('verified')
    })

    it('forwards all IconPropsInclude properties including iconHide, iconDir, iconPalette, iconTurn, selected, and iconAttrs', () => {
      const { instance } = createOrchestrator({
        status: 'success',
        iconHide: true,
        iconDir: true,
        iconPalette: true,
        iconTurn: true,
        selected: true,
        iconAttrs: {
          dynamic: true,
          ariaLabel: 'Retry action'
        }
      })

      const iconBind = instance.i('icon').iconBind

      expect(iconBind).toMatchObject({
        icon: 'check_circle',
        hide: true,
        dir: true,
        asPalette: true,
        turn: true,
        active: true,
        dynamic: true,
        ariaLabel: 'Retry action'
      })
    })
  })

  describe('Image precedence and lazy dependency instantiation', () => {
    it('keeps optional dependencies uninstantiated until enabled by props or slots', () => {
      const { instance } = createOrchestrator({
        iconInfo: ''
      })

      expect(instance.aria).toEqual({
        'role': 'status',
        'aria-live': 'polite',
        'aria-atomic': 'true'
      })
      expect(instance.classes).toEqual({})
      expect(instance.hasImage()).toBe(false)
      expect(instance.callInstanceArray('icon', item => item.renderIcon())).toEqual([])
      expect(instance.callInstanceArray('image', item => item.render())).toEqual([])
      expect(instance.callInstanceArray('label', item => item.render())).toEqual([])
      expect(instance.callInstanceArray('description', item => item.render())).toEqual([])
      expect(instance.callInstanceArray('actions', item => item.render())).toEqual([])

      expect(instance.hasInstance('actions')).toBe(false)
      expect(instance.hasInstance('description')).toBe(false)
      expect(instance.hasInstance('icon')).toBe(false)
      expect(instance.hasInstance('image')).toBe(false)
      expect(instance.hasInstance('label')).toBe(false)
      expect(instance.hasInstance('skeleton')).toBe(false)
    })

    it('detects hasImage() from image prop or #image slot and prevents icon instantiation', () => {
      const { instance: withImageProp } = createOrchestrator({
        status: 'success',
        image: 'https://example.com/done.png'
      })

      expect(withImageProp.hasImage()).toBe(true)
      expect(withImageProp.callInstanceArray('icon', item => item.renderIcon())).toEqual([])
      expect(withImageProp.hasInstance('icon')).toBe(false)

      const { instance: withImageSlot } = createOrchestrator(
        { status: 'success' },
        { image: () => h('img', { src: '/hero.png', alt: 'Hero' }) }
      )

      expect(withImageSlot.hasImage()).toBe(true)
      expect(withImageSlot.callInstanceArray('icon', item => item.renderIcon())).toEqual([])
      expect(withImageSlot.hasInstance('icon')).toBe(false)

      const { instance: withBinaryImage } = createOrchestrator({
        status: 'success',
        image: new File(['data'], 'receipt.png', { type: 'image/png' })
      })

      expect(withBinaryImage.hasImage()).toBe(true)
      expect(withBinaryImage.hasInstance('icon')).toBe(false)
    })
  })

  describe('ARIA contract and binds', () => {
    it.each<{ status: ResultStatus, role: string, live: string }>([
      { status: 'error', role: 'alert', live: 'assertive' },
      { status: 'warning', role: 'status', live: 'polite' },
      { status: 'success', role: 'status', live: 'polite' },
      { status: 'info', role: 'status', live: 'polite' },
      { status: 'empty', role: 'status', live: 'polite' }
    ])('computes role="$role", aria-live="$live", and aria-atomic="true" for status="$status"', ({ status, role, live }) => {
      const { instance } = createOrchestrator({ status })

      expect(instance.aria).toEqual({
        'role': role,
        'aria-live': live,
        'aria-atomic': 'true'
      })
      expect(instance.binds).toEqual(instance.aria)
    })

    it('wires aria-labelledby and aria-describedby to label and description ids and ignores #default slot for label', () => {
      const { instance: withDefaultOnly } = createOrchestrator(
        { status: 'info' },
        { default: () => h('div', 'Extra content only') }
      )

      expect(withDefaultOnly.aria['aria-labelledby']).toBeUndefined()
      expect(withDefaultOnly.hasInstance('label')).toBe(false)

      const { instance: withProps } = createOrchestrator({
        status: 'error',
        label: 'Payment failed',
        labelId: 'result-title-id',
        description: 'Card declined',
        descriptionId: 'result-desc-id'
      })

      expect(withProps.aria).toEqual({
        'role': 'alert',
        'aria-live': 'assertive',
        'aria-atomic': 'true',
        'aria-labelledby': 'result-title-id',
        'aria-describedby': 'result-desc-id'
      })

      const { instance: withNamedSlots } = createOrchestrator(
        { status: 'success' },
        {
          label: () => h('span', 'Custom label'),
          description: () => h('span', 'Custom description')
        }
      )

      expect(withNamedSlots.aria['aria-labelledby']).toBe(withNamedSlots.i('label').id)
      expect(withNamedSlots.aria['aria-describedby']).toBe(withNamedSlots.i('description').id)
    })

    it('handles numeric 0 values for label and description without dropping ARIA links', () => {
      const { instance } = createOrchestrator({
        label: 0,
        description: 0
      })

      expect(instance.aria['aria-labelledby']).toBe(instance.i('label').id)
      expect(instance.aria['aria-describedby']).toBe(instance.i('description').id)
    })
  })

  describe('Actions alignment, secondary actions, and skeleton button merging', () => {
    it('defaults actions align to center without actionsSecondary and switches to right with actionsSecondary or actionsAttrs.listSecondary', () => {
      const { props, instance } = createOrchestrator({
        actionsList: [{ label: 'Retry' }]
      })

      expect(instance.i('actions').binds.value.align).toBe('center')

      props.actionsSecondary = [{ label: 'Cancel' }]
      expect(instance.i('actions').binds.value.align).toBe('right')

      props.actionsSecondary = undefined
      props.actionsAttrs = { listSecondary: [{ label: 'Close' }] }
      expect(instance.i('actions').binds.value.align).toBe('right')
    })

    it('respects explicit actionsAttrs.align override and gates actionsHide via canCreate', () => {
      const { instance: hidden } = createOrchestrator({
        actionsHide: true,
        actionsList: [{ label: 'Retry' }]
      })

      expect(hidden.callInstance('actions', item => item.is, false)).toBe(false)
      expect(hidden.hasInstance('actions')).toBe(false)

      const { instance: aligned } = createOrchestrator({
        actionsList: [{ label: 'Retry' }],
        actionsAttrs: { align: 'left' }
      })

      expect(aligned.i('actions').binds.value.align).toBe('left')
    })

    it('marks the buttons as skeleton and keeps the shared button attributes untouched', () => {
      const { props, instance } = createOrchestrator({
        actionsList: [{ label: 'Retry' }],
        actionsAttrs: {
          align: 'left',
          listSecondary: [{ label: 'Back' }],
          buttonAttrs: { primary: true }
        },
        isSkeleton: false
      })

      expect(instance.i('actions').binds.value.list).toEqual([{ label: 'Retry' }])
      expect(instance.i('actions').binds.value.listSecondary).toEqual([{ label: 'Back' }])

      props.isSkeleton = true

      expect(instance.i('actions').binds.value.align).toBe('left')
      expect(instance.i('actions').binds.value.list).toEqual([{ label: 'Retry', isSkeleton: true }])
      expect(instance.i('actions').binds.value.listSecondary).toEqual([{ label: 'Back', isSkeleton: true }])
      expect(instance.i('actions').binds.value.buttonAttrs).toEqual({ primary: true })
      expect(instance.i('actions').binds.value.buttonSecondaryAttrs).toBeUndefined()
    })
  })

  describe('Skeleton classes', () => {
    it('returns bordered skeleton class on root and classBackground on icon only when isSkeleton is true', () => {
      const { props, instance } = createOrchestrator({
        bordered: true,
        isSkeleton: false,
        iconAttrs: { class: 'custom-icon-class' }
      })

      expect(instance.classes).toEqual({})
      expect(instance.getSkeletonClass('classBackground')).toEqual({})
      expect(instance.hasInstance('skeleton')).toBe(false)
      expect(String(instance.i('icon').iconBind.class)).not.toContain('d1-skeleton__background')

      props.isSkeleton = true

      expect(instance.classes).toEqual({ 'd1-skeleton__border': true })
      expect(instance.getSkeletonClass('classBackground')).toEqual({ 'd1-skeleton__background': true })
      expect(instance.getSkeletonClass('classTextVariant')).toEqual({ 'd1-skeleton__textVariant': true })
      expect(instance.hasInstance('skeleton')).toBe(true)
      expect(String(instance.i('icon').iconBind.class)).toContain('d1-skeleton__background')
      expect(String(instance.i('icon').iconBind.class)).toContain('custom-icon-class')

      props.bordered = false
      expect(instance.classes).toEqual({})
    })
  })

  describe('Dependency Injection overrides', () => {
    it('supports overriding all ResultConstructors dependencies', () => {
      class CustomActions extends ActionsInclude {}
      class CustomDescription extends DescriptionInclude {}
      class CustomIcon extends IconInclude {}
      class CustomImage extends ImageInclude {}
      class CustomLabel extends LabelInclude {}
      class CustomSkeleton extends SkeletonInclude {}

      const { instance } = createOrchestrator(
        {
          label: 'Title',
          description: 'Text',
          actionsList: [{ label: 'Ok' }],
          isSkeleton: true
        },
        undefined,
        {
          actions: CustomActions,
          description: CustomDescription,
          icon: CustomIcon as unknown as typeof IconInclude,
          image: CustomImage,
          label: CustomLabel as unknown as typeof LabelInclude,
          skeleton: CustomSkeleton
        }
      )

      expect(instance.i('actions')).toBeInstanceOf(CustomActions)
      expect(instance.i('description')).toBeInstanceOf(CustomDescription)
      expect(instance.i('icon')).toBeInstanceOf(CustomIcon)
      expect(instance.i('image')).toBeInstanceOf(CustomImage)
      expect(instance.i('label')).toBeInstanceOf(CustomLabel)
      expect(instance.i('skeleton')).toBeInstanceOf(CustomSkeleton)
    })
  })
})

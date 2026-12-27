// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { type ConstrEmit, DesignName } from '@dxtmisha/functional'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { EventClickInclude } from '../../../classes/EventClickInclude'
import { TextInclude } from '../../../classes/TextInclude'
import {
  CarouselPaginationItem,
  type CarouselPaginationItemConstructors
} from '../CarouselPaginationItem'
import type { CarouselPaginationItemProps } from '../props'
import type { CarouselPaginationItemEmits } from '../types'

describe('CarouselPaginationItem (orchestrator unit)', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).reverse().forEach(scope => scope.stop())
    vi.restoreAllMocks()
  })

  const createInstance = (
    customProps: Partial<CarouselPaginationItemProps> = {},
    constructors?: Partial<CarouselPaginationItemConstructors>
  ) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<CarouselPaginationItemProps>({
      value: 1,
      selected: false,
      ...customProps
    })
    const element = ref<HTMLButtonElement>()
    const emits = vi.fn()

    let instance!: CarouselPaginationItem
    scope.run(() => {
      instance = new CarouselPaginationItem(
        props,
        element,
        new DesignName('test.carouselPaginationItem'),
        undefined,
        undefined,
        emits as unknown as ConstrEmit<CarouselPaginationItemEmits>,
        constructors
      )
    })

    return { instance, props, element, emits, scope }
  }

  describe('Lazy instantiation and canCreate guards', () => {
    it('should not instantiate enabled, event, or text eagerly in constructor', () => {
      const { instance } = createInstance()
      expect(instance.hasInstance('enabled')).toBe(false)
      expect(instance.hasInstance('event')).toBe(false)
      expect(instance.hasInstance('text')).toBe(false)
    })

    it('should skip text allocation when ariaLabel is provided or value is empty/nullish', () => {
      const { instance: customLabel } = createInstance({
        value: 2,
        ariaLabel: 'Custom slide label'
      })
      expect(customLabel.getLabel()).toBe('Custom slide label')
      expect(customLabel.hasInstance('text')).toBe(false)

      const { instance: missingValue } = createInstance({ value: undefined })
      expect(missingValue.getLabel()).toBeUndefined()
      expect(missingValue.hasInstance('text')).toBe(false)

      const { instance: nullValue } = createInstance({ value: null })
      expect(nullValue.getLabel()).toBeUndefined()
      expect(nullValue.hasInstance('text')).toBe(false)

      const { instance: emptyStringValue } = createInstance({ value: '' })
      expect(emptyStringValue.getLabel()).toBeUndefined()
      expect(emptyStringValue.hasInstance('text')).toBe(false)

      const { instance: defaultLabel } = createInstance({ value: 3 })
      expect(defaultLabel.getLabel()).toBe('Slide 3')
      expect(defaultLabel.hasInstance('text')).toBe(true)
    })
  })

  describe('Standard functional requirements (ARIA, binds, expose, and slotData)', () => {
    it('should compute WAI-ARIA attributes, tabindex, binds, expose, and slotData accurately with exact return types', () => {
      const detailPayload = { section: 'hero' }
      const { instance, props } = createInstance({
        value: 2,
        selected: true,
        detail: detailPayload
      })

      const label = instance.getLabel()
      const tabindex = instance.getTabindex()
      expectTypeOf(label).toEqualTypeOf<string | undefined>()
      expectTypeOf(tabindex).toEqualTypeOf<number>()

      expect(tabindex).toBe(0)
      expect(instance.aria).toEqual({
        'role': 'tab',
        'aria-selected': 'true',
        'aria-label': 'Slide 2',
        'tabindex': 0
      })
      expect(instance.binds).toMatchObject({
        'type': 'button',
        'disabled': undefined,
        'data-value': 2,
        'role': 'tab',
        'aria-selected': 'true',
        'aria-label': 'Slide 2',
        'tabindex': 0,
        'onClick': expect.any(Function),
        'onKeydown': expect.any(Function)
      })
      expect(instance.slotData).toEqual({
        value: 2,
        selected: true
      })
      expect(instance.expose.isSelected()).toBe(true)
      expect(instance.expose.getValue?.()).toBe(2)
      expect(instance.expose.getDetail?.()).toEqual(detailPayload)

      props.readonly = true
      expect(instance.getTabindex()).toBe(-1)
      expect(instance.aria.tabindex).toBe(-1)
      expect(instance.aria['aria-disabled']).toBe('true')
      expect(instance.binds.disabled).toBeUndefined()

      props.readonly = false
      props.disabled = true
      expect(instance.getTabindex()).toBe(-1)
      expect(instance.aria['aria-disabled']).toBe('true')
      expect(instance.binds.disabled).toBe(true)
    })
  })

  describe('Boundary values, falsy zero traps, Unicode labels, and instance isolation', () => {
    it('should preserve numeric 0 and string "0" as valid values while rejecting empty/nullish values reactively', () => {
      const { instance, props } = createInstance({ value: 0 })
      expect(instance.expose.getValue?.()).toBe(0)
      expect(instance.binds['data-value']).toBe(0)
      expect(instance.getLabel()).toBe('Slide 0')
      expect(instance.hasInstance('text')).toBe(true)

      props.value = '0'
      expect(instance.getLabel()).toBe('Slide 0')

      props.value = ''
      expect(instance.getLabel()).toBeUndefined()

      props.value = null
      expect(instance.getLabel()).toBeUndefined()

      props.value = undefined
      expect(instance.expose.getValue?.()).toBeUndefined()
      expect(instance.getLabel()).toBeUndefined()
    })

    it('should handle Cyrillic, Vietnamese diacritics, and Emoji in textSlide and ariaLabel', () => {
      const { instance, props } = createInstance({
        value: 4,
        textSlide: 'Слайд [index]'
      })
      expect(instance.getLabel()).toBe('Слайд 4')

      props.textSlide = 'Trang [index] — Tiếng Việt 🚀'
      expect(instance.getLabel()).toBe('Trang 4 — Tiếng Việt 🚀')

      props.ariaLabel = 'Перейти к слайду 4 🎯'
      expect(instance.getLabel()).toBe('Перейти к слайду 4 🎯')
    })

    it('should keep independent CarouselPaginationItem instances strictly isolated', () => {
      const first = createInstance({ value: 1, selected: true })
      const second = createInstance({ value: 2, selected: false, disabled: true })

      expect(first.instance.getTabindex()).toBe(0)
      expect(first.instance.aria['aria-selected']).toBe('true')
      expect(first.instance.binds.disabled).toBeUndefined()

      expect(second.instance.getTabindex()).toBe(-1)
      expect(second.instance.aria['aria-selected']).toBe('false')
      expect(second.instance.binds.disabled).toBe(true)
    })
  })

  describe('Index fallback, link props and hidden scale', () => {
    it('should use index as value, label and slot data when value is omitted', () => {
      const { instance } = createInstance({ value: undefined, index: 4 })

      expect(instance.binds['data-value']).toBe(4)
      expect(instance.getLabel()).toBe('Slide 4')
      expect(instance.slotData.value).toBe(4)
    })

    it('should not put href on the button and emit clickTo when to is set', () => {
      const { instance, emits } = createInstance({ href: '#slide', to: '/slides/2', value: 2 })

      expect(instance.binds.href).toBeUndefined()

      const onClick = instance.binds.onClick as (event: MouseEvent) => void
      const event = new MouseEvent('click', { cancelable: true })
      onClick(event)

      expect(emits).toHaveBeenCalledWith('clickTo', expect.objectContaining({ value: 2 }))
      expect(emits).not.toHaveBeenCalledWith('click', expect.anything(), expect.anything())
      expect(emits).not.toHaveBeenCalledWith('clickLite', expect.anything())
    })

    it('should drop a selected item with scale "none" from the tab order', () => {
      const { instance, props } = createInstance({ selected: true, scale: 'none' })

      expect(instance.getTabindex()).toBe(-1)

      props.scale = 'md'
      expect(instance.getTabindex()).toBe(0)
    })
  })

  describe('Click handling via EventClickInclude and DI overrides', () => {
    it('should emit click and clickLite via EventClickInclude only when enabled', () => {
      const detail = { origin: 'dots' }
      const { instance, props, emits } = createInstance({ value: 3, detail })
      const onClick = instance.binds.onClick as (event: MouseEvent) => void
      const event = new MouseEvent('click')

      onClick(event)
      expect(emits).toHaveBeenCalledWith('click', event, {
        type: 'click',
        value: 3,
        detail
      })
      expect(emits).toHaveBeenCalledWith('clickLite', {
        type: 'click',
        value: 3,
        detail
      })

      emits.mockClear()
      props.value = 0
      onClick(event)
      expect(emits).toHaveBeenCalledWith('click', event, {
        type: 'click',
        value: 0,
        detail
      })

      emits.mockClear()
      props.value = 'custom'
      onClick(event)
      expect(emits).toHaveBeenCalledWith('click', event, {
        type: 'click',
        value: 'custom',
        detail
      })

      emits.mockClear()
      props.value = 3
      props.readonly = true
      onClick(event)
      expect(emits).not.toHaveBeenCalled()

      emits.mockClear()
      props.readonly = false
      props.disabled = true
      onClick(event)
      expect(emits).not.toHaveBeenCalled()
    })

    it('should support dependency injection overrides for EnabledInclude, EventClickInclude, and TextInclude', () => {
      class CustomEnabled extends EnabledInclude {}
      class CustomEvent extends EventClickInclude {}
      class CustomText extends TextInclude {}

      const { instance } = createInstance(
        { value: 1 },
        {
          enabled: CustomEnabled,
          event: CustomEvent,
          text: CustomText
        }
      )

      expect(instance.i('enabled')).toBeInstanceOf(CustomEnabled)
      expect(instance.i('event')).toBeInstanceOf(CustomEvent)
      expect(instance.i('text')).toBeInstanceOf(CustomText)
    })
  })
})

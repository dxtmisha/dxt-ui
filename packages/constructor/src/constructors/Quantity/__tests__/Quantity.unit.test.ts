// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Quantity } from '../Quantity'
import type { QuantityProps } from '../props'

describe('Quantity (Unit)', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  const createOrchestrator = (initialProps: Partial<QuantityProps> = {}) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<QuantityProps>({
      min: 0,
      step: 1,
      removable: true,
      iconAdd: 'add_shopping_cart',
      iconDecrement: 'remove',
      iconDelete: 'delete',
      iconIncrement: 'add',
      ...initialProps
    })
    const element = ref<HTMLDivElement | undefined>(undefined)
    const naming = new DesignName('d1.quantity')
    const emits = vi.fn()

    const instance = scope.run(() => new Quantity(
      props,
      element,
      naming,
      undefined,
      undefined,
      emits
    ))!

    return { props, element, naming, emits, instance }
  }

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
  })

  it('lazily instantiates optional skeleton and formattedNumber dependencies', () => {
    const { props, instance } = createOrchestrator({ value: 1, editable: true })

    expect(instance.hasInstance('skeleton')).toBe(false)
    expect(instance.hasInstance('formattedNumber')).toBe(false)

    // Evaluating classes and valueClasses without isSkeleton must not instantiate skeleton
    expect(instance.classes['d1-quantity--active']).toBe(true)
    expect(instance.valueClasses).toEqual({})
    expect(instance.hasInstance('skeleton')).toBe(false)

    // Calling callInstance on formattedNumber while editable=true must skip creation
    expect(instance.callInstance('formattedNumber', item => item.render(), [])).toEqual([])
    expect(instance.hasInstance('formattedNumber')).toBe(false)

    // Enabling skeleton instantiates it on demand for the value display only (not root classes)
    props.isSkeleton = true
    expect(instance.classes['d1-skeleton__background']).toBeUndefined()
    expect(instance.valueClasses['d1-skeleton__background']).toBe(true)
    expect(instance.hasInstance('skeleton')).toBe(true)
    expect(instance.getButtonAddBinds().isSkeleton).toBe(true)
    expect(instance.getButtonDecrementBinds().isSkeleton).toBe(true)
    expect(instance.getButtonIncrementBinds().isSkeleton).toBe(true)

    // Disabling skeleton after instantiation clears valueClasses and button propagation
    props.isSkeleton = false
    expect(instance.valueClasses).toEqual({})
    expect(instance.getButtonAddBinds().isSkeleton).toBe(false)
    expect(instance.getButtonDecrementBinds().isSkeleton).toBe(false)
    expect(instance.getButtonIncrementBinds().isSkeleton).toBe(false)
  })

  it('computes ARIA attributes for group, spinbutton input and live value', () => {
    const { props, instance } = createOrchestrator({ value: 2, min: 1, max: 10 })

    expect(instance.aria).toMatchObject({
      'role': 'group',
      'aria-label': 'Quantity'
    })

    expect(instance.ariaInput).toMatchObject({
      'role': 'spinbutton',
      'aria-label': 'Quantity',
      'aria-valuenow': 2,
      'aria-valuemin': 0,
      'aria-valuemax': 10
    })

    expect(instance.ariaValue).toEqual({
      'aria-live': 'polite',
      'aria-atomic': 'true'
    })

    props.ariaLabel = 'Apples count'
    props.removable = false
    props.disabled = true
    props.readonly = true

    expect(instance.aria['aria-label']).toBe('Apples count')
    expect(instance.aria['aria-disabled']).toBe('true')
    expect(instance.aria['aria-readonly']).toBe('true')
    expect(instance.ariaInput['aria-valuemin']).toBe(1)
  })

  it('switches decrement button icon and ariaLabel between delete and decrement', () => {
    const { instance } = createOrchestrator({ value: 1, min: 0, step: 1, removable: true })

    expect(instance.getButtonDecrementBinds()).toMatchObject({
      icon: 'delete',
      ariaLabel: 'Delete',
      disabled: false
    })

    instance.i('state').increment()

    expect(instance.getButtonDecrementBinds()).toMatchObject({
      icon: 'remove',
      ariaLabel: 'Decrease',
      disabled: false
    })
  })

  it('exposes reactive slotData with action callbacks', () => {
    const { instance } = createOrchestrator({ value: 0, step: 0.5, max: 2 })

    expect(instance.slotData).toMatchObject({
      value: 0,
      min: 0,
      max: 2,
      step: 0.5,
      active: false,
      collapsed: true,
      removable: true,
      atRemoveThreshold: false
    })

    expect(instance.slotData.add()).toBe(0.5)
    expect(instance.slotData.active).toBe(true)
    expect(instance.slotData.atRemoveThreshold).toBe(true)
    expect(instance.slotData.increment()).toBe(1)
    expect(instance.slotData.decrement()).toBe(0.5)
    expect(instance.slotData.remove()).toBe(0)
  })

  it('hides visible label and keeps accessible ariaLabel on add button when labelHide is true', () => {
    const { props, instance } = createOrchestrator({ value: 0 })

    expect(instance.getButtonAddBinds()).toMatchObject({
      label: 'Add to cart',
      icon: 'add_shopping_cart'
    })
    expect(instance.getButtonAddBinds().ariaLabel).toBeUndefined()

    props.labelHide = true

    expect(instance.getButtonAddBinds().label).toBeUndefined()
    expect(instance.getButtonAddBinds()).toMatchObject({
      ariaLabel: 'Add to cart',
      icon: 'add_shopping_cart'
    })
  })

  it('builds Mask and fallback input bindings with mobile keyboard hints for integer and decimal modes', () => {
    const { props, instance } = createOrchestrator({ value: 2, step: 1, editable: true, language: 'en-US' })

    const integerMask = instance.getMaskBinds()
    expect(integerMask).toMatchObject({
      type: 'number',
      value: '2',
      fraction: 0,
      align: 'center',
      visible: false,
      visiblePartly: true,
      outlineNone: true,
      language: 'en-US'
    })
    expect(integerMask.inputAttrs).toMatchObject({
      type: 'text',
      inputmode: 'numeric',
      pattern: '[0-9]*',
      enterkeyhint: 'done',
      autocomplete: 'off',
      role: 'spinbutton'
    })

    props.step = 0.25
    const decimalMask = instance.getMaskBinds()
    expect(decimalMask).toMatchObject({
      type: 'number-format',
      fraction: 2,
      visible: true,
      visiblePartly: true
    })
    expect(decimalMask.inputAttrs).toMatchObject({
      inputmode: 'decimal',
      enterkeyhint: 'done'
    })
    expect((decimalMask.inputAttrs as Record<string, unknown>).pattern).toBeUndefined()

    props.inputMode = 'tel'
    expect((instance.getInputBinds() as Record<string, unknown>).inputmode).toBe('tel')
    expect((instance.getInputBinds() as Record<string, unknown>).pattern).toBeUndefined()
  })
})

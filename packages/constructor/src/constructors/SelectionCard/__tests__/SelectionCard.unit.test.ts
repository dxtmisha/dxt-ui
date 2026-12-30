// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { SelectionCard, type SelectionCardConstructors } from '../SelectionCard'
import { SelectionCardState } from '../SelectionCardState'
import type { SelectionCardProps } from '../props'
import type { SelectionCardSlots } from '../types'

describe('SelectionCard (Unit)', () => {
  const scopes: ReturnType<typeof effectScope>[] = []

  const createOrchestrator = (
    initialProps: Partial<SelectionCardProps> = {},
    slots?: SelectionCardSlots,
    constructors?: Partial<SelectionCardConstructors>
  ) => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<SelectionCardProps>({
      modelValue: undefined,
      value: undefined,
      ...initialProps
    })
    const element = ref<HTMLLabelElement | undefined>(undefined)
    const naming = new DesignName('d1.selectionCard')
    const emits = vi.fn()

    const instance = scope.run(() => new SelectionCard(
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

  it('lazily instantiates icon, image, skeleton and unused models only when needed', () => {
    const { props, instance } = createOrchestrator({ value: false })

    expect(instance.hasInstance('icon')).toBe(false)
    expect(instance.hasInstance('image')).toBe(false)
    expect(instance.hasInstance('skeleton')).toBe(false)
    expect(instance.hasInstance('model')).toBe(false)
    expect(instance.hasInstance('modelSelected')).toBe(false)

    // Reading classes and getSkeletonClass without isSkeleton keeps skeleton uninstantiated
    expect(instance.classes['d1-selectionCard--selected']).toBe(false)
    expect(instance.getSkeletonClass('classText')).toEqual({})
    expect(instance.hasInstance('skeleton')).toBe(false)

    // Standalone mode instantiates model, never modelSelected
    expect(instance.hasInstance('model')).toBe(true)
    expect(instance.hasInstance('modelSelected')).toBe(false)

    // Optional icon and image remain uninstantiated until configured
    expect(instance.callInstanceArray('icon', item => item.renderIcon())).toEqual([])
    expect(instance.callInstanceArray('image', item => item.render())).toEqual([])
    expect(instance.hasInstance('icon')).toBe(false)
    expect(instance.hasInstance('image')).toBe(false)

    // Enabling skeleton instantiates it on demand and clears classes cleanly when disabled
    props.isSkeleton = true
    expect(instance.classes['d1-skeleton__border']).toBe(true)
    expect(instance.getSkeletonClass('classText')).toEqual({ 'd1-skeleton__text': true })
    expect(instance.getSkeletonClass('classTextVariant')).toEqual({ 'd1-skeleton__textVariant': true })
    expect(instance.getSkeletonClass('classBackground')).toEqual({ 'd1-skeleton__background': true })
    expect(instance.hasInstance('skeleton')).toBe(true)

    props.isSkeleton = false
    expect(instance.classes['d1-skeleton__border']).toBeUndefined()
    expect(instance.getSkeletonClass('classText')).toEqual({})

    // Enabling icon/image instantiates them on demand
    props.icon = 'local_shipping'
    instance.callInstanceArray('icon', item => item.renderIcon())
    expect(instance.hasInstance('icon')).toBe(true)

    props.image = '/delivery.png'
    instance.callInstanceArray('image', item => item.render())
    expect(instance.hasInstance('image')).toBe(true)
  })

  it('keeps standalone model uninstantiated in group mode', () => {
    const { instance } = createOrchestrator({
      valueVariant: 'courier',
      selected: 'courier'
    })

    expect(instance.classes['d1-selectionCard--selected']).toBe(true)
    expect(instance.hasInstance('modelSelected')).toBe(true)
    expect(instance.hasInstance('model')).toBe(false)
  })

  it('resolves modelValue: undefined with value: true and honors explicit modelValue: false', async () => {
    const { props, instance } = createOrchestrator({
      modelValue: undefined,
      value: true
    })

    expect(instance.i('state').isSelected()).toBe(true)
    expect(instance.classes['d1-selectionCard--selected']).toBe(true)
    expect(instance.getInputBinds().checked).toBe(true)

    props.modelValue = false
    await nextTick()
    expect(instance.i('state').isSelected()).toBe(false)
    expect(instance.getInputBinds().checked).toBe(false)
  })

  it('computes ARIA attributes including label, labelledby, describedby, invalid and readonly', () => {
    const { props, instance } = createOrchestrator({
      label: 'Express delivery',
      labelId: '  express-label  ',
      description: 'Tomorrow morning',
      descriptionId: '  express-desc  ',
      invalid: true,
      readonly: true
    })

    expect(instance.aria).toEqual({
      'aria-labelledby': 'express-label',
      'aria-describedby': 'express-desc',
      'aria-invalid': 'true',
      'aria-readonly': 'true'
    })

    // Explicit ariaLabel takes precedence over aria-labelledby, keeping aria-describedby
    props.ariaLabel = '  Choose express  '
    expect(instance.aria).toEqual({
      'aria-label': 'Choose express',
      'aria-describedby': 'express-desc',
      'aria-invalid': 'true',
      'aria-readonly': 'true'
    })

    // Whitespace-only ariaLabel falls back to aria-labelledby
    props.ariaLabel = '   '
    expect(instance.aria['aria-label']).toBeUndefined()
    expect(instance.aria['aria-labelledby']).toBe('express-label')

    // Radio group mode omits aria-readonly (valid for checkbox, not radio)
    props.valueVariant = 'express'
    expect(instance.aria['aria-readonly']).toBeUndefined()

    // Missing label/description content prevents dangling aria-labelledby / aria-describedby IDs
    props.label = undefined
    props.description = undefined
    props.invalid = false
    expect(instance.aria).toEqual({})
  })

  it('binds aria-labelledby and aria-describedby when content comes from slots', () => {
    const { instance } = createOrchestrator(
      {
        labelId: 'slot-label-id',
        descriptionId: 'slot-desc-id'
      },
      {
        label: () => 'Slotted label',
        description: () => 'Slotted description'
      }
    )

    expect(instance.aria).toEqual({
      'aria-labelledby': 'slot-label-id',
      'aria-describedby': 'slot-desc-id'
    })
  })

  it('computes dynamic internal classes without duplicating properties.json token modifiers', () => {
    const { props, instance } = createOrchestrator({
      value: true,
      indicatorHide: true,
      disabled: true,
      readonly: true,
      invalid: true
    })

    expect(instance.classes).toEqual({
      'd1-selectionCard--selected': true,
      'd1-selectionCard--multiple': true,
      'd1-selectionCard--indicatorHide': true
    })

    props.valueVariant = 'courier'
    props.selected = 'pickup'
    props.indicatorHide = false
    expect(instance.classes).toEqual({
      'd1-selectionCard--selected': false,
      'd1-selectionCard--multiple': false,
      'd1-selectionCard--indicatorHide': false
    })
  })

  it('builds input bindings and enforces disabled, readonly click, arrow keydown and change guards', () => {
    const { props, instance, emits } = createOrchestrator({
      name: 'shipping',
      valueVariant: 0,
      selected: 1,
      invalid: true,
      label: 'Standard',
      labelId: 'shipping-label',
      description: '3-5 business days',
      descriptionId: 'shipping-desc'
    })

    const initialBinds = instance.getInputBinds()
    expect(initialBinds).toMatchObject({
      'type': 'radio',
      'name': 'shipping',
      'value': '0',
      'checked': false,
      'disabled': false,
      'aria-invalid': 'true',
      'aria-labelledby': 'shipping-label',
      'aria-describedby': 'shipping-desc'
    })

    // Enabled change toggles state and synchronizes target.checked
    const inputElement = document.createElement('input')
    inputElement.type = 'radio'
    inputElement.checked = true
    const changeEvent = new Event('change')
    Object.defineProperty(changeEvent, 'target', { value: inputElement })
    ;(initialBinds.onChange as (event: Event) => void)(changeEvent)

    expect(instance.i('state').isSelected()).toBe(true)
    expect(inputElement.checked).toBe(true)
    expect(emits).toHaveBeenCalledWith('change', true, {
      selected: true,
      value: 0,
      valueVariant: 0
    })

    // Readonly keeps input focusable (disabled=false), blocks click, arrows, and change
    emits.mockClear()
    props.readonly = true
    props.selected = 1
    const readonlyBinds = instance.getInputBinds()
    expect(readonlyBinds.disabled).toBe(false)

    const clickEvent = new MouseEvent('click', { cancelable: true })
    ;(readonlyBinds.onClick as (event: MouseEvent) => void)(clickEvent)
    expect(clickEvent.defaultPrevented).toBe(true)

    const arrowEvent = new KeyboardEvent('keydown', { key: 'ArrowDown', cancelable: true })
    ;(readonlyBinds.onKeydown as (event: KeyboardEvent) => void)(arrowEvent)
    expect(arrowEvent.defaultPrevented).toBe(true)

    const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true })
    ;(readonlyBinds.onKeydown as (event: KeyboardEvent) => void)(tabEvent)
    expect(tabEvent.defaultPrevented).toBe(false)

    // Checkbox group with readonly emits aria-readonly and does not block arrow keys
    props.multiple = true
    expect(instance.aria['aria-readonly']).toBe('true')
    const checkboxArrowEvent = new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true })
    ;(instance.getInputBinds().onKeydown as (event: KeyboardEvent) => void)(checkboxArrowEvent)
    expect(checkboxArrowEvent.defaultPrevented).toBe(false)
    props.multiple = false

    inputElement.checked = false
    const readonlyChangeEvent = new Event('change')
    Object.defineProperty(readonlyChangeEvent, 'target', { value: inputElement })
    ;(readonlyBinds.onChange as (event: Event) => void)(readonlyChangeEvent)
    expect(inputElement.checked).toBe(true)
    expect(emits).not.toHaveBeenCalled()

    // Disabled sets native disabled=true and prevents click
    props.readonly = false
    props.disabled = true
    const disabledBinds = instance.getInputBinds()
    expect(disabledBinds.disabled).toBe(true)

    const disabledClick = new MouseEvent('click', { cancelable: true })
    ;(disabledBinds.onClick as (event: MouseEvent) => void)(disabledClick)
    expect(disabledClick.defaultPrevented).toBe(true)

    // Non-input event target does not throw
    const nonInputChange = new Event('change')
    Object.defineProperty(nonInputChange, 'target', { value: document.createElement('div') })
    expect(() => (disabledBinds.onChange as (event: Event) => void)(nonInputChange)).not.toThrow()
  })

  it('exposes reactive slotData, focuses inputElement, and supports DI constructor overrides', () => {
    class CustomState extends SelectionCardState {
      override isSelected(): boolean {
        return true
      }
    }

    const custom = createOrchestrator({}, undefined, { state: CustomState })
    expect(custom.instance.slotData.selected).toBe(true)

    const { instance } = createOrchestrator({ value: false })
    expect(instance.slotData).toMatchObject({
      selected: false,
      disabled: false,
      readonly: false,
      multiple: true
    })
    expect(instance.slotData.toggle()).toBe(true)
    expect(instance.slotData.selected).toBe(true)

    // focus() safely no-ops without attached input, then focuses attached input
    expect(() => instance.focus()).not.toThrow()

    const nativeInput = document.createElement('input')
    document.body.append(nativeInput)
    instance.inputElement.value = nativeInput
    instance.focus()
    expect(document.activeElement).toBe(nativeInput)
    nativeInput.remove()
  })
})

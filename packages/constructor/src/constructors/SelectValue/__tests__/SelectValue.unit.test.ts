// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { SelectValue } from '../SelectValue'
import type { SelectValueProps } from '../props'

describe('SelectValue (Unit)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('computes classes, placeholder state, and trailing icon lazily', () => {
    const props = reactive<SelectValueProps>({
      placeholder: 'Choose',
      multiple: true,
      iconCancel: 'close'
    })

    const scope = effectScope()
    let instance!: SelectValue

    scope.run(() => {
      instance = new SelectValue(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.selectValue')
      )
    })

    expect(instance.hasInstance('enabled')).toBe(false)
    expect(instance.hasInstance('event')).toBe(false)
    expect(instance.hasInstance('text')).toBe(false)
    expect(instance.hasInstance('window')).toBe(false)

    expect(instance.isPlaceholder()).toBe(true)
    expect(instance.classes).toEqual({
      'd1-selectValue--placeholder': true,
      'd1-selectValue--multiple': true
    })

    expect(instance.iconTrailing).toMatchObject({
      icon: 'close',
      dynamic: true,
      ariaLabel: 'Cancel',
      class: [
        'd1-selectValue__trailing',
        'd1-window--controlStatic'
      ]
    })
    expect(instance.hasInstance('enabled')).toBe(true)
    expect(instance.hasInstance('text')).toBe(true)
    expect(instance.hasInstance('window')).toBe(true)
    expect(instance.hasInstance('event')).toBe(false)

    props.disabled = true
    expect(instance.iconTrailing).toBeUndefined()

    props.disabled = false
    props.readonly = true
    expect(instance.iconTrailing).toBeUndefined()

    props.readonly = false
    props.value = [{ label: 'One', value: '1', index: '1', type: 'item' }]
    expect(instance.isPlaceholder()).toBe(false)
    expect(instance.classes).toEqual({
      'd1-selectValue--placeholder': false,
      'd1-selectValue--multiple': true
    })

    scope.stop()
  })

  it('returns undefined iconTrailing when iconCancel is missing or empty', () => {
    const props = reactive<SelectValueProps>({
      multiple: true
    })

    const scope = effectScope()
    let instance!: SelectValue

    scope.run(() => {
      instance = new SelectValue(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.selectValue')
      )
    })

    expect(instance.iconTrailing).toBeUndefined()
    expect(instance.hasInstance('enabled')).toBe(false)
    expect(instance.hasInstance('text')).toBe(false)
    expect(instance.hasInstance('window')).toBe(false)

    props.iconCancel = ''
    expect(instance.iconTrailing).toBeUndefined()

    props.iconCancel = null
    expect(instance.iconTrailing).toBeUndefined()

    props.iconCancel = {}
    expect(instance.iconTrailing).toBeUndefined()

    scope.stop()
  })

  it('merges object iconCancel, iconAttrs, and localized textCancel cleanly', () => {
    const props = reactive<SelectValueProps>({
      iconCancel: { icon: 'close_small', size: 'sm', class: 'cancel-custom' },
      iconAttrs: { class: 'icon-extra', active: true },
      textCancel: 'Remove selection'
    })

    const scope = effectScope()
    let instance!: SelectValue

    scope.run(() => {
      instance = new SelectValue(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.selectValue')
      )
    })

    expect(instance.iconTrailing).toEqual({
      icon: 'close_small',
      size: 'sm',
      dynamic: true,
      active: true,
      ariaLabel: 'Remove selection',
      class: [
        'd1-selectValue__trailing d1-window--controlStatic icon-extra',
        'cancel-custom'
      ]
    })

    props.iconCancel = { icon: 'delete', ariaLabel: 'Delete tag' }
    expect(instance.iconTrailing?.ariaLabel).toBe('Delete tag')

    scope.stop()
  })

  it('handles falsy placeholder and value boundaries accurately', () => {
    const props = reactive<SelectValueProps>({
      placeholder: '',
      value: []
    })

    const scope = effectScope()
    let instance!: SelectValue

    scope.run(() => {
      instance = new SelectValue(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.selectValue')
      )
    })

    expect(instance.isPlaceholder()).toBe(false)

    props.placeholder = 'Select item'
    expect(instance.isPlaceholder()).toBe(true)

    props.value = undefined
    expect(instance.isPlaceholder()).toBe(true)

    props.value = [{ label: '0', value: 0, index: '0', type: 'item' }]
    expect(instance.isPlaceholder()).toBe(false)

    scope.stop()
  })

  it('supports dependency injection overrides via constructors parameter', () => {
    const customCancel = vi.fn(() => 'Custom remove')
    class CustomText {
      get cancel(): string {
        return customCancel()
      }
    }

    const props = reactive<SelectValueProps>({
      iconCancel: 'close'
    })
    const scope = effectScope()
    let instance!: SelectValue

    scope.run(() => {
      instance = new SelectValue(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.selectValue'),
        undefined,
        undefined,
        undefined,
        { text: CustomText as never }
      )
    })

    expect(instance.iconTrailing?.ariaLabel).toBe('Custom remove')
    expect(customCancel).toHaveBeenCalledTimes(1)

    scope.stop()
  })

  it('stops click propagation, prevents default, and delegates to EventClickInclude', () => {
    const emitSpy = vi.fn()
    const props = reactive<SelectValueProps>({})
    const scope = effectScope()
    let instance!: SelectValue

    scope.run(() => {
      instance = new SelectValue(
        props,
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.selectValue'),
        undefined,
        undefined,
        emitSpy as never
      )
    })

    const clickEvent = new MouseEvent('click', { cancelable: true })
    const stopSpy = vi.spyOn(clickEvent, 'stopPropagation')

    instance.onClick(clickEvent, { type: 'cancel', value: '1', detail: undefined })

    expect(clickEvent.defaultPrevented).toBe(true)
    expect(stopSpy).toHaveBeenCalledTimes(1)
    expect(emitSpy).toHaveBeenCalledWith('click', clickEvent, { type: 'cancel', value: '1', detail: undefined })
    expect(emitSpy).toHaveBeenCalledWith('clickLite', { type: 'cancel', value: '1', detail: undefined })

    props.disabled = true
    emitSpy.mockClear()
    const disabledEvent = new MouseEvent('click', { cancelable: true })
    instance.onClick(disabledEvent, { type: 'cancel', value: '1', detail: undefined })
    expect(disabledEvent.defaultPrevented).toBe(true)
    expect(emitSpy).not.toHaveBeenCalled()

    props.disabled = false
    props.readonly = true
    const readonlyEvent = new MouseEvent('click', { cancelable: true })
    instance.onClick(readonlyEvent, { type: 'cancel', value: '1', detail: undefined })
    expect(readonlyEvent.defaultPrevented).toBe(true)
    expect(emitSpy).not.toHaveBeenCalled()

    scope.stop()
  })
})

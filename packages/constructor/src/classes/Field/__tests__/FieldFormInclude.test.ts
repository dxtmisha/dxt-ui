// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createApp, createSSRApp, defineComponent, effectScope, h, provide, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { DesignLifecycleAbstract, type FunctionOr } from '@dxtmisha/functional'

import { FieldFormInclude } from '../FieldFormInclude'
import type { FieldValidationInclude } from '../FieldValidationInclude'
import type { FieldValueInclude } from '../FieldValueInclude'

import {
  FORM_NAME_ELEMENT,
  type FormElementItem,
  type FormElementRegistration
} from '../../../constructors/Form/basicTypes'
import type { FieldAllProps, FieldValidationItem } from '../../../types/fieldTypes'

describe('FieldFormInclude', () => {
  let registerSpy: ReturnType<typeof vi.fn<(element: FormElementItem) => void>>
  let unregisterSpy: ReturnType<typeof vi.fn<(id: string) => void>>
  let updateDataSpy: ReturnType<typeof vi.fn<(id: string, data?: FieldValidationItem, event?: InputEvent) => void>>
  let getValueSpy: ReturnType<typeof vi.fn<(name: string) => unknown>>
  let mockContext: FormElementRegistration

  let valueGetterSpy: ReturnType<typeof vi.fn<() => FieldValueInclude>>
  let validationGetterSpy: ReturnType<typeof vi.fn<() => FieldValidationInclude>>
  let mockValue: FieldValueInclude
  let mockValidation: FieldValidationInclude

  const cleanups: Array<() => void> = []

  const mountWithContext = (options: {
    props?: Readonly<FieldAllProps>
    context?: FormElementRegistration
    extra?: FunctionOr<Record<string, unknown>>
    elementFocus?: () => void
    useNestedScope?: boolean
  }) => {
    let instance!: FieldFormInclude
    let nestedScope: ReturnType<typeof effectScope> | undefined

    const Child = defineComponent({
      setup() {
        const create = () => new FieldFormInclude(
          options.props ?? {},
          valueGetterSpy,
          validationGetterSpy,
          options.extra,
          options.elementFocus
        )

        if (options.useNestedScope) {
          nestedScope = effectScope()
          nestedScope.run(() => {
            instance = create()
          })
        } else {
          instance = create()
        }

        return () => h('div')
      }
    })

    const Parent = defineComponent({
      setup() {
        if (options.context) {
          provide<FormElementRegistration>(FORM_NAME_ELEMENT, options.context)
        }

        return () => h(Child)
      }
    })

    const container = document.createElement('div')
    const app = createApp(Parent)
    app.mount(container)

    const unmount = () => {
      app.unmount()
    }
    cleanups.push(unmount)

    return {
      instance,
      nestedScope,
      unmount
    }
  }

  beforeEach(() => {
    registerSpy = vi.fn<(element: FormElementItem) => void>()
    unregisterSpy = vi.fn<(id: string) => void>()
    updateDataSpy = vi.fn<(id: string, data?: FieldValidationItem, event?: InputEvent) => void>()
    getValueSpy = vi.fn<(name: string) => unknown>()
    mockContext = {
      register: registerSpy,
      unregister: unregisterSpy,
      updateData: updateDataSpy,
      getValue: getValueSpy
    }

    const valueRef = ref<string>('abc')
    mockValue = {
      expose: () => ({
        value: valueRef,
        getValue: () => valueRef.value,
        setValue: vi.fn(),
        clear: vi.fn()
      })
    } as unknown as FieldValueInclude

    mockValidation = {
      item: ref<FieldValidationItem>({
        group: 'check',
        status: true,
        value: 'abc'
      }),
      expose: () => ({
        isChanged: () => false,
        checkValidity: () => true,
        getValidationMessage: () => ''
      })
    } as unknown as FieldValidationInclude

    valueGetterSpy = vi.fn(() => mockValue)
    validationGetterSpy = vi.fn(() => mockValidation)
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should preserve public method signatures and generic getValue return types', () => {
      const { instance } = mountWithContext({
        props: { name: 'email' },
        context: mockContext
      })

      expectTypeOf(FieldFormInclude.is).parameter(0).toEqualTypeOf<Readonly<FieldAllProps> | undefined>()
      expectTypeOf(instance.getElement()).toEqualTypeOf<FormElementItem | undefined>()
      expectTypeOf(instance.getValue('email')).toEqualTypeOf<unknown>()
      expectTypeOf(instance.getValue<string>('email')).toEqualTypeOf<string | undefined>()
      expectTypeOf(instance.updateData).parameter(1).toEqualTypeOf<InputEvent | Event | undefined>()
    })

    it('should evaluate static is() strictly based on non-empty props.name', () => {
      expect(FieldFormInclude.is({ name: 'username' })).toBe(true)
      expect(FieldFormInclude.is({ name: '' })).toBe(false)
      expect(FieldFormInclude.is({})).toBe(false)
      expect(FieldFormInclude.is(undefined)).toBe(false)
    })

    it('should build element record with extra function/object and register on construction', () => {
      const { instance } = mountWithContext({
        props: { name: 'email' },
        context: mockContext,
        extra: () => ({ customExtra: true })
      })

      expect(instance).toBeInstanceOf(DesignLifecycleAbstract)
      expect(registerSpy).toHaveBeenCalledTimes(1)

      const registered = registerSpy.mock.calls[0]?.[0]
      expect(registered).toBeDefined()
      expect(registered?.id).toBe(instance.id)
      expect(registered?.name).toBe('email')
      expect(registered?.data).toEqual({ group: 'check', status: true, value: 'abc' })
      expect(registered?.getValue()).toBe('abc')
      expect(registered?.checkValidity()).toBe(true)
      expect((registered as Record<string, unknown>)?.customExtra).toBe(true)

      const { instance: staticExtraInstance } = mountWithContext({
        props: { name: 'phone' },
        context: mockContext,
        extra: { staticFlag: 42 }
      })
      const element = staticExtraInstance.getElement() as Record<string, unknown> | undefined
      expect(element?.staticFlag).toBe(42)
      expect(staticExtraInstance.id).not.toBe(instance.id)
    })

    it('should retrieve registered sibling values via context.getValue()', () => {
      getValueSpy.mockReturnValue('testValue')
      const { instance } = mountWithContext({
        props: { name: 'confirmPassword' },
        context: mockContext
      })

      const result = instance.getValue<string>('password')

      expect(getValueSpy).toHaveBeenCalledTimes(1)
      expect(getValueSpy).toHaveBeenCalledWith('password')
      expect(result).toBe('testValue')
    })

    it('should preserve falsy values returned by context.getValue() and support Unicode names', () => {
      const { instance } = mountWithContext({
        props: { name: 'tên_người_dùng' },
        context: mockContext
      })

      expect(instance.getElement()?.name).toBe('tên_người_dùng')

      for (const falsyValue of [0, false, '', null]) {
        getValueSpy.mockReturnValueOnce(falsyValue)
        expect(instance.getValue('target')).toBe(falsyValue)
      }
    })

    it('should support app.runWithContext() injection without an active component instance', () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const app = createApp(defineComponent({ render: () => h('div') }))
      app.provide<FormElementRegistration>(FORM_NAME_ELEMENT, mockContext)

      const instance = app.runWithContext(() => new FieldFormInclude(
        { name: 'appProvidedField' },
        valueGetterSpy,
        validationGetterSpy
      ))

      expect(warnSpy).not.toHaveBeenCalled()
      expect(registerSpy).toHaveBeenCalledTimes(1)
      expect(registerSpy.mock.calls[0]?.[0]?.name).toBe('appProvidedField')

      instance.unregister()
      expect(unregisterSpy).toHaveBeenCalledWith(instance.id)
    })

    it('should forward updateData calls with instance id, data, and InputEvent or Event', () => {
      const { instance } = mountWithContext({
        props: { name: 'username' },
        context: mockContext
      })
      const validationData: FieldValidationItem = { value: 'updated', status: false }
      const domEvent = new Event('input')

      instance.updateData(validationData, domEvent)

      expect(updateDataSpy).toHaveBeenCalledTimes(1)
      expect(updateDataSpy).toHaveBeenCalledWith(instance.id, validationData, domEvent)
    })
  })

  describe('Boundary values, missing context, and omitted name', () => {
    it('should return undefined from getElement and skip registration when props.name is missing', () => {
      const { instance } = mountWithContext({
        props: {},
        context: mockContext
      })

      expect(instance.getElement()).toBeUndefined()
      expect(registerSpy).not.toHaveBeenCalled()

      instance.unregister()
      instance.onUnmounted()
      expect(unregisterSpy).not.toHaveBeenCalled()
    })

    it('should not eagerly evaluate value/validation or throw when no Form context is provided', () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const { instance } = mountWithContext({
        props: { name: 'standalone' },
        context: undefined
      })

      expect(warnSpy).not.toHaveBeenCalled()
      expect(valueGetterSpy).not.toHaveBeenCalled()
      expect(validationGetterSpy).not.toHaveBeenCalled()
      expect(instance.getValue('other')).toBeUndefined()
      expect(() => instance.updateData({ value: 'x', status: true })).not.toThrow()
      expect(() => instance.unregister()).not.toThrow()
    })

    it('should instantiate cleanly outside any Vue injection context without warnings', () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const standalone = new FieldFormInclude(
        { name: 'outsideSetup' },
        valueGetterSpy,
        validationGetterSpy
      )

      expect(warnSpy).not.toHaveBeenCalled()
      expect(valueGetterSpy).not.toHaveBeenCalled()
      expect(validationGetterSpy).not.toHaveBeenCalled()
      expect(standalone.getValue('sibling')).toBeUndefined()
      expect(() => standalone.updateData({ value: 'x', status: true })).not.toThrow()
      expect(() => standalone.unregister()).not.toThrow()
      expect(standalone.getElement()?.name).toBe('outsideSetup')
    })

    it('should tolerate form context without optional unregister callback', () => {
      const contextWithoutUnregister: FormElementRegistration = {
        register: registerSpy,
        updateData: updateDataSpy,
        getValue: getValueSpy
      }

      const { instance } = mountWithContext({
        props: { name: 'field' },
        context: contextWithoutUnregister
      })

      expect(registerSpy).toHaveBeenCalledTimes(1)
      expect(() => instance.unregister()).not.toThrow()
      expect(() => instance.onUnmounted()).not.toThrow()
    })
  })

  describe('Lifecycle cleanup, idempotency, and SSR isomorphism', () => {
    it('should unregister on scope disposal and remain idempotent across onUnmounted and manual calls', () => {
      const { instance, nestedScope } = mountWithContext({
        props: { name: 'username' },
        context: mockContext,
        useNestedScope: true
      })

      expect(registerSpy).toHaveBeenCalledTimes(1)
      expect(unregisterSpy).not.toHaveBeenCalled()

      nestedScope?.stop()

      expect(unregisterSpy).toHaveBeenCalledTimes(1)
      expect(unregisterSpy).toHaveBeenCalledWith(instance.id)

      instance.onUnmounted()
      instance.unregister()

      expect(unregisterSpy).toHaveBeenCalledTimes(1)
    })

    it('should unregister on component unmount', () => {
      const { instance, unmount } = mountWithContext({
        props: { name: 'email' },
        context: mockContext
      })

      unmount()

      expect(unregisterSpy).toHaveBeenCalledTimes(1)
      expect(unregisterSpy).toHaveBeenCalledWith(instance.id)
    })

    it('should isolate distinct instances within the same Form context', () => {
      const first = mountWithContext({
        props: { name: 'firstField' },
        context: mockContext
      })
      const second = mountWithContext({
        props: { name: 'secondField' },
        context: mockContext
      })

      expect(first.instance.id).not.toBe(second.instance.id)
      expect(registerSpy).toHaveBeenCalledTimes(2)

      first.instance.unregister()
      expect(unregisterSpy).toHaveBeenCalledTimes(1)
      expect(unregisterSpy).toHaveBeenCalledWith(first.instance.id)

      second.instance.unregister()
      expect(unregisterSpy).toHaveBeenCalledTimes(2)
      expect(unregisterSpy).toHaveBeenLastCalledWith(second.instance.id)
    })

    it('should register and dispose cleanly during SSR rendering', async () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const Child = defineComponent({
        setup() {
          const form = new FieldFormInclude(
            { name: 'ssrField' },
            valueGetterSpy,
            validationGetterSpy
          )

          return () => h('div', form.getElement()?.name ?? '')
        }
      })

      const Parent = defineComponent({
        setup() {
          provide<FormElementRegistration>(FORM_NAME_ELEMENT, mockContext)
          return () => h(Child)
        }
      })

      const html = await renderToString(createSSRApp(Parent))
      expect(html).toBe('<div>ssrField</div>')
      expect(registerSpy).toHaveBeenCalledTimes(1)
      expect(warnSpy).not.toHaveBeenCalled()
    })

    it('should forward elementFocus callback through getElement().focus() and safely no-op when omitted', () => {
      const focusSpy = vi.fn()
      const { instance: withFocus } = mountWithContext({
        props: { name: 'email' },
        context: mockContext,
        elementFocus: focusSpy
      })

      withFocus.getElement()?.toFocus()
      expect(focusSpy).toHaveBeenCalledTimes(1)

      const { instance: withoutFocus } = mountWithContext({
        props: { name: 'note' },
        context: mockContext
      })

      expect(() => withoutFocus.getElement()?.toFocus()).not.toThrow()
    })
  })
})

describe('FieldFormInclude.getConstrItem', () => {
  it('should create the dependency only for a named field and resolve getters lazily', () => {
    const props = reactive<{ name?: string }>({})
    const get = vi.fn()
    const elementFocus = vi.fn()
    const description = FieldFormInclude.getConstrItem(props, get, elementFocus)

    expect(description.item).toBe(FieldFormInclude)
    expect(description.canCreate()).toBe(false)

    props.name = 'email'
    expect(description.canCreate()).toBe(true)

    const [first, value, validation, extra, focus] = description.parameters()

    expect(first).toBe(props)
    expect(extra).toBeUndefined()
    expect(focus).toBe(elementFocus)
    expect(get).not.toHaveBeenCalled()

    value()
    validation()
    expect(get.mock.calls).toEqual([['value'], ['validation']])
  })
})

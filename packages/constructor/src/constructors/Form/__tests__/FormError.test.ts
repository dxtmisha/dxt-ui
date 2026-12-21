// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { nextTick, reactive, ref } from 'vue'

import { FormElements } from '../FormElements'
import { FormElementsNative } from '../FormElementsNative'
import { FormElementsValue } from '../FormElementsValue'
import { FormError } from '../FormError'
import type { FormPropsBasic } from '../props'

describe('FormError', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Custom elements mode (native = false)', () => {
    it('should evaluate errors, checkValidity, validation message fallbacks, and reset without instantiating native', () => {
      const props: FormPropsBasic = { native: false }
      const elements = new FormElements()
      const nativeGetter = vi.fn(() => new FormElementsNative(ref(undefined)))
      const formError = new FormError(props, () => elements, nativeGetter)

      expect(formError.get()).toBe(false)
      expect(formError.isError()).toBe(false)
      expect(formError.checkValidity()).toBe(true)
      expect(formError.getErrors()).toEqual({})

      expectTypeOf(formError.get()).toEqualTypeOf<boolean>()
      expectTypeOf(formError.isError()).toEqualTypeOf<boolean>()
      expectTypeOf(formError.checkValidity()).toEqualTypeOf<boolean>()
      expectTypeOf(formError.getErrors()).toEqualTypeOf<Record<string, string>>()

      elements.register({
        name: 'email',
        value: ref('invalid'),
        getValue: () => 'invalid',
        setValue: vi.fn(),
        clear: vi.fn(),
        isChanged: () => false,
        checkValidity: () => false,
        getValidationMessage: () => 'Invalid email address',
        toFocus: vi.fn()
      })
      elements.register({
        name: 'phone',
        value: ref(''),
        getValue: () => '',
        setValue: vi.fn(),
        clear: vi.fn(),
        isChanged: () => false,
        checkValidity: () => true,
        getValidationMessage: () => '',
        toFocus: vi.fn(),
        data: { value: '', status: false, validityMessage: 'Phone required' }
      })
      elements.register({
        name: 'emptyMsg',
        value: ref(''),
        getValue: () => '',
        setValue: vi.fn(),
        clear: vi.fn(),
        isChanged: () => false,
        checkValidity: () => false,
        getValidationMessage: () => '',
        toFocus: vi.fn()
      })

      expect(formError.update()).toBe(formError)

      expect(formError.get()).toBe(true)
      expect(formError.isError()).toBe(true)
      expect(formError.checkValidity()).toBe(false)
      expect(formError.getErrors()).toEqual({
        email: 'Invalid email address',
        phone: 'Phone required',
        emptyMsg: ''
      })

      expect(formError.reset()).toBe(formError)
      expect(formError.get()).toBe(false)
      expect(formError.getErrors()).toEqual({})
      expect(nativeGetter).not.toHaveBeenCalled()
    })

    it('should reactively update when custom element data changes via FormElementsValue and guard __proto__ field names', async () => {
      const props = reactive<FormPropsBasic>({ native: false })
      const elementsA = new FormElements()
      const elementsValueA = new FormElementsValue(() => elementsA)
      const elementsB = new FormElements()
      const formErrorA = new FormError(props, () => elementsA, () => new FormElementsNative(ref(undefined)))
      const formErrorB = new FormError(props, () => elementsB, () => new FormElementsNative(ref(undefined)))

      elementsA.register({
        id: 'proto-field',
        name: '__proto__',
        value: ref(undefined),
        getValue: () => undefined,
        setValue: vi.fn(),
        clear: vi.fn(),
        isChanged: () => false,
        checkValidity: () => true,
        getValidationMessage: () => '',
        toFocus: vi.fn()
      })

      formErrorA.onMounted()
      expect(formErrorA.get()).toBe(false)

      elementsValueA.updateData('proto-field', {
        value: undefined,
        status: false,
        validationMessage: 'Ошибка Nguyễn 🚀'
      })
      await nextTick()

      const errors = formErrorA.getErrors()
      expect(formErrorA.get()).toBe(true)
      expect(Object.getOwnPropertyDescriptor(errors, '__proto__')?.value).toBe('Ошибка Nguyễn 🚀')
      expect(Object.getPrototypeOf(errors)).toBe(Object.prototype)
      expect(formErrorB.get()).toBe(false)
      expect(formErrorB.getErrors()).toEqual({})

      // Reset clears element.data and triggers FormError reactive update
      elementsValueA.reset()
      await nextTick()

      expect(formErrorA.get()).toBe(false)
      expect(formErrorA.getErrors()).toEqual({})

      formErrorA.stopWatch()
    })
  })

  describe('Native elements mode (native = true) and lifecycle watchers', () => {
    it('should track native element errors, handle __proto__ and validityMessage fallback, and stop on unmount', async () => {
      const props = reactive<FormPropsBasic>({ native: true })
      const form = document.createElement('form')
      const input = document.createElement('input')
      input.name = 'username'
      input.required = true
      input.value = ''
      form.appendChild(input)

      const protoInput = document.createElement('input')
      protoInput.name = '__proto__'
      protoInput.required = true
      protoInput.value = ''
      form.appendChild(protoInput)

      const elementsGetter = vi.fn(() => new FormElements())
      const native = new FormElementsNative(ref(form))
      native.update()

      const formError = new FormError(props, elementsGetter, () => native)
      const updateSpy = vi.spyOn(formError, 'update')

      // Repeated onMounted should not create duplicate watchers
      formError.onMounted()
      formError.onMounted()
      expect(updateSpy).toHaveBeenCalledTimes(2)

      const initialErrors = formError.getErrors()
      expect(formError.get()).toBe(true)
      expect(formError.isError()).toBe(true)
      expect(formError.checkValidity()).toBe(false)
      expect(initialErrors.username).toBeDefined()
      expect(Object.getOwnPropertyDescriptor(initialErrors, '__proto__')?.value).toBeDefined()
      expect(Object.getPrototypeOf(initialErrors)).toBe(Object.prototype)
      expect(elementsGetter).not.toHaveBeenCalled()

      input.value = 'john_doe'
      protoInput.value = 'valid'
      native.update()
      await nextTick()

      expect(updateSpy).toHaveBeenCalledTimes(3)
      expect(formError.get()).toBe(false)
      expect(formError.isError()).toBe(false)
      expect(formError.getErrors()).toEqual({})

      // Empty validationMessage falls back to validityMessage
      native.item.value = {
        fallbackField: {
          value: '',
          status: false,
          validationMessage: '',
          validityMessage: 'Fallback validity text'
        }
      }
      await nextTick()
      expect(formError.getErrors().fallbackField).toBe('Fallback validity text')

      formError.stopWatch()

      input.value = ''
      native.update()
      await nextTick()

      // Watcher stopped on unmount so cached ref stays unchanged until manual update()
      expect(formError.getErrors().fallbackField).toBe('Fallback validity text')
      expect(formError.isError()).toBe(true)
    })

    it('should switch watched source dynamically when props.native toggles', async () => {
      const props = reactive<FormPropsBasic>({ native: false })
      const elements = new FormElements()
      const form = document.createElement('form')
      const input = document.createElement('input')
      input.name = 'requiredField'
      input.required = true
      input.value = ''
      form.appendChild(input)

      const native = new FormElementsNative(ref(form))
      native.update()

      const formError = new FormError(props, () => elements, () => native)
      formError.onMounted()
      expect(formError.get()).toBe(false)

      props.native = true
      await nextTick()
      expect(formError.get()).toBe(true)

      formError.stopWatch()
    })

    it('should invoke checkValidity only once per element during update() in custom mode', () => {
      const props: FormPropsBasic = { native: false }
      const elements = new FormElements()
      const formError = new FormError(props, () => elements, () => new FormElementsNative(ref(undefined)))
      const checkValidity = vi.fn(() => true)

      for (let index = 0; index < 100; index++) {
        elements.register({
          id: `field-${index}`,
          name: `field-${index}`,
          value: ref(''),
          getValue: () => '',
          setValue: vi.fn(),
          clear: vi.fn(),
          isChanged: () => false,
          checkValidity,
          getValidationMessage: () => '',
          toFocus: vi.fn()
        })
      }

      formError.update()

      expect(checkValidity).toHaveBeenCalledTimes(100)
      expect(formError.get()).toBe(false)
      expect(formError.getErrors()).toEqual({})
    })
  })
})

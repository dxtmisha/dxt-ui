// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { nextTick, reactive, ref } from 'vue'

import type { FormElementsData, FormElementsValues } from '../basicTypes'

import { FormElements } from '../FormElements'
import { FormElementsNative } from '../FormElementsNative'
import { FormElementsValue } from '../FormElementsValue'
import { FormValue } from '../FormValue'
import type { FormPropsBasic } from '../props'

describe('FormValue', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Static predicate, caching, and lazy initialization', () => {
    it('should report active status via static is() when value or modelValue is provided', () => {
      expect(FormValue.is()).toBe(false)
      expect(FormValue.is({})).toBe(false)
      expect(FormValue.is({ value: undefined, modelValue: undefined })).toBe(false)
      expect(FormValue.is({ value: {} })).toBe(true)
      expect(FormValue.is({ modelValue: { name: 'Alice' } })).toBe(true)
    })

    it('should cache initial value without mutating caller input and without eagerly invoking lazy getters', () => {
      const initial = { username: 'alice' }
      const elementsGetter = vi.fn(() => new FormElementsValue(() => new FormElements()))
      const nativeGetter = vi.fn(() => new FormElementsNative(ref(undefined)))

      const formValue = new FormValue(
        { value: initial, modelValue: { username: 'bob' } },
        elementsGetter,
        nativeGetter
      )

      expect(elementsGetter).not.toHaveBeenCalled()
      expect(nativeGetter).not.toHaveBeenCalled()
      expect(formValue.getCache()).toEqual({ username: 'alice' })
      expect(formValue.getCache()).not.toBe(initial)
      expect(initial).toEqual({ username: 'alice' })
    })

    it('should fall back to modelValue for initial cache when value is absent and default to empty object when both are absent', () => {
      const withModelValue = new FormValue(
        { modelValue: { email: 'a@b.com' } },
        () => new FormElementsValue(() => new FormElements()),
        () => new FormElementsNative(ref(undefined))
      )
      const withoutValues = new FormValue(
        {},
        () => new FormElementsValue(() => new FormElements()),
        () => new FormElementsNative(ref(undefined))
      )

      expect(withModelValue.getCache()).toEqual({ email: 'a@b.com' })
      expect(withoutValues.getCache()).toEqual({})
    })

    it('should maintain isolated cache state across separate instances', () => {
      const first = new FormValue(
        { value: { name: 'First' } },
        () => new FormElementsValue(() => new FormElements()),
        () => new FormElementsNative(ref(undefined))
      )
      const second = new FormValue(
        { value: { name: 'Second' } },
        () => new FormElementsValue(() => new FormElements()),
        () => new FormElementsNative(ref(undefined))
      )

      expect(first.getCache()).toEqual({ name: 'First' })
      expect(second.getCache()).toEqual({ name: 'Second' })
      expect(first.getCache()).not.toBe(second.getCache())
    })
  })

  describe('Lifecycle watchers and mount synchronization', () => {
    it.each(['value', 'modelValue'] as const)(
      'should watch %s after onMounted, clear on empty object, ignore undefined, and stop watching on stopAll()',
      async (property) => {
        const props = reactive<FormPropsBasic>({})
        const elementsValue = new FormElementsValue(() => new FormElements())
        const native = new FormElementsNative(ref(undefined))
        const setValuesAllSpy = vi.spyOn(elementsValue, 'setValuesAll')
        const setValuesSpy = vi.spyOn(elementsValue, 'setValues')

        const formValue = new FormValue(props, () => elementsValue, () => native)

        // Before mount, watcher is not active
        props[property] = { title: 'before-mount' }
        await nextTick()
        expect(setValuesAllSpy).not.toHaveBeenCalled()

        props[property] = undefined
        formValue.onMounted()
        expect(setValuesSpy).not.toHaveBeenCalled()

        props[property] = { title: 'first' }
        await nextTick()
        expect(setValuesAllSpy).toHaveBeenCalledExactlyOnceWith({ title: 'first' })

        props[property] = undefined
        await nextTick()
        expect(setValuesAllSpy).toHaveBeenCalledTimes(1)

        props[property] = {}
        await nextTick()
        expect(setValuesAllSpy).toHaveBeenCalledTimes(2)
        expect(setValuesAllSpy).toHaveBeenLastCalledWith({})

        props[property] = { title: 'second' }
        await nextTick()
        expect(setValuesAllSpy).toHaveBeenLastCalledWith({ title: 'second' })

        formValue.stopAll()
        props[property] = { title: 'after-unmount' }
        await nextTick()
        expect(setValuesAllSpy).toHaveBeenCalledTimes(3)
      }
    )

    it('should apply non-empty initial cache on onMounted and skip setValues when initial cache is empty', () => {
      const elements = new FormElementsValue(() => new FormElements())
      const setValuesSpy = vi.spyOn(elements, 'setValues')
      const native = new FormElementsNative(ref(undefined))

      const emptyFormValue = new FormValue(
        { value: {} },
        () => elements,
        () => native
      )
      emptyFormValue.onMounted()
      expect(setValuesSpy).not.toHaveBeenCalled()
      emptyFormValue.stopAll()

      const filledFormValue = new FormValue(
        { value: { username: 'john' } },
        () => elements,
        () => native
      )
      filledFormValue.onMounted()
      expect(setValuesSpy).toHaveBeenCalledExactlyOnceWith({ username: 'john' })
      filledFormValue.stopAll()
    })

    it('should prevent duplicate watchers when onMounted is invoked multiple times', async () => {
      const props = reactive<FormPropsBasic>({})
      const elementsValue = new FormElementsValue(() => new FormElements())
      const native = new FormElementsNative(ref(undefined))
      const setValuesAllSpy = vi.spyOn(elementsValue, 'setValuesAll')

      const formValue = new FormValue(props, () => elementsValue, () => native)
      formValue.onMounted()
      formValue.onMounted()

      props.value = { title: 'once' }
      await nextTick()

      expect(setValuesAllSpy).toHaveBeenCalledTimes(1)
      formValue.stopAll()
    })
  })

  describe('Custom and native mode delegation', () => {
    it('should default to custom FormElementsValue when native is omitted or false and return this from update()', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)
      const nativeGetter = vi.fn(() => new FormElementsNative(ref(undefined)))
      const setUsernameMock = vi.fn()
      const resetSpy = vi.spyOn(elementsValue, 'reset')
      const setValuesAllSpy = vi.spyOn(elementsValue, 'setValuesAll')

      elements.register({
        name: 'username',
        value: ref('admin'),
        getValue: () => 'admin',
        setValue: setUsernameMock,
        clear: vi.fn(),
        isChanged: () => false,
        checkValidity: () => true,
        getValidationMessage: () => '',
        toFocus: vi.fn(),
        data: { value: 'admin', status: true }
      })

      const formValue = new FormValue(
        { value: { username: 'initial' } },
        () => elementsValue,
        nativeGetter
      )

      expect(formValue.get()).toEqual({ username: 'admin' })
      expect(formValue.getValue('username')).toBe('admin')
      expect(formValue.getValue('missing')).toBeUndefined()
      expect(formValue.getData()).toEqual({
        username: { value: 'admin', status: true }
      })

      formValue.set('username', 'root')
      expect(setUsernameMock).toHaveBeenCalledWith('root')

      formValue.setValues({ username: 'guest' })
      expect(setUsernameMock).toHaveBeenCalledWith('guest')

      formValue.setValuesAll({ username: 'all' })
      expect(setValuesAllSpy).toHaveBeenCalledWith({ username: 'all' })

      expect(formValue.update()).toBe(formValue)
      formValue.reset()
      expect(resetSpy).toHaveBeenCalledWith({ username: 'initial' })
      expect(nativeGetter).not.toHaveBeenCalled()

      expectTypeOf(formValue.get()).toEqualTypeOf<FormElementsValues>()
      expectTypeOf(formValue.getCache()).toEqualTypeOf<FormElementsValues>()
      expectTypeOf(formValue.getData()).toEqualTypeOf<FormElementsData>()
      expectTypeOf(formValue.update()).toEqualTypeOf<FormValue>()
    })

    it('should delegate reading, writing, updating, and resetting to FormElementsNative when native is true', () => {
      const form = document.createElement('form')
      const input = document.createElement('input')
      input.name = 'email'
      input.value = 'test@example.com'
      form.appendChild(input)

      const elementsGetter = vi.fn(() => new FormElementsValue(() => new FormElements()))
      const native = new FormElementsNative(ref(form))
      native.update()

      const resetSpy = vi.spyOn(native, 'reset')
      const updateSpy = vi.spyOn(native, 'update')

      const formValue = new FormValue(
        { native: true, value: { email: 'orig@test.com' } },
        elementsGetter,
        () => native
      )

      expect(formValue.get()).toEqual({ email: 'test@example.com' })
      expect(formValue.getValue('email')).toBe('test@example.com')
      expect(formValue.getValue('missing')).toBeUndefined()
      expect(formValue.getData().email?.value).toBe('test@example.com')

      formValue.set('email', 'updated@example.com')
      expect(input.value).toBe('updated@example.com')

      formValue.setValues({ email: 'bulk@example.com' })
      expect(input.value).toBe('bulk@example.com')

      formValue.setValuesAll({ email: 'all@example.com' })
      expect(input.value).toBe('all@example.com')

      expect(formValue.update()).toBe(formValue)
      expect(updateSpy).toHaveBeenCalled()

      formValue.reset()
      expect(resetSpy).toHaveBeenCalledWith({ email: 'orig@test.com' })
      expect(elementsGetter).not.toHaveBeenCalled()
    })

    it('should dynamically switch delegation backend when props.native toggles', () => {
      const props = reactive<FormPropsBasic>({ native: false })
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)
      const form = document.createElement('form')
      const input = document.createElement('input')
      input.name = 'city'
      input.value = 'Hanoi'
      form.appendChild(input)
      const native = new FormElementsNative(ref(form))
      native.update()

      elements.register({
        name: 'city',
        value: ref('Da Nang'),
        getValue: () => 'Da Nang',
        setValue: vi.fn(),
        clear: vi.fn(),
        isChanged: () => false,
        checkValidity: () => true,
        getValidationMessage: () => '',
        toFocus: vi.fn()
      })

      const formValue = new FormValue(props, () => elementsValue, () => native)

      expect(formValue.getValue('city')).toBe('Da Nang')

      props.native = true
      expect(formValue.getValue('city')).toBe('Hanoi')

      props.native = false
      expect(formValue.getValue('city')).toBe('Da Nang')
    })
  })

  describe('Boundary falsy values and security integrity', () => {
    it('should preserve valid falsy values (0, false, empty string) across cache, mount, get, set, and reset', () => {
      const countValue = ref<unknown>(10)
      const acceptedValue = ref<unknown>(true)
      const noteValue = ref<unknown>('initial')

      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)
      elements.register({
        name: 'count',
        value: countValue,
        getValue: () => countValue.value,
        setValue: (nextValue: unknown) => {
          countValue.value = nextValue
        },
        clear: () => {
          countValue.value = undefined
        },
        isChanged: () => false,
        checkValidity: () => true,
        getValidationMessage: () => '',
        toFocus: vi.fn()
      })
      elements.register({
        name: 'accepted',
        value: acceptedValue,
        getValue: () => acceptedValue.value,
        setValue: (nextValue: unknown) => {
          acceptedValue.value = nextValue
        },
        clear: () => {
          acceptedValue.value = undefined
        },
        isChanged: () => false,
        checkValidity: () => true,
        getValidationMessage: () => '',
        toFocus: vi.fn()
      })
      elements.register({
        name: 'note',
        value: noteValue,
        getValue: () => noteValue.value,
        setValue: (nextValue: unknown) => {
          noteValue.value = nextValue
        },
        clear: () => {
          noteValue.value = undefined
        },
        isChanged: () => false,
        checkValidity: () => true,
        getValidationMessage: () => '',
        toFocus: vi.fn()
      })

      const formValue = new FormValue(
        { value: { count: 0, accepted: false, note: '' } },
        () => elementsValue,
        () => new FormElementsNative(ref(undefined))
      )

      formValue.onMounted()

      expect(formValue.getCache()).toEqual({ count: 0, accepted: false, note: '' })
      expect(formValue.get()).toEqual({ count: 0, accepted: false, note: '' })
      expect(formValue.getValue('count')).toBe(0)
      expect(formValue.getValue('accepted')).toBe(false)
      expect(formValue.getValue('note')).toBe('')

      formValue.set('count', 42)
      formValue.setValues({ accepted: true, note: 'changed' })
      expect(formValue.get()).toEqual({ count: 42, accepted: true, note: 'changed' })

      formValue.reset()
      expect(formValue.get()).toEqual({ count: 0, accepted: false, note: '' })

      formValue.stopAll()
    })

    it('should not pollute Object.prototype when __proto__ key is present in initial value', () => {
      const maliciousPayload = JSON.parse('{"__proto__":{"polluted":true},"safe":"ok"}') as Record<string, unknown>

      const formValue = new FormValue(
        { value: maliciousPayload },
        () => new FormElementsValue(() => new FormElements()),
        () => new FormElementsNative(ref(undefined))
      )

      expect(formValue.getCache().safe).toBe('ok')
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })
  })
})

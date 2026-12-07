// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'

import type { FormElementsData, FormElementsValues } from '../basicTypes'
import { FormElementsNative } from '../FormElementsNative'

describe('FormElementsNative', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Lifecycle and initial synchronization', () => {
    it('should remain side-effect-free on construction and sync on onMounted/onUnmounted', async () => {
      const form1 = document.createElement('form')
      const input1 = document.createElement('input')
      input1.name = 'username'
      input1.value = 'john'
      form1.appendChild(input1)

      const formRef = ref<HTMLFormElement | undefined>(form1)
      const native = new FormElementsNative(formRef)

      expect(native.getValues()).toEqual({})

      native.onMounted()
      expect(native.getValues()).toEqual({ username: 'john' })

      const form2 = document.createElement('form')
      const input2 = document.createElement('input')
      input2.name = 'username'
      input2.value = 'alice'
      form2.appendChild(input2)

      formRef.value = form2
      await nextTick()
      expect(native.getValues()).toEqual({ username: 'alice' })

      native.stopWatch()

      formRef.value = form1
      await nextTick()
      expect(native.getValues()).toEqual({ username: 'alice' })
    })

    it('should prevent duplicate watchers on repeated onMounted calls, isolate instances, and preserve return types', async () => {
      const formA = document.createElement('form')
      const inputA = document.createElement('input')
      inputA.name = 'title'
      inputA.value = 'A'
      formA.appendChild(inputA)

      const formRefA = ref<HTMLFormElement | undefined>(formA)
      const nativeA = new FormElementsNative(formRefA)
      const nativeB = new FormElementsNative(ref<HTMLFormElement | undefined>(undefined))
      const updateSpy = vi.spyOn(nativeA, 'update')

      nativeA.onMounted()
      nativeA.onMounted()
      expect(updateSpy).toHaveBeenCalledTimes(2)

      const formNext = document.createElement('form')
      formRefA.value = formNext
      await nextTick()
      expect(updateSpy).toHaveBeenCalledTimes(3)

      nativeA.stopWatch()

      expect(nativeB.getValues()).toEqual({})
      expect(nativeB.isError()).toBe(false)
      expect(nativeB.set('missing', 'x')).toBe(nativeB)
      expect(nativeB.setValues({ missing: 'x' })).toBe(nativeB)
      expect(nativeB.setValuesAll({})).toBe(nativeB)
      expect(nativeB.reset()).toBe(nativeB)

      expectTypeOf(nativeA.get()).toEqualTypeOf<FormElementsData>()
      expectTypeOf(nativeA.getValues()).toEqualTypeOf<FormElementsValues>()
      expectTypeOf(nativeA.isError()).toEqualTypeOf<boolean>()
    })
  })

  describe('Control types collection and value updates', () => {
    it('should collect text, checkbox, checked radio, textarea, select, and ignore buttons and fieldsets', () => {
      const form = document.createElement('form')

      const input = document.createElement('input')
      input.name = 'username'
      input.value = 'Nguyễn'
      form.appendChild(input)

      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.name = 'agree'
      checkbox.checked = true
      form.appendChild(checkbox)

      const radio1 = document.createElement('input')
      radio1.type = 'radio'
      radio1.name = 'plan'
      radio1.value = 'free'
      radio1.checked = false
      form.appendChild(radio1)

      const radio2 = document.createElement('input')
      radio2.type = 'radio'
      radio2.name = 'plan'
      radio2.value = 'pro'
      radio2.checked = true
      form.appendChild(radio2)

      const textarea = document.createElement('textarea')
      textarea.name = 'bio'
      textarea.value = 'Hello'
      form.appendChild(textarea)

      const select = document.createElement('select')
      select.name = 'role'
      const option = document.createElement('option')
      option.value = 'admin'
      option.selected = true
      select.appendChild(option)
      form.appendChild(select)

      const submitBtn = document.createElement('input')
      submitBtn.type = 'submit'
      submitBtn.name = 'submitBtn'
      submitBtn.value = 'Go'
      form.appendChild(submitBtn)

      const button = document.createElement('button')
      button.type = 'button'
      button.name = 'actionBtn'
      button.value = 'Click'
      form.appendChild(button)

      const fieldset = document.createElement('fieldset')
      fieldset.name = 'group'
      form.appendChild(fieldset)

      const output = document.createElement('output')
      output.name = 'total'
      output.value = '42'
      form.appendChild(output)

      const native = new FormElementsNative(ref(form))
      native.update()

      expect(native.getValues()).toEqual({
        username: 'Nguyễn',
        agree: true,
        plan: 'pro',
        bio: 'Hello',
        role: 'admin'
      })
      expect(native.getValue('username')).toBe('Nguyễn')
      expect(native.getValue('agree')).toBe(true)
      expect(native.getValue('submitBtn')).toBeUndefined()
      expect(native.getValue('actionBtn')).toBeUndefined()
      expect(native.getValue('group')).toBeUndefined()
      expect(native.getValue('total')).toBeUndefined()
      expect(native.getValue('nonexistent')).toBeUndefined()
    })

    it('should set individual values including numeric 0, checkboxes, radio groups, and safely handle file inputs', () => {
      const form = document.createElement('form')

      const numberInput = document.createElement('input')
      numberInput.type = 'number'
      numberInput.name = 'count'
      numberInput.value = '10'
      form.appendChild(numberInput)

      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.name = 'newsletter'
      checkbox.checked = false
      form.appendChild(checkbox)

      const radio1 = document.createElement('input')
      radio1.type = 'radio'
      radio1.name = 'tier'
      radio1.value = ''
      form.appendChild(radio1)

      const radio2 = document.createElement('input')
      radio2.type = 'radio'
      radio2.name = 'tier'
      radio2.value = 'gold'
      form.appendChild(radio2)

      const fileInput = document.createElement('input')
      fileInput.type = 'file'
      fileInput.name = 'avatar'
      form.appendChild(fileInput)

      const native = new FormElementsNative(ref(form))
      native.update()

      native.set('count', 0)
      expect(numberInput.value).toBe('0')
      expect(native.getValue('count')).toBe('0')

      native.set('newsletter', true)
      expect(checkbox.checked).toBe(true)

      native.set('tier', 'gold')
      expect(radio2.checked).toBe(true)
      expect(radio1.checked).toBe(false)

      native.set('tier', undefined)
      expect(radio1.checked).toBe(false)
      expect(radio2.checked).toBe(false)

      expect(() => native.set('avatar', 'fake-path.png')).not.toThrow()
      expect(() => native.set('avatar', '')).not.toThrow()
    })

    it('should update multiple values in a single update() pass via setValues()', () => {
      const form = document.createElement('form')

      const textInput = document.createElement('input')
      textInput.name = 'username'
      textInput.value = 'user1'
      form.appendChild(textInput)

      const textarea = document.createElement('textarea')
      textarea.name = 'bio'
      textarea.value = 'old bio'
      form.appendChild(textarea)

      const native = new FormElementsNative(ref(form))
      const updateSpy = vi.spyOn(native, 'update')

      native.setValues({
        username: 'user2',
        bio: 'new bio'
      })

      expect(updateSpy).toHaveBeenCalledTimes(1)
      expect(textInput.value).toBe('user2')
      expect(textarea.value).toBe('new bio')
      expect(native.getValues()).toEqual({
        username: 'user2',
        bio: 'new bio'
      })

      updateSpy.mockClear()
      native.setValues({ nonexistent: 'ignored' })
      expect(updateSpy).not.toHaveBeenCalled()
    })

    it('should update and clear non-radio controls grouped in a RadioNodeList (same name)', () => {
      const form = document.createElement('form')

      const hiddenFallback = document.createElement('input')
      hiddenFallback.type = 'hidden'
      hiddenFallback.name = 'subscribe'
      hiddenFallback.value = '0'
      form.appendChild(hiddenFallback)

      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.name = 'subscribe'
      checkbox.checked = false
      form.appendChild(checkbox)

      const text1 = document.createElement('input')
      text1.name = 'tag'
      text1.value = 'a'
      form.appendChild(text1)

      const text2 = document.createElement('input')
      text2.name = 'tag'
      text2.value = 'b'
      form.appendChild(text2)

      const native = new FormElementsNative(ref(form))
      native.update()

      native.set('subscribe', true)
      expect(checkbox.checked).toBe(true)

      native.set('subscribe', false)
      expect(checkbox.checked).toBe(false)

      native.set('tag', 'updated')
      expect(text1.value).toBe('updated')
      expect(text2.value).toBe('updated')

      native.set('tag', undefined)
      expect(text1.value).toBe('')
      expect(text2.value).toBe('')
    })

    it('should clear omitted fields in setValuesAll() and restore/clear via reset()', () => {
      const form = document.createElement('form')

      const textInput = document.createElement('input')
      textInput.name = 'username'
      textInput.value = 'user1'
      form.appendChild(textInput)

      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.name = 'agree'
      checkbox.checked = true
      form.appendChild(checkbox)

      const native = new FormElementsNative(ref(form))
      native.update()

      native.setValuesAll({ username: 'user2' })
      expect(textInput.value).toBe('user2')
      expect(checkbox.checked).toBe(false)

      native.reset()
      expect(textInput.value).toBe('')
      expect(checkbox.checked).toBe(false)

      native.reset({ username: 'restored', agree: true })
      expect(textInput.value).toBe('restored')
      expect(checkbox.checked).toBe(true)
    })

    it('should not inherit Object.prototype properties in setValuesAll() and guard __proto__ field names', () => {
      const form = document.createElement('form')

      const toStringInput = document.createElement('input')
      toStringInput.name = 'toString'
      toStringInput.value = 'custom'
      form.appendChild(toStringInput)

      const protoInput = document.createElement('input')
      protoInput.name = '__proto__'
      protoInput.value = 'safe'
      form.appendChild(protoInput)

      const native = new FormElementsNative(ref(form))
      native.update()

      const data = native.get()
      const values = native.getValues()

      expect(Object.getOwnPropertyDescriptor(data, '__proto__')?.value?.value).toBe('safe')
      expect(Object.getPrototypeOf(data)).toBe(Object.prototype)
      expect(Object.getOwnPropertyDescriptor(values, '__proto__')?.value).toBe('safe')
      expect(Object.getPrototypeOf(values)).toBe(Object.prototype)
      expect(native.getValue('constructor')).toBeUndefined()

      native.setValuesAll({})
      expect(toStringInput.value).toBe('')
      expect(protoInput.value).toBe('')
    })
  })

  describe('Validation error detection', () => {
    it('should check DOM validity when form element exists and fall back to cached items when unmounted', () => {
      const form = document.createElement('form')
      const requiredInput = document.createElement('input')
      requiredInput.name = 'email'
      requiredInput.required = true
      requiredInput.value = ''
      form.appendChild(requiredInput)

      const formRef = ref<HTMLFormElement | undefined>(form)
      const native = new FormElementsNative(formRef)
      native.update()

      expect(native.isError()).toBe(true)
      expect(native.get().email.status).toBe(false)

      formRef.value = undefined
      expect(native.isError()).toBe(true)

      formRef.value = form
      requiredInput.value = 'user@example.com'
      native.update()

      expect(native.isError()).toBe(false)
      expect(native.get().email.status).toBe(true)
    })

    it('should capture invalid state for unchecked required radio groups without polluting getValues()', () => {
      const form = document.createElement('form')

      const radio1 = document.createElement('input')
      radio1.type = 'radio'
      radio1.name = 'plan'
      radio1.value = 'free'
      radio1.required = true
      form.appendChild(radio1)

      const radio2 = document.createElement('input')
      radio2.type = 'radio'
      radio2.name = 'plan'
      radio2.value = 'pro'
      radio2.required = true
      form.appendChild(radio2)

      const formRef = ref<HTMLFormElement | undefined>(form)
      const native = new FormElementsNative(formRef)
      native.update()

      expect(native.isError()).toBe(true)
      expect(native.get().plan?.status).toBe(false)
      expect(native.get().plan?.value).toBeUndefined()
      expect(native.getValues()).toEqual({})

      // Error remains consistent even when form ref unmounts
      formRef.value = undefined
      expect(native.isError()).toBe(true)

      formRef.value = form
      native.set('plan', 'pro')

      expect(native.isError()).toBe(false)
      expect(native.get().plan?.status).toBe(true)
      expect(native.getValues()).toEqual({ plan: 'pro' })
    })
  })
})

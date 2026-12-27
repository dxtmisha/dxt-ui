// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createApp, createSSRApp, defineComponent, h, inject, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { ModelInclude } from '../../../classes/ModelInclude'
import {
  FORM_NAME_ELEMENT,
  type FormElementItem,
  type FormElementRegistration,
  type FormElementsValues
} from '../basicTypes'
import { FormElements } from '../FormElements'
import { FormElementsNative } from '../FormElementsNative'
import { FormElementsValue } from '../FormElementsValue'
import { FormEvent } from '../FormEvent'
import { FormProvide } from '../FormProvide'
import { FormValue } from '../FormValue'

const cleanups: Array<() => void> = []

describe('FormProvide', () => {
  afterEach(() => {
    cleanups.splice(0).reverse().forEach(unmount => unmount())
    vi.restoreAllMocks()
  })

  it('should provide registration callbacks lazily without invoking elements() or event() during construction', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const elements = new FormElements()
    const elementsValue = new FormElementsValue(() => elements)
    const native = new FormElementsNative(ref(undefined))
    const formValue = new FormValue({}, () => elementsValue, () => native)
    const model = new ModelInclude<FormElementsValues>('value')
    const formEvent = new FormEvent({}, () => model, () => formValue)

    const elementsGetter = vi.fn(() => elements)
    const elementsValueGetter = vi.fn(() => elementsValue)
    const eventGetter = vi.fn(() => formEvent)
    let injectedContext: FormElementRegistration | undefined

    const Child = defineComponent({
      setup() {
        injectedContext = inject<FormElementRegistration | undefined>(FORM_NAME_ELEMENT, undefined)
        return () => h('div')
      }
    })

    const Parent = defineComponent({
      setup() {
        new FormProvide(elementsGetter, elementsValueGetter, eventGetter)
        return () => h(Child)
      }
    })

    const app = createApp(Parent)
    app.mount(container)
    cleanups.push(() => app.unmount())

    expect(injectedContext).toBeDefined()
    expect(elementsGetter).not.toHaveBeenCalled()
    expect(elementsValueGetter).not.toHaveBeenCalled()
    expect(eventGetter).not.toHaveBeenCalled()

    const logSpy = vi.spyOn(console, 'log')
    const onInputSpy = vi.spyOn(formEvent, 'onInput')
    const updateDataSpy = vi.spyOn(elementsValue, 'updateData')

    const mockElement: FormElementItem = {
      id: 'username-1',
      name: 'username',
      value: ref('admin'),
      getValue: () => 'admin',
      setValue: vi.fn(),
      clear: vi.fn(),
      isChanged: () => false,
      checkValidity: () => true,
      getValidationMessage: () => '',
      toFocus: vi.fn(),
      data: { value: 'admin', status: true }
    }

    injectedContext?.register(mockElement)
    expect(elementsGetter).toHaveBeenCalledTimes(1)
    expect(elementsValueGetter).not.toHaveBeenCalled()
    expect(eventGetter).not.toHaveBeenCalled()
    expect(injectedContext?.getValue('username')).toBe('admin')
    expect(elementsValueGetter).toHaveBeenCalledTimes(1)

    const updatedData = {
      value: 'admin',
      status: false,
      validationMessage: 'Invalid username'
    }
    const inputEvent = new InputEvent('input')

    injectedContext?.updateData('username-1', updatedData, inputEvent)

    expect(logSpy).not.toHaveBeenCalled()
    expect(updateDataSpy).toHaveBeenCalledWith('username-1', updatedData)
    expect(onInputSpy).toHaveBeenCalledWith(inputEvent)
    expect(elementsValue.getData().username).toEqual(updatedData)

    const unregisterSpy = vi.spyOn(elements, 'unregister')
    injectedContext?.unregister?.('username-1')

    expect(unregisterSpy).toHaveBeenCalledWith('username-1')
    expect(elements.get().value).toHaveLength(0)
    expect(injectedContext?.getValue('username')).toBeUndefined()
  })

  it('should construct safely outside Vue setup() without warnings and preserve method types', () => {
    const warnSpy = vi.spyOn(console, 'warn')
    const elements = new FormElements()
    const elementsValue = new FormElementsValue(() => elements)
    const native = new FormElementsNative(ref(undefined))
    const formValue = new FormValue({}, () => elementsValue, () => native)
    const model = new ModelInclude<FormElementsValues>('value')
    const formEvent = new FormEvent({}, () => model, () => formValue)
    const onInputSpy = vi.spyOn(formEvent, 'onInput')

    const formProvide = new FormProvide(() => elements, () => elementsValue, () => formEvent)

    expect(warnSpy).not.toHaveBeenCalled()

    formProvide.register({
      id: 'field-1',
      name: 'count',
      value: ref(0),
      getValue: () => 0,
      setValue: vi.fn(),
      clear: vi.fn(),
      isChanged: () => false,
      checkValidity: () => true,
      getValidationMessage: () => '',
      toFocus: vi.fn()
    })

    expect(formProvide.getValue('count')).toBe(0)

    const genericEvent = new Event('change')
    formProvide.updateData('field-1', { value: 0, status: true }, genericEvent)
    expect(onInputSpy).toHaveBeenCalledWith(genericEvent)

    formProvide.unregister('field-1')
    expect(formProvide.getValue('count')).toBeUndefined()

    expectTypeOf(formProvide.getValue).toEqualTypeOf<(name: string) => unknown>()
    expectTypeOf(formProvide.register).toEqualTypeOf<(element: FormElementItem) => void>()
    expectTypeOf(formProvide.unregister).toEqualTypeOf<(id: string) => void>()
  })

  it('should provide context cleanly during SSR renderToString', async () => {
    const elements = new FormElements()
    const elementsValue = new FormElementsValue(() => elements)
    const native = new FormElementsNative(ref(undefined))
    const formValue = new FormValue({}, () => elementsValue, () => native)
    const model = new ModelInclude<FormElementsValues>('value')
    const formEvent = new FormEvent({}, () => model, () => formValue)
    let hasContext = false

    const Child = defineComponent({
      setup() {
        hasContext = Boolean(inject<FormElementRegistration | undefined>(FORM_NAME_ELEMENT, undefined))
        return () => h('span', hasContext ? 'ok' : 'missing')
      }
    })

    const Parent = defineComponent({
      setup() {
        new FormProvide(() => elements, () => elementsValue, () => formEvent)
        return () => h(Child)
      }
    })

    const html = await renderToString(createSSRApp(Parent))
    expect(hasContext).toBe(true)
    expect(html).toContain('ok')
  })
})

// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, ref, type Ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as functional from '@dxtmisha/functional'

import { FieldElementInclude } from '../FieldElementInclude'
import type { FieldElementInput } from '../../../types/fieldTypes'

describe('FieldElementInclude', () => {
  let inputElement: HTMLInputElement
  let formElement: HTMLFormElement

  beforeEach(() => {
    formElement = document.createElement('form')
    inputElement = document.createElement('input')
    inputElement.name = 'test-input'
    formElement.appendChild(inputElement)
    document.body.appendChild(formElement)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  describe('Standard functional requirements (Happy path)', () => {
    it('should return HTMLInputElement directly when ref holds it and preserve return types', () => {
      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.get()).toBe(inputElement)
      expect(fieldElement.getElement()).toBe(elementRef)
      expectTypeOf(fieldElement.get()).toEqualTypeOf<HTMLInputElement | undefined>()
      expectTypeOf(fieldElement.getElement()).toEqualTypeOf<Ref<FieldElementInput>>()
      expectTypeOf(fieldElement.findByName('test')).toEqualTypeOf<HTMLInputElement | undefined>()
    })

    it('should unwrap nested input from wrapper object (direct node and Vue ref)', () => {
      const directWrapper = ref<FieldElementInput>({ input: inputElement })
      expect(new FieldElementInclude({}, directWrapper).get()).toBe(inputElement)

      const refWrapper = ref<FieldElementInput>({ input: ref<HTMLInputElement | undefined>(inputElement) })
      expect(new FieldElementInclude({}, refWrapper).get()).toBe(inputElement)

      const emptyRefWrapper = ref<FieldElementInput>({ input: ref<HTMLInputElement | undefined>(undefined) })
      expect(new FieldElementInclude({}, emptyRefWrapper).get()).toBeUndefined()

      const nullRefWrapper = ref<FieldElementInput>({ input: ref<HTMLInputElement | null>(null) })
      expect(new FieldElementInclude({}, nullRefWrapper).get()).toBeUndefined()
    })

    it('should return the element directly when an HTMLInputElement instance is passed to findByName', () => {
      const targetInput = document.createElement('input')
      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName(targetInput)).toBe(targetInput)
    })

    it('should prioritize parent form input over global input with the same name', () => {
      const globalSameName = document.createElement('input')
      globalSameName.name = 'shared-field'
      document.body.prepend(globalSameName)

      const formSameName = document.createElement('input')
      formSameName.name = 'shared-field'
      formElement.appendChild(formSameName)

      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName('shared-field')).toBe(formSameName)
    })

    it('should find element by name in parent form', () => {
      const secondInput = document.createElement('input')
      secondInput.name = 'second-input'
      formElement.appendChild(secondInput)

      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName('second-input')).toBe(secondInput)
    })

    it('should fall back to global CSS selector lookup when input is in a form without matching name', () => {
      const externalInput = document.createElement('input')
      externalInput.id = 'external-target'
      document.body.appendChild(externalInput)

      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName('#external-target')).toBe(externalInput)
      expect(fieldElement.findByName('#external-target', false)).toBeUndefined()
    })

    it('should find element globally when form does not contain it and isGlobal is true', () => {
      const globalInput = document.createElement('input')
      globalInput.id = 'global-id'
      document.body.appendChild(globalInput)

      const detachedInput = document.createElement('input')
      const elementRef = ref<FieldElementInput>(detachedInput)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName('#global-id')).toBe(globalInput)
      expect(fieldElement.findByName('#global-id', true)).toBe(globalInput)
    })

    it('should not search globally when isGlobal is false', () => {
      const globalInput = document.createElement('input')
      globalInput.id = 'global-id'
      document.body.appendChild(globalInput)

      const detachedInput = document.createElement('input')
      const elementRef = ref<FieldElementInput>(detachedInput)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName('#global-id', false)).toBeUndefined()
    })

    it('should call clear on input wrapper when it is a function and return current instance', () => {
      const clearSpy = vi.fn()
      const mockWrapper = { input: inputElement, clear: clearSpy }
      const elementRef = ref<FieldElementInput>(mockWrapper)
      const fieldElement = new FieldElementInclude({}, elementRef)

      const result = fieldElement.clear()

      expect(clearSpy).toHaveBeenCalledTimes(1)
      expect(result).toBe(fieldElement)
    })

    it('should keep separate FieldElementInclude instances isolated', () => {
      const otherInput = document.createElement('input')
      const first = new FieldElementInclude({}, ref<FieldElementInput>(inputElement))
      const second = new FieldElementInclude({}, ref<FieldElementInput>(otherInput))

      expect(first.get()).toBe(inputElement)
      expect(second.get()).toBe(otherInput)
    })
  })

  describe('Empty, nullish, non-function guards, and immutability', () => {
    it('should return undefined from get() when element ref is undefined, null, or non-object primitive', () => {
      const undefinedRef = ref<FieldElementInput>(undefined)
      expect(new FieldElementInclude({}, undefinedRef).get()).toBeUndefined()

      const nullRef = ref<FieldElementInput>(null as unknown as FieldElementInput)
      expect(new FieldElementInclude({}, nullRef).get()).toBeUndefined()

      const primitiveRef = ref<FieldElementInput>('not-an-element' as unknown as FieldElementInput)
      const primitiveField = new FieldElementInclude({}, primitiveRef)
      expect(primitiveField.get()).toBeUndefined()
      expect(() => primitiveField.clear()).not.toThrow()
      expect(primitiveField.clear()).toBe(primitiveField)
    })

    it('should return undefined from findByName when selector is empty, omitted, or non-string non-element', () => {
      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName('')).toBeUndefined()
      expect(fieldElement.findByName(undefined)).toBeUndefined()
      expect(fieldElement.findByName()).toBeUndefined()
      expect(fieldElement.findByName(123 as unknown as string)).toBeUndefined()
      expect(fieldElement.findByName({} as unknown as HTMLInputElement)).toBeUndefined()
    })

    it('should safely no-op on clear() when element is undefined, lacks clear, or has non-function clear property', () => {
      const emptyFieldElement = new FieldElementInclude({}, ref<FieldElementInput>(undefined))
      expect(emptyFieldElement.clear()).toBe(emptyFieldElement)

      const nativeFieldElement = new FieldElementInclude({}, ref<FieldElementInput>(inputElement))
      expect(nativeFieldElement.clear()).toBe(nativeFieldElement)

      const nonFunctionClear = new FieldElementInclude({}, ref<FieldElementInput>({ clear: true }))
      expect(() => nonFunctionClear.clear()).not.toThrow()
      expect(nonFunctionClear.clear()).toBe(nonFunctionClear)
    })

    it('should accept readonly frozen props without mutation', () => {
      const frozenProps = Object.freeze({ name: 'test-input' } as const)
      const fieldElement = new FieldElementInclude(frozenProps, ref<FieldElementInput>(inputElement))

      expect(fieldElement.get()).toBe(inputElement)
      expect(frozenProps).toEqual({ name: 'test-input' })
    })
  })

  describe('Metacharacters, CSS selector escaping, invalid selectors, and SSR safety', () => {
    it('should not throw DOMException when nameSelectors is an invalid CSS selector', () => {
      const detachedInput = document.createElement('input')
      const elementRef = ref<FieldElementInput>(detachedInput)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(() => fieldElement.findByName('123-invalid-selector')).not.toThrow()
      expect(fieldElement.findByName('123-invalid-selector')).toBeUndefined()
      expect(() => fieldElement.findByName('unclosed"quote')).not.toThrow()
      expect(fieldElement.findByName('unclosed"quote')).toBeUndefined()
    })

    it('should safely escape quotes, backslashes, and brackets in form name lookup and prevent CSS selector breakout', () => {
      const quotedInput = document.createElement('input')
      quotedInput.name = 'user"quoted'
      const backslashInput = document.createElement('input')
      backslashInput.name = 'group\\field'
      const bracketInput = document.createElement('input')
      bracketInput.name = 'items[0]'
      const victimInput = document.createElement('input')
      victimInput.id = 'victim'
      victimInput.name = 'other-field'

      formElement.append(quotedInput, backslashInput, bracketInput, victimInput)

      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName('user"quoted', false)).toBe(quotedInput)
      expect(fieldElement.findByName('group\\field', false)).toBe(backslashInput)
      expect(fieldElement.findByName('items[0]', false)).toBe(bracketInput)
      expect(fieldElement.findByName('bad"name', false)).toBeUndefined()
      expect(fieldElement.findByName('"], [id="victim', false)).toBeUndefined()
    })

    it('should return undefined for empty selector in protected querySelector and in non-DOM (SSR) runtime', async () => {
      class SubFieldElement extends FieldElementInclude {
        publicQuery(selector: string): HTMLInputElement | undefined {
          return this.querySelector(selector)
        }
      }

      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new SubFieldElement({}, elementRef)

      expect(fieldElement.publicQuery('')).toBeUndefined()

      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)

      expect(fieldElement.findByName('test-input')).toBeUndefined()
      expect(fieldElement.publicQuery('#any')).toBeUndefined()

      const SsrComponent = defineComponent({
        setup() {
          const ssrElement = new FieldElementInclude({}, ref<FieldElementInput>(undefined))
          return () => h('div', {
            'data-has-el': String(Boolean(ssrElement.get())),
            'data-found': String(Boolean(ssrElement.findByName('test-input')))
          })
        }
      })

      const html = await renderToString(createSSRApp(SsrComponent))
      expect(html).toBe('<div data-has-el="false" data-found="false"></div>')
    })
  })

  describe('get with elementHtml component expose', () => {
    it('should return unwrapped elementHtml when element exposes elementHtml directly', () => {
      const elementRef = ref<FieldElementInput>({ elementHtml: inputElement })
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.get()).toBe(inputElement)
    })

    it('should return unref value when element exposes elementHtml as a ref', () => {
      const htmlRef = ref<HTMLInputElement | undefined>(inputElement)
      const elementRef = ref<FieldElementInput>({ elementHtml: htmlRef })
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.get()).toBe(inputElement)
    })

    it('should return undefined when elementHtml is undefined or unmounted null ref', () => {
      const undefinedRef = ref<FieldElementInput>({ elementHtml: ref(undefined) })
      expect(new FieldElementInclude({}, undefinedRef).get()).toBeUndefined()

      const nullRef = ref<FieldElementInput>({ elementHtml: ref<HTMLInputElement | null>(null) })
      expect(new FieldElementInclude({}, nullRef).get()).toBeUndefined()
    })
  })

  describe('focus and expose', () => {
    it('should focus direct input elements and expose focus()', () => {
      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)
      const focusSpy = vi.spyOn(inputElement, 'focus')

      fieldElement.expose().toFocus()

      expect(focusSpy).toHaveBeenCalledTimes(1)
    })

    it('should skip hidden inputs and focus the visible control inside a wrapper label', () => {
      const label = document.createElement('label')
      const hiddenInput = document.createElement('input')
      hiddenInput.type = 'hidden'
      const checkboxInput = document.createElement('input')
      checkboxInput.type = 'checkbox'
      label.append(hiddenInput, checkboxInput)
      document.body.appendChild(label)

      const hiddenSpy = vi.spyOn(hiddenInput, 'focus')
      const checkboxSpy = vi.spyOn(checkboxInput, 'focus')

      FieldElementInclude.focusElement(label)

      expect(hiddenSpy).not.toHaveBeenCalled()
      expect(checkboxSpy).toHaveBeenCalledTimes(1)
    })

    it('should focus the matching selector inside a container and no-op in non-DOM runtime', () => {
      const wrapper = document.createElement('div')
      const button = document.createElement('button')
      const fileInput = document.createElement('input')
      fileInput.type = 'file'
      wrapper.append(button, fileInput)
      document.body.appendChild(wrapper)

      const buttonSpy = vi.spyOn(button, 'focus')
      const fileSpy = vi.spyOn(fileInput, 'focus')

      FieldElementInclude.focusElement(wrapper, 'input[type="file"]')

      expect(buttonSpy).not.toHaveBeenCalled()
      expect(fileSpy).toHaveBeenCalledTimes(1)

      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      FieldElementInclude.focusElement(wrapper, 'input[type="file"]')
      expect(fileSpy).toHaveBeenCalledTimes(1)
    })
  })
})

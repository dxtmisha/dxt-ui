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
    })

    it('should return the element directly when an HTMLInputElement instance is passed to findByName', () => {
      const targetInput = document.createElement('input')
      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName(targetInput)).toBe(targetInput)
    })

    it('should find element by name in parent form', () => {
      const secondInput = document.createElement('input')
      secondInput.name = 'second-input'
      formElement.appendChild(secondInput)

      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName('second-input')).toBe(secondInput)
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
  })

  describe('Empty, nullish, non-function guards, and immutability', () => {
    it('should return undefined from get() when element ref is undefined or null', () => {
      const undefinedRef = ref<FieldElementInput>(undefined)
      expect(new FieldElementInclude({}, undefinedRef).get()).toBeUndefined()

      const nullRef = ref<FieldElementInput>(null as unknown as FieldElementInput)
      expect(new FieldElementInclude({}, nullRef).get()).toBeUndefined()
    })

    it('should return undefined from findByName when selector is empty or omitted', () => {
      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.findByName('')).toBeUndefined()
      expect(fieldElement.findByName(undefined)).toBeUndefined()
      expect(fieldElement.findByName()).toBeUndefined()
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

  describe('Metacharacters, invalid selectors, and SSR safety', () => {
    it('should not throw DOMException when nameSelectors is an invalid CSS selector', () => {
      const detachedInput = document.createElement('input')
      const elementRef = ref<FieldElementInput>(detachedInput)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(() => fieldElement.findByName('123-invalid-selector')).not.toThrow()
      expect(fieldElement.findByName('123-invalid-selector')).toBeUndefined()
      expect(() => fieldElement.findByName('unclosed"quote')).not.toThrow()
      expect(fieldElement.findByName('unclosed"quote')).toBeUndefined()
    })

    it('should not throw when form querySelector fails on unescaped quotes in nameSelectors', () => {
      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(() => fieldElement.findByName('bad"name', false)).not.toThrow()
      expect(fieldElement.findByName('bad"name', false)).toBeUndefined()
    })

    it('should return undefined in non-DOM (SSR) runtime for both findByName and protected querySelector', async () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)

      class SubFieldElement extends FieldElementInclude {
        publicQuery(selector: string): HTMLInputElement | undefined {
          return this.querySelector(selector)
        }
      }

      const elementRef = ref<FieldElementInput>(inputElement)
      const fieldElement = new SubFieldElement({}, elementRef)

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

    it('should return undefined when elementHtml is undefined', () => {
      const elementRef = ref<FieldElementInput>({ elementHtml: ref(undefined) })
      const fieldElement = new FieldElementInclude({}, elementRef)

      expect(fieldElement.get()).toBeUndefined()
    })
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import type { FieldElement } from '../FieldElement'
import { FieldSpace } from '../FieldSpace'

describe('FieldSpace', () => {
  describe('Standard functional requirements (Happy path & Reactivity)', () => {
    it('should return correct minWidth when inputElement is set and keep fieldElement lazy until accessed', () => {
      const mockInput = document.createElement('input')
      Object.defineProperty(mockInput, 'offsetWidth', { value: 120, configurable: true })

      const getFieldElement = vi.fn(() => ({
        inputElement: ref(mockInput)
      }) as unknown as FieldElement)

      const space = new FieldSpace({}, getFieldElement)
      expect(getFieldElement).not.toHaveBeenCalled()
      expect(space.minWidth).toBe('120px')
      expect(getFieldElement).toHaveBeenCalledTimes(1)

      expectTypeOf(space.minWidth).toEqualTypeOf<string | undefined>()
      expectTypeOf(space.value).toEqualTypeOf<string>()
    })

    it('should react dynamically when inputElement transitions between undefined and mounted element', () => {
      const inputRef = ref<HTMLInputElement | undefined>(undefined)
      const space = new FieldSpace({ value: 'Tiếng Việt 🚀' }, () => ({
        inputElement: inputRef
      }) as unknown as FieldElement)

      expect(space.minWidth).toBeUndefined()
      expect(space.value).toBe('Tiếng Việt 🚀')

      const mockInput = document.createElement('input')
      Object.defineProperty(mockInput, 'offsetWidth', { value: 84, configurable: true })
      inputRef.value = mockInput

      expect(space.minWidth).toBe('84px')
      expect(space.value).toBe('')

      inputRef.value = undefined
      expect(space.minWidth).toBeUndefined()
      expect(space.value).toBe('Tiếng Việt 🚀')
    })
  })

  describe('Boundary values and zero/falsy traps', () => {
    it('should return "0px" when inputElement offsetWidth is 0', () => {
      const mockInput = document.createElement('input')
      Object.defineProperty(mockInput, 'offsetWidth', { value: 0, configurable: true })

      const space = new FieldSpace({}, () => ({
        inputElement: ref(mockInput)
      }) as unknown as FieldElement)

      expect(space.minWidth).toBe('0px')
    })

    it('should preserve "0" and empty string values while returning empty string for non-string values', () => {
      const createEmptyElement = () => ({
        inputElement: ref(undefined)
      }) as unknown as FieldElement

      expect(new FieldSpace({ value: '0' }, createEmptyElement).value).toBe('0')
      expect(new FieldSpace({ value: '' }, createEmptyElement).value).toBe('')
      expect(new FieldSpace({ value: 123 }, createEmptyElement).value).toBe('')
      expect(new FieldSpace({ value: 0 }, createEmptyElement).value).toBe('')
      expect(new FieldSpace({ value: null }, createEmptyElement).value).toBe('')
      expect(new FieldSpace({ value: undefined }, createEmptyElement).value).toBe('')
    })

    it('should prefer spaceValue over raw value when inputElement is absent', () => {
      const createEmptyElement = () => ({
        inputElement: ref(undefined)
      }) as unknown as FieldElement

      expect(new FieldSpace({ value: 'option1', spaceValue: 'First Option' }, createEmptyElement).value).toBe('First Option')
      expect(new FieldSpace({ value: 'option1', spaceValue: '' }, createEmptyElement).value).toBe('')
      expect(new FieldSpace({ value: 'option1', spaceValue: undefined }, createEmptyElement).value).toBe('option1')
    })
  })
})

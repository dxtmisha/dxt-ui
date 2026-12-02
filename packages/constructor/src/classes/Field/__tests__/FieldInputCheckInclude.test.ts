// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import * as functional from '@dxtmisha/functional'

import { FieldCodeInclude } from '../FieldCodeInclude'
import { FieldInputCheckInclude } from '../FieldInputCheckInclude'
import { CONSTRUCTOR_ERROR_GROUP } from '../../../types/errorTypes'
import type { FieldFileValue, FieldValidationItem } from '../../../types/fieldTypes'

describe('FieldInputCheckInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should preserve public signatures and default group constant', () => {
      const checkInclude = new FieldInputCheckInclude('[a-z]+')

      expect(FieldInputCheckInclude.getGroupDefault()).toBe('check')
      expectTypeOf(FieldInputCheckInclude.getGroupDefault()).toEqualTypeOf<string>()
      expectTypeOf(checkInclude.check('abc')).toEqualTypeOf<FieldValidationItem>()
      expectTypeOf(checkInclude.checkByInput).parameter(1).toEqualTypeOf<unknown>()
    })

    it('should initialize hidden input with string, object, factory, or empty pattern', () => {
      const stringInclude = new FieldInputCheckInclude('[a-z]+')
      expect(stringInclude.input).toBeInstanceOf(HTMLInputElement)
      expect(stringInclude.input?.pattern).toBe('[a-z]+')
      expect(stringInclude.group).toBe('check')

      const factoryInclude = new FieldInputCheckInclude(() => ({ pattern: '\\d+', required: true }))
      expect(factoryInclude.input?.pattern).toBe('\\d+')
      expect(factoryInclude.input?.required).toBe(true)

      const stringFactoryInclude = new FieldInputCheckInclude(() => '[A-Z]{2}')
      expect(stringFactoryInclude.input?.pattern).toBe('[A-Z]{2}')

      const emptyInclude = new FieldInputCheckInclude('')
      expect(emptyInclude.input).toBeInstanceOf(HTMLInputElement)
      expect(emptyInclude.input?.pattern).toBe('')

      const zeroPatternInclude = new FieldInputCheckInclude('0')
      expect(zeroPatternInclude.input?.pattern).toBe('0')
      expect(zeroPatternInclude.check('0').status).toBe(true)
      expect(zeroPatternInclude.check('1').status).toBe(false)
    })

    it('should validate matching and mismatched text and numeric values while preserving value', () => {
      const patternInclude = new FieldInputCheckInclude('[a-z]+')

      const validResult = patternInclude.check('abc')
      expect(validResult.status).toBe(true)
      expect(validResult.value).toBe('abc')
      expect(validResult.group).toBe('check')
      expect(validResult.pattern).toBe('[a-z]+')

      const invalidResult = patternInclude.check('123')
      expect(invalidResult.status).toBe(false)
      expect(invalidResult.validationMessage).toBeDefined()
      expect(invalidResult.value).toBe('123')

      const numberInclude = new FieldInputCheckInclude({ type: 'number', min: '0', max: '10', required: true })
      const zeroResult = numberInclude.check(0)
      expect(zeroResult.status).toBe(true)
      expect(zeroResult.value).toBe(0)

      const outOfRange = numberInclude.check(25)
      expect(outOfRange.status).toBe(false)
      expect(outOfRange.value).toBe(25)
    })

    it('should resolve custom validity messages via FieldCodeInclude and tolerate undefined code getter', () => {
      const codeInclude = new FieldCodeInclude({
        validationCode: {
          patternMismatch: 'Must contain lowercase letters only'
        }
      })
      const checkInclude = new FieldInputCheckInclude('[a-z]+', 'custom-group', () => codeInclude)

      if (checkInclude.input) {
        Object.defineProperty(checkInclude.input, 'validity', {
          value: {
            valid: false,
            patternMismatch: true
          },
          configurable: true
        })
      }

      const result = checkInclude.check('123')
      expect(result.status).toBe(false)
      expect(result.validityMessage).toBe('Must contain lowercase letters only')
      expect(result.group).toBe('custom-group')

      const undefinedCodeInclude = new FieldInputCheckInclude('[a-z]+', 'custom-group', () => undefined)
      const fallbackResult = undefinedCodeInclude.check('123')
      expect(fallbackResult.status).toBe(false)
      expect(fallbackResult.validityMessage).toBeUndefined()
    })

    it('should validate an external HTMLInputElement or HTMLTextAreaElement via checkByInput()', () => {
      const checkInclude = new FieldInputCheckInclude({ required: true })
      const textarea = document.createElement('textarea')
      textarea.required = true
      textarea.value = ''

      const invalid = checkInclude.checkByInput(textarea)
      expect(invalid.status).toBe(false)
      expect(invalid.required).toBe(true)
      expect(invalid.input).toBe(textarea)
      expect(invalid.value).toBe('')

      textarea.value = 'filled'
      const valid = checkInclude.checkByInput(textarea)
      expect(valid.status).toBe(true)
      expect(valid.value).toBe('filled')

      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.required = true
      checkbox.checked = false
      expect(checkInclude.checkByInput(checkbox).value).toBe(false)

      checkbox.checked = true
      expect(checkInclude.checkByInput(checkbox).value).toBe(true)
    })
  })

  describe('Checkbox, radio, and falsy boundary values', () => {
    it('should validate checkbox and radio inputs and return boolean/checked value instead of native "on"', () => {
      const checkboxInclude = new FieldInputCheckInclude({ type: 'checkbox', required: true })

      const unchecked = checkboxInclude.check(false)
      expect(unchecked.status).toBe(false)
      expect(unchecked.value).toBe(false)

      const checked = checkboxInclude.check(true)
      expect(checked.status).toBe(true)
      expect(checked.value).toBe(true)

      const missing = checkboxInclude.check(undefined)
      expect(missing.status).toBe(false)
      expect(missing.value).toBe(false)

      const radioInclude = new FieldInputCheckInclude({ type: 'radio', required: true })
      expect(radioInclude.check(false).value).toBe(false)
      expect(radioInclude.check(false).status).toBe(false)
      expect(radioInclude.check('option-a').value).toBe('option-a')
      expect(radioInclude.check('option-a').status).toBe(true)
    })

    it('should coerce undefined and null to empty string on text inputs', () => {
      const requiredText = new FieldInputCheckInclude({ type: 'text', required: true })

      const undefinedResult = requiredText.check(undefined)
      expect(undefinedResult.status).toBe(false)
      expect(undefinedResult.value).toBe('')

      const nullResult = requiredText.check(null)
      expect(nullResult.status).toBe(false)
      expect(nullResult.value).toBe('')
    })
  })

  describe('File validation (File, FileList, FieldFileValue, URLs, DataTransfer, ErrorCenter)', () => {
    it('should validate required type="file" with File, File[], FieldFileValue, URL strings, and empty values', () => {
      const checkInclude = new FieldInputCheckInclude({ type: 'file', required: true })
      const file = new File(['content'], 'avatar.png', { type: 'image/png' })

      const withFile = checkInclude.check(file)
      expect(withFile.status).toBe(true)
      expect(withFile.value).toBe(file)

      const withFileArray = checkInclude.check([file])
      expect(withFileArray.status).toBe(true)

      const fileValueWithFile: FieldFileValue = {
        name: 'avatar.png',
        value: 'data:image/png;base64,AAA',
        file
      }
      const withFieldFileValue = checkInclude.check(fileValueWithFile)
      expect(withFieldFileValue.status).toBe(true)
      expect(withFieldFileValue.value).toBe(fileValueWithFile)

      const fileValueWithUrlOnly: FieldFileValue = {
        value: 'https://example.com/avatar.png'
      }
      expect(checkInclude.check(fileValueWithUrlOnly).status).toBe(true)
      expect(checkInclude.check([fileValueWithUrlOnly]).status).toBe(true)
      expect(checkInclude.check('https://example.com/avatar.png').status).toBe(true)

      expect(checkInclude.check(undefined).status).toBe(false)
      expect(checkInclude.check('').status).toBe(false)
      expect(checkInclude.check('   ').status).toBe(false)
      expect(checkInclude.check([]).status).toBe(false)
      expect(checkInclude.check({ value: '' } as FieldFileValue).status).toBe(false)
    })

    it('should populate input.files via DataTransfer when DataTransfer is available', () => {
      const addedFiles: File[] = []
      const fakeFileList = { length: 1 } as unknown as FileList

      class MockDataTransfer {
        items = {
          add: (file: File) => {
            addedFiles.push(file)
          }
        }

        get files(): FileList {
          return fakeFileList
        }
      }

      vi.stubGlobal('DataTransfer', MockDataTransfer)

      const checkInclude = new FieldInputCheckInclude({ type: 'file' })
      let assignedFiles: FileList | null = null

      if (checkInclude.input) {
        Object.defineProperty(checkInclude.input, 'files', {
          set(files: FileList | null) {
            assignedFiles = files
          },
          get() {
            return assignedFiles
          },
          configurable: true
        })
      }

      const file = new File(['img'], 'photo.jpg', { type: 'image/jpeg' })
      const payload: FieldFileValue = { name: 'photo.jpg', file }

      const result = checkInclude.check(payload)
      expect(addedFiles).toEqual([file])
      expect(assignedFiles).toBe(fakeFileList)
      expect(result.value).toBe(payload)
    })

    it('should report error via ErrorCenter if updating file input throws', () => {
      const errorSpy = vi.spyOn(functional.ErrorCenter, 'on').mockImplementation(() => undefined)
      const checkInclude = new FieldInputCheckInclude({ type: 'file' })
      const file = new File(['test'], 'test.png', { type: 'image/png' })

      if (checkInclude.input) {
        Object.defineProperty(checkInclude.input, 'value', {
          set() {
            throw new Error('DOMException')
          },
          configurable: true
        })
      }

      checkInclude.check(file)
      expect(errorSpy).toHaveBeenCalledWith({
        group: CONSTRUCTOR_ERROR_GROUP,
        code: 'field-input-check-file'
      })
    })
  })

  describe('SSR safety', () => {
    it('should return valid fallback without throwing when hidden input is unavailable (SSR)', () => {
      const checkInclude = new FieldInputCheckInclude({ type: 'text', required: true }, 'ssr-group')
      Object.defineProperty(checkInclude, 'input', {
        value: undefined,
        configurable: true
      })

      const result = checkInclude.check('ssr-value')
      expect(result).toEqual({
        group: 'ssr-group',
        status: true,
        value: 'ssr-value'
      })
    })
  })
})

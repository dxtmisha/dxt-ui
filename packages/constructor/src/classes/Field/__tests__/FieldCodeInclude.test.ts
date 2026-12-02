// @vitest-environment jsdom
import { describe, expect, expectTypeOf, it } from 'vitest'
import { createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { FieldCodeInclude } from '../FieldCodeInclude'
import type { FieldAllProps, FieldValidityCode } from '../../../types/fieldTypes'

describe('FieldCodeInclude', () => {
  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should return string validationCode directly if ValidityState is invalid and preserve return type', () => {
      const codeInclude = new FieldCodeInclude({ validationCode: 'Global custom error' })

      expect(codeInclude.get({ valid: false })).toBe('Global custom error')
      expectTypeOf(codeInclude.get({ valid: false })).toEqualTypeOf<string | undefined>()
    })

    it('should return undefined if ValidityState is valid, missing, or validationCode is omitted', () => {
      const codeInclude = new FieldCodeInclude({ validationCode: 'Error' })
      expect(codeInclude.get({ valid: true })).toBeUndefined()
      expect(codeInclude.get(undefined)).toBeUndefined()

      const emptyCodeInclude = new FieldCodeInclude({})
      expect(emptyCodeInclude.get({ valid: false, valueMissing: true })).toBeUndefined()
    })

    it.each<keyof Omit<ValidityState, 'valid'>>([
      'badInput',
      'customError',
      'patternMismatch',
      'rangeOverflow',
      'rangeUnderflow',
      'stepMismatch',
      'tooLong',
      'tooShort',
      'typeMismatch',
      'valueMissing'
    ])('should resolve custom message for ValidityState flag "%s"', (flag) => {
      const message = `Custom error for ${flag}`
      const codeInclude = new FieldCodeInclude({
        validationCode: { [flag]: message }
      })

      expect(codeInclude.get({ valid: false, [flag]: true })).toBe(message)
      expect(codeInclude.get({ valid: false, [flag]: false })).toBeUndefined()
    })

    it('should resolve error message from a real DOM HTMLInputElement.validity instance (Web IDL prototype getters)', () => {
      const input = document.createElement('input')
      input.required = true
      input.value = ''

      const codeInclude = new FieldCodeInclude({
        validationCode: {
          valueMissing: 'Native required field error'
        }
      })

      expect(input.validity.valid).toBe(false)
      expect(input.validity.valueMissing).toBe(true)
      expect(codeInclude.get(input.validity)).toBe('Native required field error')
    })

    it('should match configured key when multiple ValidityState flags are active simultaneously', () => {
      const codeInclude = new FieldCodeInclude({
        validationCode: {
          patternMismatch: undefined,
          tooShort: 'Minimum length not met'
        }
      })

      expect(codeInclude.get({
        valid: false,
        patternMismatch: true,
        tooShort: true
      })).toBe('Minimum length not met')
    })
  })

  describe('Boundary values, prototype safety, non-object runtime inputs, and Unicode', () => {
    it('should preserve explicit empty string mapping in validationCode record and ignore empty string global code', () => {
      const silentRecordCode = new FieldCodeInclude({
        validationCode: {
          valueMissing: ''
        }
      })
      expect(silentRecordCode.get({ valid: false, valueMissing: true })).toBe('')

      const emptyGlobalCode = new FieldCodeInclude({ validationCode: '' })
      expect(emptyGlobalCode.get({ valid: false, valueMissing: true })).toBeUndefined()
    })

    it('should safely ignore inherited prototype keys and non-object runtime validationCode without throwing', () => {
      const codeInclude = new FieldCodeInclude({
        validationCode: {
          valueMissing: 'Required'
        }
      })

      const stateWithPrototypeFlag = Object.assign(
        { valid: false },
        { toString: true }
      ) as unknown as Partial<ValidityState>
      expect(codeInclude.get(stateWithPrototypeFlag)).toBeUndefined()

      const invalidRuntimeCode = new FieldCodeInclude({
        validationCode: true as unknown as FieldValidityCode
      })
      expect(() => invalidRuntimeCode.get({ valid: false, valueMissing: true })).not.toThrow()
      expect(invalidRuntimeCode.get({ valid: false, valueMissing: true })).toBeUndefined()
    })

    it('should support Unicode/multilingual messages, readonly frozen props, and reactive updates', () => {
      const frozenProps = Object.freeze({
        validationCode: {
          valueMissing: 'Поле обязательно • Trường bắt buộc 🚀'
        }
      } as const)
      const frozenInclude = new FieldCodeInclude(frozenProps)
      expect(frozenInclude.get({ valid: false, valueMissing: true })).toBe('Поле обязательно • Trường bắt buộc 🚀')

      const props = reactive<FieldAllProps>({
        validationCode: 'Initial error'
      })
      const reactiveInclude = new FieldCodeInclude(props)
      expect(reactiveInclude.get({ valid: false })).toBe('Initial error')

      props.validationCode = { typeMismatch: 'Invalid email' }
      expect(reactiveInclude.get({ valid: false, typeMismatch: true })).toBe('Invalid email')
    })
  })

  describe('SSR isomorphism', () => {
    it('should resolve messages deterministically during SSR renderToString', async () => {
      const SsrFieldCodeComponent = defineComponent({
        setup() {
          const codeInclude = new FieldCodeInclude({
            validationCode: {
              valueMissing: 'Required in SSR'
            }
          })

          return () => h('span', codeInclude.get({ valid: false, valueMissing: true }))
        }
      })

      const html = await renderToString(createSSRApp(SsrFieldCodeComponent))
      expect(html).toBe('<span>Required in SSR</span>')
    })
  })
})

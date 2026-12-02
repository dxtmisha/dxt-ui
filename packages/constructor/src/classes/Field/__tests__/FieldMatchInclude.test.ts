// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import type { TextInclude } from '../../TextInclude'
import { FieldElementInclude } from '../FieldElementInclude'
import { FieldInputCheckInclude } from '../FieldInputCheckInclude'
import { FieldMatchInclude } from '../FieldMatchInclude'
import type { FieldValueInclude } from '../FieldValueInclude'

import type { FieldAllProps, FieldValidationItem } from '../../../types/fieldTypes'

describe('FieldMatchInclude', () => {
  let findByNameSpy: ReturnType<typeof vi.fn<(nameSelectors?: string | HTMLInputElement) => HTMLInputElement | undefined>>
  let getElementSpy: ReturnType<typeof vi.fn<() => HTMLInputElement | undefined>>
  let mockElement: FieldElementInclude

  let valueItemRef: ReturnType<typeof ref<unknown>>
  let mockValue: FieldValueInclude
  let mockText: TextInclude

  beforeEach(() => {
    findByNameSpy = vi.fn<(nameSelectors?: string | HTMLInputElement) => HTMLInputElement | undefined>()
    getElementSpy = vi.fn<() => HTMLInputElement | undefined>()
    mockElement = {
      findByName: findByNameSpy,
      get: getElementSpy
    } as unknown as FieldElementInclude

    valueItemRef = ref<unknown>('hello')
    mockValue = {
      get string() {
        return String(valueItemRef.value ?? '')
      },
      item: valueItemRef
    } as unknown as FieldValueInclude

    mockText = {
      entriesMatch: 'Fields must match'
    } as unknown as TextInclude
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should preserve public method signatures and return types', () => {
      const matchInclude = new FieldMatchInclude({ match: 'password' }, () => mockElement, () => mockValue, () => mockText)

      expectTypeOf(matchInclude.is()).toEqualTypeOf<boolean>()
      expectTypeOf(matchInclude.getSelectors()).toEqualTypeOf<string | HTMLInputElement | undefined>()
      expectTypeOf(matchInclude.getValidationMessage()).toEqualTypeOf<string>()
      expectTypeOf(matchInclude.check()).toEqualTypeOf<FieldValidationItem | undefined>()
    })

    it('should detect enabled state from props.match across string, HTMLInputElement, and FieldMatchItem', () => {
      const targetInput = document.createElement('input')

      expect(new FieldMatchInclude({ match: 'password' }, () => mockElement, () => mockValue).is()).toBe(true)
      expect(new FieldMatchInclude({ match: targetInput }, () => mockElement, () => mockValue).is()).toBe(true)
      expect(new FieldMatchInclude({ match: { name: 'password' } }, () => mockElement, () => mockValue).is()).toBe(true)
      expect(new FieldMatchInclude({ match: '' }, () => mockElement, () => mockValue).is()).toBe(false)
      expect(new FieldMatchInclude({ match: {} }, () => mockElement, () => mockValue).is()).toBe(false)
      expect(new FieldMatchInclude({ match: { name: '' } }, () => mockElement, () => mockValue).is()).toBe(false)
      expect(new FieldMatchInclude({}, () => mockElement, () => mockValue).is()).toBe(false)
    })

    it('should extract selector and custom validationMessage from FieldMatchItem', () => {
      const targetInput = document.createElement('input')

      const byName = new FieldMatchInclude(
        { match: { name: 'confirm-password', validationMessage: 'Passwords mismatched' } },
        () => mockElement,
        () => mockValue,
        () => mockText
      )
      expect(byName.getSelectors()).toBe('confirm-password')
      expect(byName.getValidationMessage()).toBe('Passwords mismatched')

      const byElement = new FieldMatchInclude(
        { match: { name: targetInput, validationMessage: 'Must match original' } },
        () => mockElement,
        () => mockValue,
        () => mockText
      )
      expect(byElement.getSelectors()).toBe(targetInput)
      expect(byElement.getValidationMessage()).toBe('Must match original')
    })

    it('should fallback to TextInclude.entriesMatch when custom validationMessage is not set', () => {
      const matchInclude = new FieldMatchInclude(
        { match: 'confirm-password' },
        () => mockElement,
        () => mockValue,
        () => mockText
      )

      expect(matchInclude.getValidationMessage()).toBe('Fields must match')

      const objectWithoutMessage = new FieldMatchInclude(
        { match: { name: 'confirm-password' } },
        () => mockElement,
        () => mockValue,
        () => mockText
      )

      expect(objectWithoutMessage.getValidationMessage()).toBe('Fields must match')
    })

    it('should fail check with FieldValidationItem on mismatch and return undefined on match', () => {
      const targetInput = document.createElement('input')
      const ownInput = document.createElement('input')
      targetInput.value = 'world'
      findByNameSpy.mockReturnValue(targetInput)
      getElementSpy.mockReturnValue(ownInput)

      const matchInclude = new FieldMatchInclude(
        { match: 'password' },
        () => mockElement,
        () => mockValue,
        () => mockText
      )

      const mismatch = matchInclude.check()
      expect(mismatch).toEqual({
        group: FieldInputCheckInclude.getGroupDefault(),
        status: false,
        input: ownInput,
        validationMessage: 'Fields must match',
        value: 'hello'
      })

      targetInput.value = 'hello'
      expect(matchInclude.check()).toBeUndefined()
    })

    it('should react to dynamic props.match updates', () => {
      const props = reactive<FieldAllProps>({})
      const matchInclude = new FieldMatchInclude(props, () => mockElement, () => mockValue, () => mockText)

      expect(matchInclude.is()).toBe(false)
      expect(matchInclude.getSelectors()).toBeUndefined()
      expect(matchInclude.getValidationMessage()).toBe('')

      props.match = 'password'
      expect(matchInclude.is()).toBe(true)
      expect(matchInclude.getSelectors()).toBe('password')
      expect(matchInclude.getValidationMessage()).toBe('Fields must match')
    })
  })

  describe('HTMLInputElement direct match handling & boundary cases', () => {
    it('should preserve HTMLInputElement reference in getSelectors() and ignore native target validationMessage', () => {
      const targetInput = document.createElement('input')
      targetInput.required = true
      targetInput.value = ''
      // Target input has no name attribute and carries a native browser validationMessage
      Object.defineProperty(targetInput, 'validationMessage', {
        value: 'Please fill out this field.',
        configurable: true
      })

      const ownInput = document.createElement('input')
      const realElement = new FieldElementInclude({}, ref(ownInput))

      const matchInclude = new FieldMatchInclude(
        { match: targetInput },
        () => realElement,
        () => mockValue,
        () => mockText
      )

      expect(matchInclude.getSelectors()).toBe(targetInput)
      expect(matchInclude.getValidationMessage()).toBe('Fields must match')

      const result = matchInclude.check()
      expect(result).toBeDefined()
      expect(result?.status).toBe(false)
      expect(result?.validationMessage).toBe('Fields must match')
      expect(result?.input).toBe(ownInput)

      // Matching value passes
      targetInput.value = 'hello'
      expect(matchInclude.check()).toBeUndefined()
    })

    it('should compare numeric 0 against string "0" as matching values', () => {
      const targetInput = document.createElement('input')
      targetInput.value = '0'
      findByNameSpy.mockReturnValue(targetInput)
      valueItemRef.value = 0

      const matchInclude = new FieldMatchInclude(
        { match: 'amount' },
        () => mockElement,
        () => mockValue,
        () => mockText
      )

      expect(matchInclude.check()).toBeUndefined()

      targetInput.value = '1'
      const mismatch = matchInclude.check()
      expect(mismatch?.status).toBe(false)
      expect(mismatch?.value).toBe(0)
    })

    it('should handle missing target element, empty FieldMatchItem, and omitted or undefined text getter safely', () => {
      findByNameSpy.mockReturnValue(undefined)

      const missingTarget = new FieldMatchInclude(
        { match: 'nonexistent' },
        () => mockElement,
        () => mockValue,
        () => undefined
      )

      expect(missingTarget.check()).toBeUndefined()
      expect(missingTarget.getValidationMessage()).toBe('')

      const emptyConfig = new FieldMatchInclude(
        { match: {} },
        () => mockElement,
        () => mockValue
      )
      expect(emptyConfig.getSelectors()).toBeUndefined()
      expect(emptyConfig.check()).toBeUndefined()
      expect(emptyConfig.getValidationMessage()).toBe('')
    })
  })

  describe('SSR isomorphism', () => {
    it('should evaluate safely during SSR without throwing', async () => {
      const TestComponent = defineComponent({
        setup() {
          const element = new FieldElementInclude({}, ref(undefined))
          const matchInclude = new FieldMatchInclude(
            { match: { name: 'password', validationMessage: 'Mismatch' } },
            () => element,
            () => mockValue,
            () => mockText
          )

          return () => h('div', `${matchInclude.is()}:${matchInclude.getValidationMessage()}`)
        }
      })

      const html = await renderToString(createSSRApp(TestComponent))
      expect(html).toBe('<div>true:Mismatch</div>')
    })
  })
})

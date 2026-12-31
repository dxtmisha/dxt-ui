// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'

import type { FieldAttributesInclude } from '../FieldAttributesInclude'
import type { FieldChangeInclude } from '../FieldChangeInclude'
import { FieldCodeInclude } from '../FieldCodeInclude'
import type { FieldMatchInclude } from '../FieldMatchInclude'
import { FieldValidationInclude } from '../FieldValidationInclude'
import type { FieldValueInclude } from '../FieldValueInclude'

import type { FieldAllProps, FieldBasicExpose, FieldValidationItem } from '../../../types/fieldTypes'

describe('FieldValidationInclude', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createValueMock = (initial: unknown, arrayValues?: unknown[]) => {
    const item = ref<unknown>(initial)
    const list = ref<unknown[]>(arrayValues ?? [initial])

    return {
      item,
      list,
      instance: {
        item,
        getToArray: () => list.value
      } as unknown as FieldValueInclude
    }
  }

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should preserve public signatures and expose types', () => {
      const attributes = { listForCheck: { type: 'text' } } as unknown as FieldAttributesInclude
      const { instance: value } = createValueMock('ok')
      const validation = new FieldValidationInclude({}, () => attributes, () => value, undefined, undefined, undefined, ref(true))

      expectTypeOf(validation.item.value).toEqualTypeOf<FieldValidationItem>()
      expectTypeOf(validation.message).toEqualTypeOf<string>()
      expectTypeOf(validation.isError()).toEqualTypeOf<boolean>()
      expectTypeOf(validation.checkValidity()).toEqualTypeOf<boolean>()
      expectTypeOf(validation.expose()).toEqualTypeOf<Pick<FieldBasicExpose, 'checkValidity' | 'getValidationMessage' | 'isChanged'>>()
    })

    it('should validate required and valid text values via hidden input', () => {
      const attributes = {
        listForCheck: { required: true, type: 'text' }
      } as unknown as FieldAttributesInclude
      const { list, item, instance: value } = createValueMock('')

      const validation = new FieldValidationInclude({}, () => attributes, () => value, undefined, undefined, undefined, ref(true))

      expect(validation.isError()).toBe(true)
      expect(validation.checkValidity()).toBe(false)
      expect(validation.message).not.toBe('')

      item.value = 'hello'
      list.value = ['hello']

      expect(validation.isError()).toBe(false)
      expect(validation.checkValidity()).toBe(true)
      expect(validation.message).toBe('')
    })

    it('should prioritize props.validationMessage over native and custom validation states', () => {
      const props = reactive<FieldAllProps>({ validationMessage: 'Prop error message' })
      const attributes = { listForCheck: {} } as unknown as FieldAttributesInclude
      const { instance: value } = createValueMock('ok')

      const validation = new FieldValidationInclude(props, () => attributes, () => value, undefined, undefined, undefined, ref(true))

      expect(validation.message).toBe('Prop error message')
      expect(validation.isError()).toBe(true)
      expect(validation.checkValidity()).toBe(false)

      props.validationMessage = undefined
      expect(validation.message).toBe('')
      expect(validation.isError()).toBe(false)
    })

    it('should resolve custom validityMessage via FieldCodeInclude when native check fails', () => {
      const attributes = {
        listForCheck: { required: true, type: 'text' }
      } as unknown as FieldAttributesInclude
      const { instance: value } = createValueMock('')
      const code = new FieldCodeInclude({
        validationCode: { valueMissing: 'Custom required text' }
      })

      const validation = new FieldValidationInclude({}, () => attributes, () => value, undefined, () => code, undefined, ref(true))

      expect(validation.isError()).toBe(true)
      expect(validation.message).toBe('Custom required text')
    })

    it('should suppress validation message while change.is() is false and reveal when true', () => {
      const attributes = {
        listForCheck: { required: true, type: 'text' }
      } as unknown as FieldAttributesInclude
      const { instance: value } = createValueMock('')
      const isChanged = ref(false)
      const change = {
        is: () => isChanged.value
      } as unknown as FieldChangeInclude

      const validation = new FieldValidationInclude({}, () => attributes, () => value, () => change, undefined, undefined, ref(true))

      expect(validation.isError()).toBe(true)
      expect(validation.message).toBe('')

      isChanged.value = true
      expect(validation.message).not.toBe('')
    })

    it('should support manual set() updates, reset, and match fallback', () => {
      const attributes = { listForCheck: { type: 'text' } } as unknown as FieldAttributesInclude
      const { instance: value } = createValueMock('abc')
      const match = {
        check: () => ({
          group: 'check',
          status: false,
          validationMessage: 'Fields do not match',
          value: 'abc'
        })
      } as unknown as FieldMatchInclude

      const validation = new FieldValidationInclude({}, () => attributes, () => value, undefined, undefined, () => match, ref(true))
      expect(validation.isError()).toBe(true)
      expect(validation.message).toBe('Fields do not match')

      validation.set({
        status: false,
        validationMessage: 'Custom set error',
        value: 'abc'
      })
      expect(validation.message).toBe('Custom set error')

      validation.set({})
      expect(validation.message).toBe('Fields do not match')
    })

    it('should expose isChanged, checkValidity, and getValidationMessage', () => {
      const props = { validationMessage: 'Explicit' }
      const attributes = { listForCheck: {} } as unknown as FieldAttributesInclude
      const { instance: value } = createValueMock('val', [])
      const changed = ref(false)
      const change = {
        is: () => changed.value
      } as unknown as FieldChangeInclude

      const validationWithoutChange = new FieldValidationInclude(props, () => attributes, () => value, undefined, undefined, undefined, ref(true))
      expect(validationWithoutChange.expose().isChanged()).toBe(false)

      const validation = new FieldValidationInclude(props, () => attributes, () => value, () => change, undefined, undefined, ref(true))
      const exposed = validation.expose()

      expect(exposed.isChanged()).toBe(false)
      changed.value = true
      expect(exposed.isChanged()).toBe(true)
      expect(exposed.checkValidity()).toBe(false)
      expect(exposed.getValidationMessage()).toBe('Explicit')
    })
  })

  describe('Boundary values, empty arrays, minLength + match, and optional getters', () => {
    it('should fail required validation when getToArray() returns an empty array [] (multiple fields)', () => {
      const requiredAttrs = {
        listForCheck: { required: true, type: 'text' }
      } as unknown as FieldAttributesInclude
      const { list, instance: value } = createValueMock([], [])

      const requiredValidation = new FieldValidationInclude({}, () => requiredAttrs, () => value, undefined, undefined, undefined, ref(true))

      expect(requiredValidation.isError()).toBe(true)
      expect(requiredValidation.checkValidity()).toBe(false)

      list.value = ['option-1']
      expect(requiredValidation.isError()).toBe(false)
      expect(requiredValidation.checkValidity()).toBe(true)

      // Optional (non-required) field with [] stays valid
      const optionalAttrs = {
        listForCheck: { type: 'text' }
      } as unknown as FieldAttributesInclude
      list.value = []
      const optionalValidation = new FieldValidationInclude({}, () => optionalAttrs, () => value, undefined, undefined, undefined, ref(true))
      expect(optionalValidation.isError()).toBe(false)
      expect(optionalValidation.checkValidity()).toBe(true)
    })

    it('should store failing minLength native check and clear passing status so match.check() still runs', () => {
      const attributes = {
        listForCheck: { type: 'text', minlength: '5' }
      } as unknown as FieldAttributesInclude
      const { instance: value } = createValueMock('abcde')
      const match = {
        check: () => ({
          group: 'check',
          status: false,
          validationMessage: 'Passwords do not match',
          value: 'abcde'
        })
      } as unknown as FieldMatchInclude

      const validation = new FieldValidationInclude({}, () => attributes, () => value, undefined, undefined, () => match, ref(true))

      // Failing native minLength check on real input target is cached
      const shortInput = document.createElement('input')
      shortInput.minLength = 5
      shortInput.value = 'ab'
      Object.defineProperty(shortInput, 'checkValidity', { value: () => false })
      Object.defineProperty(shortInput, 'validationMessage', { value: 'Too short' })

      validation.set({ target: shortInput })
      expect(validation.isError()).toBe(true)
      expect(validation.message).toBe('Too short')

      // Passing native minLength check clears cache so match.check() executes
      const validLengthInput = document.createElement('input')
      validLengthInput.minLength = 5
      validLengthInput.value = 'abcde'

      validation.set({ target: validLengthInput })
      expect(validation.isError()).toBe(true)
      expect(validation.message).toBe('Passwords do not match')
    })

    it('should tolerate undefined-returning optional change, code, and match getters', () => {
      const attributes = {
        listForCheck: { required: true, type: 'text' }
      } as unknown as FieldAttributesInclude
      const { instance: value } = createValueMock('')

      const validation = new FieldValidationInclude(
        {},
        () => attributes,
        () => value,
        () => undefined,
        () => undefined,
        () => undefined,
        ref(true)
      )

      expect(validation.isError()).toBe(true)
      expect(validation.message).not.toBe('')
      expect(validation.expose().isChanged()).toBe(false)
    })

    it('should validate native Event, HTMLTextAreaElement minLength, non-input targets, and non-object inputs in set()', () => {
      const attributes = {
        listForCheck: { type: 'text', minlength: '4' }
      } as unknown as FieldAttributesInclude
      const { instance: value } = createValueMock('abcd')
      const validation = new FieldValidationInclude({}, () => attributes, () => value, undefined, undefined, undefined, ref(true))

      // Native DOM Event dispatched on HTMLInputElement (widened Event signature without casts)
      const shortInput = document.createElement('input')
      shortInput.minLength = 4
      shortInput.value = 'ab'
      Object.defineProperty(shortInput, 'checkValidity', { value: () => false })
      Object.defineProperty(shortInput, 'validationMessage', { value: 'Input too short' })

      const inputEvent = new Event('input')
      Object.defineProperty(inputEvent, 'target', { value: shortInput })
      validation.set(inputEvent)
      expect(validation.isError()).toBe(true)
      expect(validation.message).toBe('Input too short')

      // HTMLTextAreaElement with failing minLength
      const shortTextarea = document.createElement('textarea')
      shortTextarea.minLength = 4
      shortTextarea.value = 'xy'
      Object.defineProperty(shortTextarea, 'checkValidity', { value: () => false })
      Object.defineProperty(shortTextarea, 'validationMessage', { value: 'Textarea too short' })

      validation.set({ target: shortTextarea })
      expect(validation.isError()).toBe(true)
      expect(validation.message).toBe('Textarea too short')

      // Non-input target (div) clears cached error
      const divElement = document.createElement('div')
      validation.set({ target: divElement })
      expect(validation.isError()).toBe(false)
      expect(validation.message).toBe('')

      // Input with default minLength (-1) clears cached error
      validation.set({
        status: false,
        validationMessage: 'Manual error',
        value: 'abcd'
      })
      expect(validation.isError()).toBe(true)

      const plainInput = document.createElement('input')
      validation.set({ target: plainInput })
      expect(validation.isError()).toBe(false)

      // Non-object runtime fallback clears cached error safely
      validation.set({
        status: false,
        validationMessage: 'Manual error 2',
        value: 'abcd'
      })
      validation.set(null as unknown as Record<string, unknown>)
      expect(validation.isError()).toBe(false)
    })

    it('should validate multi-value arrays, preserve numeric 0 as non-empty, and react to attribute changes', () => {
      const checkAttrs = reactive<Record<string, unknown>>({ required: true, type: 'number', min: '0' })
      const attributes = {
        get listForCheck() {
          return checkAttrs
        }
      } as unknown as FieldAttributesInclude
      const { list, item, instance: value } = createValueMock(0, [0])

      const validation = new FieldValidationInclude({}, () => attributes, () => value, undefined, undefined, undefined, ref(true))

      // Numeric 0 in array is treated as a real value, not replaced by ['']
      expect(validation.isError()).toBe(false)
      expect(validation.checkValidity()).toBe(true)

      // First invalid entry in a multi-value array triggers validation failure
      list.value = [5, -1]
      expect(validation.isError()).toBe(true)

      list.value = [5, 2]
      expect(validation.isError()).toBe(false)

      // Reactive attribute change (min updated to 10) invalidates value 5
      checkAttrs.min = '10'
      item.value = 5
      expect(validation.isError()).toBe(true)
    })

    it('should handle multilingual Unicode messages and isolate state across instances', () => {
      const attributes = { listForCheck: { type: 'text' } } as unknown as FieldAttributesInclude
      const { instance: valueA } = createValueMock('Học tiếng Việt 🚀')
      const { instance: valueB } = createValueMock('Привет Мир')

      const validationA = new FieldValidationInclude({}, () => attributes, () => valueA)
      const validationB = new FieldValidationInclude({}, () => attributes, () => valueB)

      validationA.set({
        status: false,
        validationMessage: 'Trường không hợp lệ — Ошибка ⚠️',
        value: 'Học tiếng Việt 🚀'
      })

      expect(validationA.isError()).toBe(true)
      expect(validationA.message).toBe('Trường không hợp lệ — Ошибка ⚠️')
      expect(validationB.isError()).toBe(false)
      expect(validationB.message).toBe('')
    })
  })

  describe('Mount lifecycle & SSR isomorphism', () => {
    it('should defer native and match validation while isMounted is false and activate on mount', () => {
      const attributes = {
        listForCheck: { required: true, type: 'text' }
      } as unknown as FieldAttributesInclude
      const { instance: value } = createValueMock('')
      const match = {
        check: () => ({
          group: 'check',
          status: false,
          validationMessage: 'Fields do not match',
          value: ''
        })
      } as unknown as FieldMatchInclude
      const isMounted = ref(false)

      const validation = new FieldValidationInclude({}, () => attributes, () => value, undefined, undefined, () => match, isMounted)

      expect(validation.isError()).toBe(false)
      expect(validation.checkValidity()).toBe(true)
      expect(validation.message).toBe('')

      isMounted.value = true

      expect(validation.isError()).toBe(true)
      expect(validation.checkValidity()).toBe(false)
    })

    it('should render deterministically during SSR when isMounted is false', async () => {
      const TestComponent = defineComponent({
        setup() {
          const attributes = { listForCheck: { required: true, type: 'text' } } as unknown as FieldAttributesInclude
          const { instance: value } = createValueMock('')
          const validation = new FieldValidationInclude({}, () => attributes, () => value, undefined, undefined, undefined, ref(false))

          return () => h('div', `${validation.checkValidity()}:${validation.message}`)
        }
      })

      const html = await renderToString(createSSRApp(TestComponent))
      expect(html).toBe('<div>true:</div>')
    })
  })
})

describe('FieldValidationInclude.getConstrItem', () => {
  it('should pass the mount state and match getter and resolve dependencies lazily', () => {
    const props = {}
    const get = vi.fn()
    const isMounted = ref(false)
    const match = vi.fn()
    const description = FieldValidationInclude.getConstrItem(props, get, isMounted, match)

    expect(description.item).toBe(FieldValidationInclude)

    const [first, attributes, value, change, code, matchParameter, mounted] = description.parameters()

    expect(first).toBe(props)
    expect(matchParameter).toBe(match)
    expect(mounted).toBe(isMounted)
    expect(get).not.toHaveBeenCalled()

    attributes()
    value()
    change?.()
    code?.()
    expect(get.mock.calls).toEqual([['attributes'], ['value'], ['change'], ['code']])
    expect(FieldValidationInclude.getConstrItem(props, get, isMounted).parameters()[5]).toBeUndefined()
  })
})

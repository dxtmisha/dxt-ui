// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'

import type { FormElementItem, FormElementsData, FormElementsValues } from '../basicTypes'
import { FormElements } from '../FormElements'
import { FormElementsValue } from '../FormElementsValue'

/**
 * Helper factory creating a typed mock FormElementItem.
 *
 * Вспомогательная фабрика для создания типизированного мока FormElementItem.
 */
function createMockElement(
  overrides: Partial<FormElementItem> & { name: string }
): FormElementItem {
  const internalValue = ref<unknown>(overrides.value?.value)

  return {
    value: internalValue,
    getValue: () => internalValue.value,
    setValue: vi.fn((nextValue: unknown) => {
      internalValue.value = nextValue
    }),
    clear: vi.fn(() => {
      internalValue.value = undefined
    }),
    isChanged: () => false,
    checkValidity: () => true,
    getValidationMessage: () => '',
    toFocus: vi.fn(),
    ...overrides
  }
}

describe('FormElementsValue', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Lazy coupling and value retrieval', () => {
    it('should not invoke elements getter during construction', () => {
      const elementsGetter = vi.fn(() => new FormElements())
      const elementsValue = new FormElementsValue(elementsGetter)

      expect(elementsValue).toBeDefined()
      expect(elementsGetter).not.toHaveBeenCalled()
    })

    it('should collect values and preserve falsy boundary values (0, false, empty string) while skipping nullish', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)

      elements.register(createMockElement({ name: 'count', value: ref(0) }))
      elements.register(createMockElement({ name: 'enabled', value: ref(false) }))
      elements.register(createMockElement({ name: 'note', value: ref('') }))
      elements.register(createMockElement({ name: 'empty', value: ref(undefined) }))
      elements.register(createMockElement({ name: 'nullable', value: ref(null) }))
      elements.register(createMockElement({ name: 'vietnamese', value: ref('Nguyễn Văn A — Привет 🚀') }))

      expect(elementsValue.getValues()).toEqual({
        count: 0,
        enabled: false,
        note: '',
        vietnamese: 'Nguyễn Văn A — Привет 🚀'
      })
      expect(elementsValue.getValue('count')).toBe(0)
      expect(elementsValue.getValue('enabled')).toBe(false)
      expect(elementsValue.getValue('note')).toBe('')
      expect(elementsValue.getValue('empty')).toBeUndefined()
      expect(elementsValue.getValue('nonexistent')).toBeUndefined()
    })

    it('should return validation data keyed by name and avoid overwriting populated sibling data in radio groups', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)

      elements.register(createMockElement({
        id: 'radio-1',
        name: 'channel',
        value: ref('email'),
        data: { value: 'email', status: true }
      }))
      elements.register(createMockElement({
        id: 'radio-2',
        name: 'channel',
        value: ref(undefined),
        data: undefined
      }))
      elements.register(createMockElement({
        id: 'age-1',
        name: 'age',
        value: ref(25)
      }))
      elements.register(createMockElement({
        id: 'empty-1',
        name: 'toString',
        value: ref(undefined)
      }))

      expect(elementsValue.getData()).toEqual({
        channel: { value: 'email', status: true },
        age: { value: 25 },
        toString: { value: undefined }
      })
      expect(elementsValue.getValue('channel')).toBe('email')
    })

    it('should resolve value in getData() when data.value is undefined, preserve populated radio siblings, and guard __proto__ keys', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)

      elements.register(createMockElement({
        id: 'email-1',
        name: 'email',
        value: ref('user@example.com'),
        data: { group: 'check', status: true, value: undefined }
      }))
      elements.register(createMockElement({
        id: 'radio-1',
        name: 'channel',
        value: ref('email'),
        data: { value: 'email', status: true }
      }))
      elements.register(createMockElement({
        id: 'radio-2',
        name: 'channel',
        value: ref(undefined),
        data: { group: 'check', status: true, value: undefined }
      }))
      elements.register(createMockElement({
        id: 'proto-1',
        name: '__proto__',
        value: ref('safe-value')
      }))

      const data = elementsValue.getData()
      const values = elementsValue.getValues()

      expect(data.email).toEqual({
        group: 'check',
        status: true,
        value: 'user@example.com'
      })
      expect(data.channel).toEqual({ value: 'email', status: true })
      expect(Object.getOwnPropertyDescriptor(data, '__proto__')?.value).toEqual({ value: 'safe-value' })
      expect(Object.getPrototypeOf(data)).toBe(Object.prototype)
      expect(Object.getOwnPropertyDescriptor(values, '__proto__')?.value).toBe('safe-value')
      expect(Object.getPrototypeOf(values)).toBe(Object.prototype)
    })

    it('should resolve first non-nullish value when multiple elements share a name', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)

      elements.register(createMockElement({
        id: 'radio-1',
        name: 'plan',
        value: ref(undefined)
      }))
      elements.register(createMockElement({
        id: 'radio-2',
        name: 'plan',
        value: ref('pro')
      }))

      expect(elementsValue.getValue('plan')).toBe('pro')
    })

    it('should prioritize falsy data.value (0, false, empty string) over getValue() fallback and isolate instances', () => {
      const elementsA = new FormElements()
      const elementsB = new FormElements()
      const elementsValueA = new FormElementsValue(() => elementsA)
      const elementsValueB = new FormElementsValue(() => elementsB)

      elementsA.register(createMockElement({
        name: 'count',
        value: ref(99),
        data: { value: 0, status: true }
      }))
      elementsA.register(createMockElement({
        name: 'active',
        value: ref(true),
        data: { value: false, status: true }
      }))
      elementsA.register(createMockElement({
        name: 'label',
        value: ref('fallback'),
        data: { value: '', status: true }
      }))

      expect(elementsValueA.getValues()).toEqual({
        count: 0,
        active: false,
        label: ''
      })
      expect(elementsValueA.getValue('count')).toBe(0)
      expect(elementsValueA.getValue('active')).toBe(false)
      expect(elementsValueA.getValue('label')).toBe('')
      expect(elementsValueB.getValues()).toEqual({})
    })

    it('should preserve public method return types', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)

      expectTypeOf(elementsValue.getData()).toEqualTypeOf<FormElementsData>()
      expectTypeOf(elementsValue.getValues()).toEqualTypeOf<FormElementsValues>()
    })
  })

  describe('Value assignment, bulk updates, and reset', () => {
    it('should set single and multiple values and fall back to value ref when setValue is absent', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)
      const setUsernameMock = vi.fn()
      const refOnlyValue = ref<unknown>('initial')

      elements.register(createMockElement({
        name: 'username',
        value: ref('admin'),
        setValue: setUsernameMock
      }))
      elements.register({
        name: 'refOnly',
        value: refOnlyValue,
        getValue: () => refOnlyValue.value,
        setValue: undefined as unknown as (value: unknown) => void,
        clear: vi.fn(),
        isChanged: () => false,
        checkValidity: () => true,
        getValidationMessage: () => '',
        toFocus: vi.fn()
      })

      elementsValue.set('username', 'superadmin')
      expect(setUsernameMock).toHaveBeenCalledWith('superadmin')

      elementsValue.setValues({
        username: 'guest',
        refOnly: 'updated-via-ref'
      })

      expect(setUsernameMock).toHaveBeenCalledWith('guest')
      expect(refOnlyValue.value).toBe('updated-via-ref')
    })

    it('should set all values and clear omitted fields via setValuesAll without unnecessary writes on unchanged values', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)
      const setUsernameMock = vi.fn()
      const setCountMock = vi.fn()
      const clearAgeMock = vi.fn()
      const setFallbackMock = vi.fn()

      elements.register(createMockElement({
        name: 'username',
        value: ref('admin'),
        getValue: () => 'admin',
        setValue: setUsernameMock
      }))
      elements.register(createMockElement({
        name: 'count',
        value: ref(0),
        getValue: () => 0,
        setValue: setCountMock
      }))
      elements.register(createMockElement({
        name: 'age',
        value: ref(25),
        getValue: () => 25,
        clear: clearAgeMock
      }))
      elements.register({
        name: 'bio',
        value: ref('text'),
        getValue: () => 'text',
        setValue: setFallbackMock,
        clear: undefined as unknown as () => void,
        isChanged: () => false,
        checkValidity: () => true,
        getValidationMessage: () => '',
        toFocus: vi.fn()
      })

      elementsValue.setValuesAll({
        username: 'new_user',
        count: 0
      })

      expect(setUsernameMock).toHaveBeenCalledWith('new_user')
      expect(setCountMock).not.toHaveBeenCalled()
      expect(clearAgeMock).toHaveBeenCalledTimes(1)
      expect(setFallbackMock).toHaveBeenCalledWith(undefined)
    })

    it('should reset elements with or without initial values', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)
      const setUsernameMock = vi.fn()
      const clearAgeMock = vi.fn()

      elements.register(createMockElement({
        name: 'username',
        value: ref('modified'),
        getValue: () => 'modified',
        setValue: setUsernameMock
      }))
      elements.register(createMockElement({
        name: 'age',
        value: ref(99),
        getValue: () => 99,
        clear: clearAgeMock
      }))

      elementsValue.reset({ username: 'original_user' })
      expect(setUsernameMock).toHaveBeenCalledWith('original_user')
      expect(clearAgeMock).toHaveBeenCalledTimes(1)

      elementsValue.reset()
      expect(clearAgeMock).toHaveBeenCalledTimes(2)
    })

    it('should not inherit Object.prototype properties as field values in setValuesAll() or mutate input objects', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)
      const currentToString = ref<unknown>('custom')
      const setToStringMock = vi.fn((nextValue: unknown) => {
        currentToString.value = nextValue
      })
      const clearToStringMock = vi.fn(() => {
        currentToString.value = undefined
      })

      elements.register(createMockElement({
        name: 'toString',
        value: currentToString,
        getValue: () => currentToString.value,
        setValue: setToStringMock,
        clear: clearToStringMock
      }))

      const inputValues: FormElementsValues = { other: 'val' }
      const snapshot = { ...inputValues }

      const chainResult = elementsValue
        .set('other', 'a')
        .setValues(inputValues)
        .setValuesAll({})
        .reset()

      expect(chainResult).toBe(elementsValue)
      expect(inputValues).toEqual(snapshot)
      expect(setToStringMock).not.toHaveBeenCalledWith(Object.prototype.toString)
      expect(clearToStringMock).toHaveBeenCalledTimes(1)
      expect(currentToString.value).toBeUndefined()
    })
  })

  describe('Validation data updates and sibling clearing', () => {
    it('should update validation data and clear siblings with the same name', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)
      const setRadio1Mock = vi.fn()

      const radio1 = createMockElement({
        id: 'radio-1',
        name: 'notification',
        value: ref('email'),
        setValue: setRadio1Mock,
        data: { value: 'email', status: true }
      })
      const radio2 = createMockElement({
        id: 'radio-2',
        name: 'notification',
        value: ref(undefined),
        data: undefined
      })

      elements.register(radio1)
      elements.register(radio2)

      expect(elements.isError()).toBe(false)

      elementsValue.updateData('radio-2', {
        value: 'sms',
        status: false,
        validationMessage: 'SMS unavailable'
      })

      expect(radio1.data).toBeUndefined()
      expect(setRadio1Mock).toHaveBeenCalledWith(undefined)
      expect(radio2.data).toEqual({
        value: 'sms',
        status: false,
        validationMessage: 'SMS unavailable'
      })
      expect(elements.isError()).toBe(true)
    })

    it('should clear elements by name with or without exclude id, including elements without id', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)
      const setNoIdMock = vi.fn()
      const setWithIdMock = vi.fn()

      const noIdElement = createMockElement({
        name: 'choice',
        setValue: setNoIdMock,
        data: { value: 'a', status: true }
      })
      const withIdElement = createMockElement({
        id: 'choice-2',
        name: 'choice',
        setValue: setWithIdMock,
        data: { value: 'b', status: true }
      })

      elements.register(noIdElement)
      elements.register(withIdElement)

      elementsValue.clearByName('choice', 'choice-2')
      expect(noIdElement.data).toBeUndefined()
      expect(setNoIdMock).toHaveBeenCalledWith(undefined)
      expect(withIdElement.data).toEqual({ value: 'b', status: true })
      expect(setWithIdMock).not.toHaveBeenCalled()

      elementsValue.clearByName('choice')
      expect(withIdElement.data).toBeUndefined()
      expect(setWithIdMock).toHaveBeenCalledWith(undefined)
    })

    it('should invalidate stale cached validation data when element value is updated via set() or clear()', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)
      const field = createMockElement({
        id: 'user-1',
        name: 'username',
        value: ref('')
      })

      elements.register(field)
      elementsValue.updateData('user-1', {
        value: '',
        status: false,
        validationMessage: 'Required'
      })

      expect(elements.isError()).toBe(true)
      expect(elementsValue.getValue('username')).toBe('')

      elementsValue.set('username', 'alice')
      expect(field.data).toBeUndefined()
      expect(elementsValue.getValue('username')).toBe('alice')
      expect(elements.isError()).toBe(false)

      elementsValue.updateData('user-1', {
        value: 'alice',
        status: false,
        validationMessage: 'Taken'
      })
      elementsValue.setValuesAll({})
      expect(field.data).toBeUndefined()
      expect(elementsValue.getValues()).toEqual({})

      // Also clears stale validation error when current value is already undefined
      const emptyRequiredField = createMockElement({
        id: 'req-1',
        name: 'requiredChoice',
        value: ref(undefined)
      })
      elements.register(emptyRequiredField)
      elementsValue.updateData('req-1', {
        value: undefined,
        status: false,
        validationMessage: 'Required'
      })

      expect(elements.isError()).toBe(true)
      elementsValue.reset()
      expect(emptyRequiredField.data).toBeUndefined()
      expect(elements.isError()).toBe(false)
    })

    it('should safely ignore updateData for non-existent id', () => {
      const elements = new FormElements()
      const elementsValue = new FormElementsValue(() => elements)

      expect(() => {
        elementsValue.updateData('nonexistent', { value: 'test', status: false })
      }).not.toThrow()
      expect(elementsValue.getData()).toEqual({})
    })
  })
})

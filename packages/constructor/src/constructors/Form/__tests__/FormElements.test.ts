// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, ref, watch, type ShallowRef } from 'vue'

import type { FormElementItem } from '../basicTypes'
import { FormElements } from '../FormElements'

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

describe('FormElements', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Registration, lookup, and deduplication', () => {
    it('should register child elements, prevent duplicate references without mutating array ref, and return reactive list via get()', () => {
      const elements = new FormElements()
      const emailField = createMockElement({
        id: 'email-1',
        name: 'email',
        value: ref('test@example.com'),
        data: {
          value: 'test@example.com',
          valueInput: 'test@example.com',
          status: true,
          detail: { customProperty: 'example' }
        }
      })

      expect(elements.get().value).toHaveLength(0)

      elements.register(emailField)
      const snapshotAfterFirst = elements.get().value

      elements.register(emailField)

      expect(elements.get().value).toBe(snapshotAfterFirst)
      expect(elements.get().value).toHaveLength(1)
      expect(elements.get().value[0]).toBe(emailField)
      expect(elements.get().value[0].data?.detail).toEqual({ customProperty: 'example' })
    })

    it('should replace existing descriptor when registering a new object with the same id while allowing multiple elements without id', () => {
      const elements = new FormElements()
      const firstVersion = createMockElement({ id: 'field-1', name: 'username', value: ref('old') })
      const secondVersion = createMockElement({ id: 'field-1', name: 'username', value: ref('new') })
      const anonymousA = createMockElement({ name: 'noteA' })
      const anonymousB = createMockElement({ name: 'noteB' })

      elements.register(firstVersion)
      elements.register(anonymousA)
      elements.register(anonymousB)
      elements.register(secondVersion)

      expect(elements.get().value).toHaveLength(3)
      expect(elements.get().value[0]).toBe(secondVersion)
      expect(elements.getById('field-1')).toBe(secondVersion)
      expect(elements.get().value[1]).toBe(anonymousA)
      expect(elements.get().value[2]).toBe(anonymousB)
    })

    it('should find registered child element by id via getById(), including Unicode and empty-string boundary ids', () => {
      const elements = new FormElements()
      const firstField = createMockElement({ id: 'field-1', name: 'first' })
      const unicodeField = createMockElement({ id: 'поле-tiếng-Việt-🚀', name: 'unicode' })
      const emptyIdField = createMockElement({ id: '', name: 'emptyId' })

      elements.register(firstField)
      elements.register(unicodeField)
      elements.register(emptyIdField)

      expect(elements.getById('field-1')).toBe(firstField)
      expect(elements.getById('поле-tiếng-Việt-🚀')).toBe(unicodeField)
      expect(elements.getById('')).toBe(emptyIdField)
      expect(elements.getById('missing')).toBeUndefined()
    })

    it('should unregister child element by id while preserving other elements and avoiding redundant updates on empty or unknown id', () => {
      const elements = new FormElements()
      const emptySnapshot = elements.get().value

      elements.unregister('missing-on-empty')
      expect(elements.get().value).toBe(emptySnapshot)

      const firstRadio = createMockElement({ id: 'radio-1', name: 'channel', value: ref('email') })
      const secondRadio = createMockElement({ id: 'radio-2', name: 'channel', value: ref('sms') })

      elements.register(firstRadio)
      elements.register(secondRadio)

      const snapshotBeforeUnknown = elements.get().value
      elements.unregister('missing-id')
      expect(elements.get().value).toBe(snapshotBeforeUnknown)
      expect(elements.get().value).toHaveLength(2)

      elements.unregister('radio-1')
      expect(elements.get().value).toHaveLength(1)
      expect(elements.get().value[0]).toBe(secondRadio)
      expect(elements.getById('radio-1')).toBeUndefined()
    })
  })

  describe('Reactivity, isolation, and public return types', () => {
    it('should trigger shallowRef watchers only on actual list mutations and isolate separate instances', async () => {
      const elementsA = new FormElements()
      const elementsB = new FormElements()
      const onListChange = vi.fn()
      const scope = effectScope()

      scope.run(() => {
        watch(elementsA.get(), onListChange)
      })

      const field = createMockElement({ id: 'a-1', name: 'username' })

      elementsA.register(field)
      await nextTick()
      expect(onListChange).toHaveBeenCalledTimes(1)

      elementsA.register(field)
      await nextTick()
      expect(onListChange).toHaveBeenCalledTimes(1)

      elementsA.unregister('nonexistent')
      await nextTick()
      expect(onListChange).toHaveBeenCalledTimes(1)

      elementsA.unregister('a-1')
      await nextTick()
      expect(onListChange).toHaveBeenCalledTimes(2)

      scope.stop()

      expect(elementsA.get().value).toHaveLength(0)
      expect(elementsB.get().value).toHaveLength(0)

      expectTypeOf(elementsA.get()).toEqualTypeOf<ShallowRef<FormElementItem[]>>()
      expectTypeOf(elementsA.getById('a-1')).toEqualTypeOf<FormElementItem | undefined>()
      expectTypeOf(elementsA.isError()).toEqualTypeOf<boolean>()
    })
  })

  describe('Validation error detection', () => {
    it('should detect errors from checkValidity() returning false and clear error once element unregisters', () => {
      const elements = new FormElements()

      expect(elements.isError()).toBe(false)

      elements.register(createMockElement({
        id: 'email-1',
        name: 'email',
        checkValidity: () => false
      }))

      expect(elements.isError()).toBe(true)

      elements.unregister('email-1')
      expect(elements.isError()).toBe(false)
    })

    it('should detect errors when element.data.status is false and handle missing checkValidity gracefully', () => {
      const elements = new FormElements()

      elements.register({
        id: 'no-check-ok',
        name: 'optional',
        value: ref('ok'),
        getValue: () => 'ok',
        setValue: vi.fn(),
        clear: vi.fn(),
        isChanged: () => false,
        checkValidity: undefined as unknown as () => boolean,
        getValidationMessage: () => '',
        toFocus: vi.fn()
      })

      expect(elements.isError()).toBe(false)

      elements.register(createMockElement({
        id: 'phone-1',
        name: 'phone',
        checkValidity: () => true,
        data: { value: '', status: false, validationMessage: 'Phone required' }
      }))

      expect(elements.isError()).toBe(true)
    })

    it('should notify watchers on shallow item ref when trigger() is called', async () => {
      const elements = new FormElements()
      const onChange = vi.fn()
      const scope = effectScope()

      scope.run(() => {
        watch(() => elements.item.value, onChange, { deep: true })
      })

      elements.register(createMockElement({ id: 'field-1', name: 'field' }))
      await nextTick()
      expect(onChange).toHaveBeenCalledTimes(1)

      expect(elements.trigger()).toBe(elements)
      await nextTick()
      expect(onChange).toHaveBeenCalledTimes(2)

      scope.stop()
    })
  })
})

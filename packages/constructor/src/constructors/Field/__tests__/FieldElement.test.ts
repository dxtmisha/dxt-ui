// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import { FieldElement } from '../FieldElement'

describe('FieldElement', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    cleanups.splice(0).reverse().forEach(stop => stop())
  })

  describe('Standard functional requirements (Happy path & Lifecycle)', () => {
    it('should initialize, resolve inputElement on mount, react to element ref changes, and clean up on unmount', async () => {
      const mockInput = document.createElement('input')
      mockInput.setAttribute('data-length', '10')
      const mockContainer = document.createElement('div')
      mockContainer.appendChild(mockInput)

      const containerRef = ref<HTMLDivElement | undefined>(mockContainer)
      const scope = effectScope()
      let fieldElement!: FieldElement

      scope.run(() => {
        fieldElement = new FieldElement({}, containerRef)
      })
      cleanups.push(() => scope.stop())

      expect(fieldElement.inputElement.value).toBeUndefined()
      expectTypeOf(fieldElement.id).toEqualTypeOf<string>()
      expectTypeOf(fieldElement.forId).toEqualTypeOf<string | undefined>()
      expectTypeOf(fieldElement.labelTag).toEqualTypeOf<'label' | 'span'>()
      expectTypeOf(fieldElement.tag).toEqualTypeOf<'div'>()

      scope.run(() => {
        fieldElement.onMounted()
      })
      await nextTick()
      expect(fieldElement.inputElement.value).toBe(mockInput)

      const nextInput = document.createElement('input')
      nextInput.setAttribute('data-length', '20')
      const nextContainer = document.createElement('div')
      nextContainer.appendChild(nextInput)

      containerRef.value = nextContainer
      await nextTick()
      expect(fieldElement.inputElement.value).toBe(nextInput)

      containerRef.value = undefined
      await nextTick()
      expect(fieldElement.inputElement.value).toBeUndefined()

      fieldElement.stopWatch()
      containerRef.value = mockContainer
      await nextTick()
      expect(fieldElement.inputElement.value).toBeUndefined()
    })

    it('should skip deferred nextTick update if unmounted before nextTick resolves', async () => {
      const mockInput = document.createElement('input')
      mockInput.setAttribute('data-length', '5')
      const mockContainer = document.createElement('div')
      mockContainer.appendChild(mockInput)

      const fieldElement = new FieldElement({}, ref(mockContainer))
      fieldElement.onMounted()
      fieldElement.stopAll()

      await nextTick()
      expect(fieldElement.inputElement.value).toBeUndefined()
    })

    it('should return correct tags, forId, and static isClassic evaluation', () => {
      expect(FieldElement.isClassic()).toBe(false)
      expect(FieldElement.isClassic({ classic: true })).toBe(true)
      expect(FieldElement.isClassic({ classic: true, outlined: true })).toBe(false)
      expect(FieldElement.isClassic({ classic: true, filled: true })).toBe(false)
      expect(FieldElement.isClassic({ classic: true, boxed: true })).toBe(false)
      expect(FieldElement.isClassic({ classic: true, basic: true })).toBe(false)
      expect(FieldElement.isClassic({ classic: true, tonal: true })).toBe(false)

      const classicField = new FieldElement({ classic: true, label: 'Name' }, ref(undefined))
      expect(classicField.tag).toBe('div')
      expect(classicField.labelTag).toBe('span')
      expect(classicField.forId).toBeUndefined()

      const nonClassicField = new FieldElement({ classic: false, label: 'Name' }, ref(undefined))
      expect(nonClassicField.tag).toBe('div')
      expect(nonClassicField.labelTag).toBe('label')
      expect(nonClassicField.forId).toBe(nonClassicField.id)

      expect(new FieldElement({ classic: false, label: 0 }, ref(undefined)).labelTag).toBe('label')
      expect(new FieldElement({ classic: false, label: '0' }, ref(undefined)).labelTag).toBe('label')
      expect(new FieldElement({ classic: false, label: '' }, ref(undefined)).labelTag).toBe('span')
      expect(new FieldElement({ classic: false, label: '   ' }, ref(undefined)).labelTag).toBe('span')
      expect(new FieldElement({ classic: false }, ref(undefined)).labelTag).toBe('span')
    })
  })

  describe('Boundary values, zero/falsy traps, and message precedence', () => {
    it('should preserve numeric 0, string "0", and positive numeric IDs while falling back on empty/whitespace/NaN', () => {
      const firstDefault = new FieldElement({}, ref(undefined))
      const secondDefault = new FieldElement({}, ref(undefined))
      expect(firstDefault.id).toBeTruthy()
      expect(firstDefault.id).not.toBe(secondDefault.id)

      expect(new FieldElement({ id: 0 }, ref(undefined)).id).toBe('0')
      expect(new FieldElement({ id: '0' }, ref(undefined)).id).toBe('0')
      expect(new FieldElement({ id: 42 }, ref(undefined)).id).toBe('42')
      expect(new FieldElement({ id: 'my-custom-id' }, ref(undefined)).id).toBe('my-custom-id')

      const emptyId = new FieldElement({ id: '' }, ref(undefined))
      expect(emptyId.id).toBeTruthy()
      expect(emptyId.id).not.toBe('')

      const whitespaceId = new FieldElement({ id: '   ' }, ref(undefined))
      expect(whitespaceId.id).toBeTruthy()
      expect(whitespaceId.id.trim()).not.toBe('')

      const nanId = new FieldElement({ id: Number.NaN }, ref(undefined))
      expect(nanId.id).toBeTruthy()
      expect(nanId.id).not.toBe('NaN')
    })

    it('should return correct validation eligibility across disabled, readonly, whitespace, "0", and forceShowMessage states', () => {
      expect(new FieldElement({}, ref(undefined)).isValidation()).toBe(false)
      expect(new FieldElement({ validationMessage: '   ' }, ref(undefined)).isValidation()).toBe(false)
      expect(new FieldElement({ validationMessage: '0' }, ref(undefined)).isValidation()).toBe(true)
      expect(new FieldElement({ validationMessage: 'Error', disabled: true }, ref(undefined)).isValidation()).toBe(false)
      expect(new FieldElement({ validationMessage: 'Error', readonly: true }, ref(undefined)).isValidation()).toBe(false)
      expect(new FieldElement({ validationMessage: 'Error' }, ref(undefined)).isValidation()).toBe(true)
      expect(new FieldElement({ validationMessage: 'Error', disabled: true, forceShowMessage: true }, ref(undefined)).isValidation()).toBe(true)
      expect(new FieldElement({ validationMessage: 'Error', readonly: true, forceShowMessage: true }, ref(undefined)).isValidation()).toBe(true)
    })

    it('should return correct warning eligibility with validation precedence and "0" warningMessage support', () => {
      expect(new FieldElement({}, ref(undefined)).isWarning()).toBe(false)
      expect(new FieldElement({ warningMessage: '   ' }, ref(undefined)).isWarning()).toBe(false)
      expect(new FieldElement({ warningMessage: '0' }, ref(undefined)).isWarning()).toBe(true)
      expect(new FieldElement({ warning: true }, ref(undefined)).isWarning()).toBe(true)
      expect(new FieldElement({ warningMessage: 'Warn' }, ref(undefined)).isWarning()).toBe(true)
      expect(new FieldElement({ warning: true, disabled: true }, ref(undefined)).isWarning()).toBe(false)
      expect(new FieldElement({ warning: true, readonly: true }, ref(undefined)).isWarning()).toBe(false)
      expect(new FieldElement({ warningMessage: 'Warn', readonly: true, forceShowMessage: true }, ref(undefined)).isWarning()).toBe(true)
      expect(new FieldElement({ warning: true, warningMessage: 'Warn', validationMessage: '   ' }, ref(undefined)).isWarning()).toBe(true)
      expect(new FieldElement({ warning: true, warningMessage: 'Warn', validationMessage: 'Error' }, ref(undefined)).isWarning()).toBe(false)
      expect(new FieldElement({ warning: true, validationMessage: '0' }, ref(undefined)).isWarning()).toBe(false)
    })
  })
})

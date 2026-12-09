// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, type ComputedRef, effectScope, nextTick, type Ref, watch } from 'vue'
import type { ModelInclude } from '../../../classes/ModelInclude'
import { MotionAxisSelected } from '../MotionAxisSelected'
import type { MotionAxisSelectedValue } from '../basicTypes'

describe('MotionAxisSelected', () => {
  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should initialize from selected prop and evaluate is() accurately', () => {
      const selected = new MotionAxisSelected({ selected: 'slide-1' })

      expect(selected.item.value).toBe('slide-1')
      expect(selected.is('slide-1')).toBe(true)
      expect(selected.is('slide-2')).toBe(false)
      expect(selected.is(undefined)).toBe(false)
      expect(selected.is()).toBe(false)
    })

    it('should initialize from modelSelected prop and prioritize modelSelected over selected', () => {
      const modelOnly = new MotionAxisSelected({ modelSelected: 'model-slide' })
      expect(modelOnly.item.value).toBe('model-slide')
      expect(modelOnly.is('model-slide')).toBe(true)

      const bothProvided = new MotionAxisSelected({
        modelSelected: 'model-slide',
        selected: 'selected-slide'
      })
      expect(bothProvided.item.value).toBe('model-slide')
      expect(bothProvided.is('model-slide')).toBe(true)
      expect(bothProvided.is('selected-slide')).toBe(false)

      const undefinedModel = new MotionAxisSelected({
        modelSelected: undefined,
        selected: 'fallback-slide'
      })
      expect(undefinedModel.item.value).toBe('fallback-slide')
      expect(undefinedModel.is('fallback-slide')).toBe(true)
    })

    it('should update item value, support method chaining, and trigger Vue reactivity', async () => {
      const scope = effectScope()
      const selected = new MotionAxisSelected({ selected: 'slide-1' })
      const observed: MotionAxisSelectedValue[] = []

      let currentLabel: ComputedRef<string> | undefined

      scope.run(() => {
        currentLabel = computed(() => selected.item.value ?? 'none')
        watch(selected.item, (value) => {
          observed.push(value)
        })
      })

      expect(currentLabel?.value).toBe('slide-1')

      const returned = selected.set('slide-2')
      expect(returned).toBe(selected)
      expect(selected.item.value).toBe('slide-2')
      expect(selected.is('slide-2')).toBe(true)
      expect(currentLabel?.value).toBe('slide-2')

      await nextTick()
      expect(observed).toEqual(['slide-2'])

      selected.set('slide-3').set()
      expect(selected.item.value).toBeUndefined()
      expect(selected.is()).toBe(true)
      expect(currentLabel?.value).toBe('none')

      await nextTick()
      expect(observed).toEqual(['slide-2', undefined])

      scope.stop()
    })

    it('should preserve exact TypeScript contracts for item, is(), and set()', () => {
      const selected = new MotionAxisSelected({ selected: 'slide-1' })

      expectTypeOf(selected.item).toEqualTypeOf<Ref<MotionAxisSelectedValue>>()
      expectTypeOf(selected.is).toEqualTypeOf<(selected?: MotionAxisSelectedValue) => boolean>()
      expectTypeOf(selected.set).toEqualTypeOf<(selected?: MotionAxisSelectedValue) => MotionAxisSelected>()
    })

    it('should lazily emit model updates only when set() changes the value', () => {
      const emit = vi.fn()
      const mockModel = { emit } as unknown as ModelInclude<MotionAxisSelectedValue>
      const modelGetter = vi.fn(() => mockModel)

      const selected = new MotionAxisSelected({ selected: 'slide-1' }, modelGetter)
      expect(modelGetter).not.toHaveBeenCalled()

      // Setting the same value must not call model getter or emit
      selected.set('slide-1')
      expect(modelGetter).not.toHaveBeenCalled()
      expect(emit).not.toHaveBeenCalled()

      // Changing to a new value invokes lazy model getter and emits once
      selected.set('slide-2')
      expect(modelGetter).toHaveBeenCalledTimes(1)
      expect(emit).toHaveBeenCalledWith('slide-2')

      // Resetting to undefined also emits
      selected.set()
      expect(emit).toHaveBeenCalledWith(undefined)
    })
  })

  describe('Boundary values, falsy traps, and instance isolation', () => {
    it('should treat empty string, zero string, and whitespace as valid slide identifiers', () => {
      const emptySelected = new MotionAxisSelected({})
      expect(emptySelected.item.value).toBeUndefined()
      expect(emptySelected.is(undefined)).toBe(true)
      expect(emptySelected.is()).toBe(true)
      expect(emptySelected.is('')).toBe(false)

      const emptyStringModel = new MotionAxisSelected({
        modelSelected: '',
        selected: 'slide-1'
      })
      expect(emptyStringModel.item.value).toBe('')
      expect(emptyStringModel.is('')).toBe(true)
      expect(emptyStringModel.is('slide-1')).toBe(false)
      expect(emptyStringModel.is(undefined)).toBe(false)

      const zeroStringSelected = new MotionAxisSelected({ selected: '0' })
      expect(zeroStringSelected.is('0')).toBe(true)
      expect(zeroStringSelected.is('')).toBe(false)

      const whitespaceSelected = new MotionAxisSelected({ selected: '   ' })
      expect(whitespaceSelected.is('   ')).toBe(true)
      expect(whitespaceSelected.is('')).toBe(false)
    })

    it('should handle set(undefined) and omitted set() cleanly without mutating caller props', () => {
      const frozenProps = Object.freeze({
        modelSelected: 'initial-model',
        selected: 'initial-selected'
      })
      const selected = new MotionAxisSelected(frozenProps)

      expect(() => selected.set('next-slide')).not.toThrow()
      expect(frozenProps.modelSelected).toBe('initial-model')
      expect(frozenProps.selected).toBe('initial-selected')

      selected.set(undefined)
      expect(selected.item.value).toBeUndefined()
      expect(selected.is(undefined)).toBe(true)

      selected.set('restored').set()
      expect(selected.item.value).toBeUndefined()
      expect(selected.is()).toBe(true)
    })

    it('should keep state completely isolated between separate instances', () => {
      const firstSelected = new MotionAxisSelected({ selected: 'first' })
      const secondSelected = new MotionAxisSelected({ modelSelected: 'second' })

      firstSelected.set('updated-first')

      expect(firstSelected.item.value).toBe('updated-first')
      expect(secondSelected.item.value).toBe('second')
      expect(secondSelected.is('updated-first')).toBe(false)
    })
  })

  describe('Multilingual and Unicode slide identifiers', () => {
    it.each([
      'Слайд-1',
      'tiếng-Việt-Nguyễn',
      'スライド-日本語',
      '🚀-slide-👨‍👩‍👧‍👦'
    ])('should match and update Unicode slide key %s accurately', (unicodeKey) => {
      const selected = new MotionAxisSelected({ modelSelected: unicodeKey })

      expect(selected.item.value).toBe(unicodeKey)
      expect(selected.is(unicodeKey)).toBe(true)

      selected.set(`next-${unicodeKey}`)
      expect(selected.is(`next-${unicodeKey}`)).toBe(true)
    })
  })
})

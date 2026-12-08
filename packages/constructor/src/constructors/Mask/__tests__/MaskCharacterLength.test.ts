import { describe, it, expect, expectTypeOf, beforeEach } from 'vitest'
import { computed, type ComputedRef, effectScope } from 'vue'
import { MaskCharacterLength } from '../MaskCharacterLength'

describe('MaskCharacterLength', () => {
  let characterLength: MaskCharacterLength

  beforeEach(() => {
    characterLength = new MaskCharacterLength()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should initialize with length 0 and is() false', () => {
      expect(characterLength.get()).toBe(0)
      expect(characterLength.is()).toBe(false)
    })

    it('should set new length and update is() accordingly', () => {
      characterLength.set(5)
      expect(characterLength.get()).toBe(5)
      expect(characterLength.is()).toBe(true)

      characterLength.set(0)
      expect(characterLength.get()).toBe(0)
      expect(characterLength.is()).toBe(false)
    })

    it('should return the current instance for fluent chaining on set()', () => {
      const chainedInstance = characterLength.set(3).set(10)

      expect(chainedInstance).toBe(characterLength)
      expect(characterLength.get()).toBe(10)
      expect(characterLength.is()).toBe(true)
    })

    it('should preserve exact return types across public API', () => {
      expectTypeOf(characterLength.is()).toEqualTypeOf<boolean>()
      expectTypeOf(characterLength.get()).toEqualTypeOf<number>()
      expectTypeOf(characterLength.set(1)).toEqualTypeOf<MaskCharacterLength>()
    })
  })

  describe('Reactivity and Vue computed tracking', () => {
    it('should trigger reactive computed updates on set() and stop cleanly on scope disposal', () => {
      const scope = effectScope()
      let hasCharacters!: ComputedRef<boolean>
      let currentLength!: ComputedRef<number>

      scope.run(() => {
        hasCharacters = computed(() => characterLength.is())
        currentLength = computed(() => characterLength.get())
      })

      expect(hasCharacters.value).toBe(false)
      expect(currentLength.value).toBe(0)

      characterLength.set(1)
      expect(hasCharacters.value).toBe(true)
      expect(currentLength.value).toBe(1)

      characterLength.set(4)
      expect(hasCharacters.value).toBe(true)
      expect(currentLength.value).toBe(4)

      characterLength.set(0)
      expect(hasCharacters.value).toBe(false)
      expect(currentLength.value).toBe(0)

      scope.stop()
    })
  })

  describe('Boundary values and numeric thresholds', () => {
    it('should switch is() at exact 0 -> 1 threshold and handle large integers', () => {
      characterLength.set(0)
      expect(characterLength.is()).toBe(false)

      characterLength.set(1)
      expect(characterLength.is()).toBe(true)
      expect(characterLength.get()).toBe(1)

      characterLength.set(Number.MAX_SAFE_INTEGER)
      expect(characterLength.is()).toBe(true)
      expect(characterLength.get()).toBe(Number.MAX_SAFE_INTEGER)
    })

    it('should return is() false for negative values and NaN without crashing', () => {
      characterLength.set(-1)
      expect(characterLength.get()).toBe(-1)
      expect(characterLength.is()).toBe(false)

      characterLength.set(Number.NaN)
      expect(Number.isNaN(characterLength.get())).toBe(true)
      expect(characterLength.is()).toBe(false)
    })

    it('should handle repeated idempotent updates cleanly', () => {
      characterLength.set(2).set(2).set(2)
      expect(characterLength.get()).toBe(2)
      expect(characterLength.is()).toBe(true)
    })
  })

  describe('Instance isolation', () => {
    it('should maintain completely isolated reactive state across separate instances', () => {
      const firstLength = new MaskCharacterLength()
      const secondLength = new MaskCharacterLength()

      firstLength.set(7)

      expect(firstLength.get()).toBe(7)
      expect(firstLength.is()).toBe(true)

      expect(secondLength.get()).toBe(0)
      expect(secondLength.is()).toBe(false)
    })
  })
})

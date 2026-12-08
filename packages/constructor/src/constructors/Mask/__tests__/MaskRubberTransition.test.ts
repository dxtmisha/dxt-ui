import { describe, it, expect, expectTypeOf, beforeEach } from 'vitest'
import { computed, type ComputedRef, effectScope } from 'vue'
import { MaskRubberTransition } from '../MaskRubberTransition'

describe('MaskRubberTransition', () => {
  let transition: MaskRubberTransition

  beforeEach(() => {
    transition = new MaskRubberTransition()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should initialize with empty transition symbol', () => {
      expect(transition.is()).toBe(false)
      expect(transition.item.value).toBe('')
      expect(transition.isChar('n')).toBe(false)
    })

    it('should preserve exact return types across public API', () => {
      expectTypeOf(transition.item.value).toEqualTypeOf<string>()
      expectTypeOf(transition.is()).toEqualTypeOf<boolean>()
      expectTypeOf(transition.isChar('n')).toEqualTypeOf<boolean>()
      expectTypeOf(transition.set('n')).toEqualTypeOf<MaskRubberTransition>()
      expectTypeOf(transition.reset()).toEqualTypeOf<MaskRubberTransition>()
    })

    it('should set, overwrite, and match transition symbols with fluent chaining', () => {
      const chained = transition.set('n')

      expect(chained).toBe(transition)
      expect(transition.is()).toBe(true)
      expect(transition.item.value).toBe('n')
      expect(transition.isChar('n')).toBe(true)
      expect(transition.isChar('f')).toBe(false)

      transition.set('f')
      expect(transition.item.value).toBe('f')
      expect(transition.isChar('n')).toBe(false)
      expect(transition.isChar('f')).toBe(true)
    })

    it('should reset transition symbol to empty and support chaining', () => {
      transition.set('.')

      const chained = transition.reset()
      expect(chained).toBe(transition)
      expect(transition.is()).toBe(false)
      expect(transition.item.value).toBe('')
      expect(transition.isChar('.')).toBe(false)
    })
  })

  describe('Reactivity and Vue computed tracking', () => {
    it('should trigger computed updates on set() and reset()', () => {
      const scope = effectScope()
      let isActive!: ComputedRef<boolean>
      let matchesGroup!: ComputedRef<boolean>

      scope.run(() => {
        isActive = computed(() => transition.is())
        matchesGroup = computed(() => transition.isChar('n'))
      })

      expect(isActive.value).toBe(false)
      expect(matchesGroup.value).toBe(false)

      transition.set('n')
      expect(isActive.value).toBe(true)
      expect(matchesGroup.value).toBe(true)

      transition.set('f')
      expect(isActive.value).toBe(true)
      expect(matchesGroup.value).toBe(false)

      transition.reset()
      expect(isActive.value).toBe(false)
      expect(matchesGroup.value).toBe(false)

      scope.stop()
    })
  })

  describe('Boundary values, Unicode inputs, and idempotency', () => {
    it('should treat "0", whitespace, and Unicode/Emoji as active transition symbols', () => {
      const symbols = ['0', ' ', '\t', 'Й', 'ế', '🚀']

      for (const symbol of symbols) {
        transition.set(symbol)
        expect(transition.is()).toBe(true)
        expect(transition.isChar(symbol)).toBe(true)
      }
    })

    it('should treat set("") equivalently to reset() and handle repeated reset() calls', () => {
      expect(transition.isChar('')).toBe(true)

      transition.set('n').set('')
      expect(transition.is()).toBe(false)
      expect(transition.item.value).toBe('')

      expect(transition.reset().reset()).toBe(transition)
      expect(transition.is()).toBe(false)
    })
  })

  describe('Instance isolation', () => {
    it('should isolate state completely between separate instances', () => {
      const firstTransition = new MaskRubberTransition()
      const secondTransition = new MaskRubberTransition()

      firstTransition.set('n')

      expect(firstTransition.is()).toBe(true)
      expect(firstTransition.isChar('n')).toBe(true)

      expect(secondTransition.is()).toBe(false)
      expect(secondTransition.isChar('n')).toBe(false)
    })
  })
})

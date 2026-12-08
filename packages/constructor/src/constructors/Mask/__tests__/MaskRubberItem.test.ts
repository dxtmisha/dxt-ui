import { describe, it, expect, expectTypeOf, beforeEach } from 'vitest'
import { computed, type ComputedRef, effectScope } from 'vue'
import { MaskRubberItem } from '../MaskRubberItem'

describe('MaskRubberItem', () => {
  let rubberItem: MaskRubberItem

  beforeEach(() => {
    rubberItem = new MaskRubberItem()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should initialize with no entries', () => {
      expect(rubberItem.is('n')).toBe(false)
      expect(rubberItem.getByIndex('n')).toBe(0)
      expect(rubberItem.expandMask('n.f')).toBe('n.f')
    })

    it('should preserve exact return types across public API', () => {
      expectTypeOf(rubberItem.is('n')).toEqualTypeOf<boolean>()
      expectTypeOf(rubberItem.getByIndex('n')).toEqualTypeOf<number>()
      expectTypeOf(rubberItem.add('n')).toEqualTypeOf<MaskRubberItem>()
      expectTypeOf(rubberItem.reset()).toEqualTypeOf<MaskRubberItem>()
      expectTypeOf(rubberItem.expandMask('n.f')).toEqualTypeOf<string>()
      expectTypeOf(rubberItem.pop('n')).toEqualTypeOf<boolean>()
    })

    it('should increment group counts via add() and support fluent chaining', () => {
      const chained = rubberItem.add('n').add('n').add('f')

      expect(chained).toBe(rubberItem)
      expect(rubberItem.is('n')).toBe(true)
      expect(rubberItem.getByIndex('n')).toBe(2)
      expect(rubberItem.is('f')).toBe(true)
      expect(rubberItem.getByIndex('f')).toBe(1)
    })

    it('should decrement group count via pop() and stop at zero', () => {
      rubberItem.add('n').add('n')
      expect(rubberItem.getByIndex('n')).toBe(2)

      expect(rubberItem.pop('n')).toBe(true)
      expect(rubberItem.getByIndex('n')).toBe(1)
      expect(rubberItem.is('n')).toBe(true)

      expect(rubberItem.pop('n')).toBe(true)
      expect(rubberItem.getByIndex('n')).toBe(0)
      expect(rubberItem.is('n')).toBe(false)

      expect(rubberItem.pop('n')).toBe(false)
      expect(rubberItem.getByIndex('n')).toBe(0)
    })

    it('should clear all stored lengths via reset() and return the current instance', () => {
      rubberItem.add('a').add('b')

      expect(rubberItem.reset()).toBe(rubberItem)
      expect(rubberItem.is('a')).toBe(false)
      expect(rubberItem.is('b')).toBe(false)
      expect(rubberItem.getByIndex('a')).toBe(0)
      expect(rubberItem.getByIndex('b')).toBe(0)
    })

    it('should expand single and multiple rubber groups in mask templates', () => {
      rubberItem.add('n').add('n').add('f')

      expect(rubberItem.expandMask('n.f')).toBe('nnn.ff')
      expect(rubberItem.expandMask('n-n.f')).toBe('nnn-nnn.ff')
    })
  })

  describe('Reactivity and Vue computed tracking', () => {
    it('should reactively update computed consumers on add(), pop(), and reset()', () => {
      const scope = effectScope()
      let expandedMask!: ComputedRef<string>
      let hasFraction!: ComputedRef<boolean>

      scope.run(() => {
        expandedMask = computed(() => rubberItem.expandMask('n.f'))
        hasFraction = computed(() => rubberItem.is('f'))
      })

      expect(expandedMask.value).toBe('n.f')
      expect(hasFraction.value).toBe(false)

      rubberItem.add('n').add('f')
      expect(expandedMask.value).toBe('nn.ff')
      expect(hasFraction.value).toBe(true)

      rubberItem.pop('f')
      expect(expandedMask.value).toBe('nn.f')
      expect(hasFraction.value).toBe(false)

      rubberItem.reset()
      expect(expandedMask.value).toBe('n.f')

      scope.stop()
    })
  })

  describe('Boundary values, regex metacharacters, and prototype safety', () => {
    it('should safely escape regex metacharacters as rubber group symbols (*, +, ?, $, -)', () => {
      rubberItem.add('*').add('*')
      expect(rubberItem.expandMask('*.9')).toBe('***.9')

      rubberItem.reset().add('+').add('$').add('-')
      expect(rubberItem.expandMask('+-$')).toBe('++--$$')
    })

    it('should ignore zero-length entries after pop(), empty mask, and empty group name safely', () => {
      expect(rubberItem.expandMask('')).toBe('')

      rubberItem.add('n')
      rubberItem.pop('n')
      expect(rubberItem.expandMask('n.f')).toBe('n.f')

      rubberItem.add('')
      expect(rubberItem.expandMask('n.f')).toBe('n.f')
    })

    it('should not leak Object.prototype properties for prototype key names', () => {
      expect(rubberItem.is('toString')).toBe(false)
      expect(rubberItem.getByIndex('toString')).toBe(0)
      expect(rubberItem.is('constructor')).toBe(false)
      expect(rubberItem.getByIndex('constructor')).toBe(0)
      expect(rubberItem.pop('toString')).toBe(false)
    })
  })

  describe('Instance isolation', () => {
    it('should isolate state completely between separate MaskRubberItem instances', () => {
      const firstRubber = new MaskRubberItem()
      const secondRubber = new MaskRubberItem()

      firstRubber.add('n').add('n')

      expect(firstRubber.getByIndex('n')).toBe(2)
      expect(firstRubber.expandMask('n')).toBe('nnn')

      expect(secondRubber.getByIndex('n')).toBe(0)
      expect(secondRubber.is('n')).toBe(false)
      expect(secondRubber.expandMask('n')).toBe('n')
    })
  })
})

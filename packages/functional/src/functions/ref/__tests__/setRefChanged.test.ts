import { afterEach, describe, it, expect, expectTypeOf, vi } from 'vitest'
import { ref, shallowRef, watch } from 'vue'
import { setRefChanged } from '../setRefChanged'

describe('setRefChanged', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should update the Ref value and return true when value is different', () => {
      const item = ref(1)
      const result = setRefChanged(item, 2)

      expectTypeOf(result).toEqualTypeOf<boolean>()
      expect(result).toBe(true)
      expect(item.value).toBe(2)
    })

    it('should update string and boolean values and report change status accurately', () => {
      const text = ref('initial')
      expect(setRefChanged(text, 'updated')).toBe(true)
      expect(text.value).toBe('updated')
      expect(setRefChanged(text, 'updated')).toBe(false)

      const flag = ref(false)
      expect(setRefChanged(flag, true)).toBe(true)
      expect(flag.value).toBe(true)
      expect(setRefChanged(flag, true)).toBe(false)
    })
  })

  describe('Boundary values, zero/falsy traps, and nullish transitions', () => {
    it('should treat numeric 0, boolean false, empty string, and whitespace as distinct valid values', () => {
      const count = ref<number>(1)
      expect(setRefChanged(count, 0)).toBe(true)
      expect(count.value).toBe(0)
      expect(setRefChanged(count, 0)).toBe(false)

      const active = ref<boolean>(true)
      expect(setRefChanged(active, false)).toBe(true)
      expect(active.value).toBe(false)
      expect(setRefChanged(active, false)).toBe(false)

      const label = ref<string>('text')
      expect(setRefChanged(label, '')).toBe(true)
      expect(label.value).toBe('')
      expect(setRefChanged(label, '')).toBe(false)
      expect(setRefChanged(label, '   ')).toBe(true)
      expect(label.value).toBe('   ')
      expect(setRefChanged(label, '   ')).toBe(false)
    })

    it('should handle null and undefined transitions accurately without redundant writes', () => {
      const item = ref<number | null | undefined>(42)

      expect(setRefChanged(item, null)).toBe(true)
      expect(item.value).toBeNull()
      expect(setRefChanged(item, null)).toBe(false)

      expect(setRefChanged(item, undefined)).toBe(true)
      expect(item.value).toBeUndefined()
      expect(setRefChanged(item, undefined)).toBe(false)

      expect(setRefChanged(item, 0)).toBe(true)
      expect(item.value).toBe(0)
    })
  })

  describe('Reactivity, watchers, and reference equality', () => {
    it('should return false and not trigger setter when primitive value is identical', () => {
      const item = ref(10)
      let setCalled = false

      const proxy = new Proxy(item, {
        set(target, prop, value) {
          if (prop === 'value') {
            setCalled = true
          }
          return Reflect.set(target, prop, value)
        }
      })

      expect(setRefChanged(proxy, 10)).toBe(false)
      expect(setCalled).toBe(false)

      expect(setRefChanged(proxy, 20)).toBe(true)
      expect(setCalled).toBe(true)
      expect(item.value).toBe(20)
    })

    it('should trigger Vue watchers only when returning true', () => {
      const item = ref('hello')
      const watcher = vi.fn()

      watch(item, watcher, { flush: 'sync' })

      expect(setRefChanged(item, 'hello')).toBe(false)
      expect(watcher).not.toHaveBeenCalled()

      expect(setRefChanged(item, 'world')).toBe(true)
      expect(watcher).toHaveBeenCalledTimes(1)
      expect(watcher).toHaveBeenCalledWith('world', 'hello', expect.anything())
    })

    it('should handle object reference equality with shallowRef without invoking setter on same reference', () => {
      const shared = { key: 'value' }
      const item = shallowRef(shared)
      let setCalled = false

      const proxy = new Proxy(item, {
        set(target, prop, value) {
          if (prop === 'value') {
            setCalled = true
          }
          return Reflect.set(target, prop, value)
        }
      })

      expect(setRefChanged(proxy, shared)).toBe(false)
      expect(setCalled).toBe(false)

      const updated = { key: 'value' }
      expect(setRefChanged(proxy, updated)).toBe(true)
      expect(setCalled).toBe(true)
      expect(item.value).toBe(updated)
    })
  })

  describe('Multilingual, Unicode, and special primitives', () => {
    it('should support Unicode strings, symbols, and bigint values', () => {
      const title = ref('Привет')
      expect(setRefChanged(title, 'Привет')).toBe(false)
      expect(setRefChanged(title, 'Học tiếng Việt 🚀')).toBe(true)
      expect(title.value).toBe('Học tiếng Việt 🚀')

      const firstSymbol = Symbol('first')
      const secondSymbol = Symbol('second')
      const symbolRef = ref<symbol>(firstSymbol)
      expect(setRefChanged(symbolRef, firstSymbol)).toBe(false)
      expect(setRefChanged(symbolRef, secondSymbol)).toBe(true)
      expect(symbolRef.value).toBe(secondSymbol)

      const bigRef = ref(100n)
      expect(setRefChanged(bigRef, 100n)).toBe(false)
      expect(setRefChanged(bigRef, 200n)).toBe(true)
      expect(bigRef.value).toBe(200n)
    })
  })
})

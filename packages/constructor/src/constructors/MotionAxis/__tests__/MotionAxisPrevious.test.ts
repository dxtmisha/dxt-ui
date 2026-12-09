// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, type Ref } from 'vue'
import { MotionAxisPrevious } from '../MotionAxisPrevious'
import type { MotionAxisStyles } from '../MotionAxisStyles'
import type { MotionAxisSelectedValue } from '../basicTypes'

function createMockStyles() {
  const add = vi.fn()
  const remove = vi.fn()
  const mockStyles = { add, remove } as unknown as MotionAxisStyles

  return {
    add,
    remove,
    mockStyles,
    stylesGetter: vi.fn(() => mockStyles)
  }
}

describe('MotionAxisPrevious', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    cleanups.splice(0).reverse().forEach(stop => stop())
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should defer watcher registration until onMounted and reactively invoke styles', async () => {
      const { add, remove, stylesGetter } = createMockStyles()
      const scope = effectScope()
      cleanups.push(() => scope.stop())

      const previous = new MotionAxisPrevious(stylesGetter)
      expect(stylesGetter).not.toHaveBeenCalled()
      expect(previous.get()).toBeUndefined()
      expect(previous.is()).toBe(true)
      expect(previous.is(undefined)).toBe(true)
      expect(previous.is('slide-pre')).toBe(false)

      // Before onMounted, setting item should not trigger styles watcher
      const returned = previous.set('slide-pre')
      expect(returned).toBe(previous)
      await nextTick()
      expect(stylesGetter).not.toHaveBeenCalled()
      expect(add).not.toHaveBeenCalled()

      // Activate lifecycle watcher inside effectScope
      scope.run(() => {
        previous.onMounted()
      })

      previous.set('slide-old')
      expect(previous.is('slide-old')).toBe(true)
      expect(previous.get()).toBe('slide-old')
      await nextTick()
      expect(add).toHaveBeenCalledTimes(1)
      expect(add).toHaveBeenCalledWith('slide-old')

      previous.set()
      expect(previous.is('slide-old')).toBe(false)
      expect(previous.is()).toBe(true)
      expect(previous.get()).toBeUndefined()
      await nextTick()
      expect(remove).toHaveBeenCalledTimes(1)
    })

    it('should preserve exact TypeScript contracts for item, is(), get(), and set()', () => {
      const { stylesGetter } = createMockStyles()
      const previous = new MotionAxisPrevious(stylesGetter)

      expectTypeOf(previous.item).toEqualTypeOf<Ref<MotionAxisSelectedValue>>()
      expectTypeOf(previous.is).toEqualTypeOf<(value?: MotionAxisSelectedValue) => boolean>()
      expectTypeOf(previous.get).toEqualTypeOf<() => MotionAxisSelectedValue>()
      expectTypeOf(previous.set).toEqualTypeOf<(value?: MotionAxisSelectedValue) => MotionAxisPrevious>()
    })
  })

  describe('Boundary values, falsy traps, and instance isolation', () => {
    it('should treat empty string as a valid slide key and call styles.add("") instead of remove()', async () => {
      const { add, remove, stylesGetter } = createMockStyles()
      const scope = effectScope()
      cleanups.push(() => scope.stop())

      const previous = new MotionAxisPrevious(stylesGetter)
      scope.run(() => {
        previous.onMounted()
      })

      previous.set('')
      expect(previous.get()).toBe('')
      expect(previous.is('')).toBe(true)
      expect(previous.is(undefined)).toBe(false)
      await nextTick()

      expect(add).toHaveBeenCalledTimes(1)
      expect(add).toHaveBeenCalledWith('')
      expect(remove).not.toHaveBeenCalled()

      previous.set(undefined)
      await nextTick()
      expect(remove).toHaveBeenCalledTimes(1)
    })

    it('should not trigger styles again when setting the same value repeatedly', async () => {
      const { add, stylesGetter } = createMockStyles()
      const scope = effectScope()
      cleanups.push(() => scope.stop())

      const previous = new MotionAxisPrevious(stylesGetter)
      scope.run(() => {
        previous.onMounted()
      })

      previous.set('slide-1')
      await nextTick()
      expect(add).toHaveBeenCalledTimes(1)

      previous.set('slide-1')
      await nextTick()
      expect(add).toHaveBeenCalledTimes(1)
    })

    it('should isolate state and watchers across separate instances', async () => {
      const firstStyles = createMockStyles()
      const secondStyles = createMockStyles()
      const scope = effectScope()
      cleanups.push(() => scope.stop())

      const firstPrevious = new MotionAxisPrevious(firstStyles.stylesGetter)
      const secondPrevious = new MotionAxisPrevious(secondStyles.stylesGetter)

      scope.run(() => {
        firstPrevious.onMounted()
        secondPrevious.onMounted()
      })

      firstPrevious.set('alpha')
      await nextTick()

      expect(firstPrevious.get()).toBe('alpha')
      expect(secondPrevious.get()).toBeUndefined()
      expect(firstStyles.add).toHaveBeenCalledWith('alpha')
      expect(secondStyles.add).not.toHaveBeenCalled()
    })

    it.each([
      'Слайд-1',
      'tiếng-Việt-Nguyễn',
      'スライド',
      '🚀-slide'
    ])('should handle Unicode slide identifier %s accurately', async (unicodeKey) => {
      const { add, stylesGetter } = createMockStyles()
      const scope = effectScope()
      cleanups.push(() => scope.stop())

      const previous = new MotionAxisPrevious(stylesGetter)
      scope.run(() => {
        previous.onMounted()
      })

      previous.set(unicodeKey)
      expect(previous.is(unicodeKey)).toBe(true)
      expect(previous.get()).toBe(unicodeKey)
      await nextTick()
      expect(add).toHaveBeenCalledWith(unicodeKey)
    })
  })

  describe('Lifecycle, idempotency, and resource cleanup', () => {
    it('should prevent duplicate watchers when onMounted() is called more than once', async () => {
      const { add, stylesGetter } = createMockStyles()
      const scope = effectScope()
      cleanups.push(() => scope.stop())

      const previous = new MotionAxisPrevious(stylesGetter)
      scope.run(() => {
        previous.onMounted()
        previous.onMounted()
      })

      previous.set('slide-once')
      await nextTick()
      expect(add).toHaveBeenCalledTimes(1)
    })

    it('should stop watching cleanly on stopAll() and on effectScope disposal', async () => {
      const firstStyles = createMockStyles()
      const firstScope = effectScope()
      cleanups.push(() => firstScope.stop())

      const firstPrevious = new MotionAxisPrevious(firstStyles.stylesGetter)
      firstScope.run(() => {
        firstPrevious.onMounted()
      })

      firstPrevious.stopAll()
      firstPrevious.set('after-stop-all')
      await nextTick()
      expect(firstStyles.add).not.toHaveBeenCalled()

      const secondStyles = createMockStyles()
      const secondScope = effectScope()
      const secondPrevious = new MotionAxisPrevious(secondStyles.stylesGetter)
      secondScope.run(() => {
        secondPrevious.onMounted()
      })

      secondScope.stop()
      secondPrevious.set('after-scope-stop')
      await nextTick()
      expect(secondStyles.add).not.toHaveBeenCalled()
    })

    it('should invoke styles.add() and styles.remove() synchronously before nextTick() so DOM patch never sees unset dimensions', () => {
      const { add, remove, stylesGetter } = createMockStyles()
      const scope = effectScope()
      cleanups.push(() => scope.stop())

      const previous = new MotionAxisPrevious(stylesGetter)
      scope.run(() => {
        previous.onMounted()
      })

      // Synchronous flush: styles.add() must fire immediately before Vue patches --previous class
      previous.set('slide-sync')
      expect(add).toHaveBeenCalledTimes(1)
      expect(add).toHaveBeenCalledWith('slide-sync')

      previous.set(undefined)
      expect(remove).toHaveBeenCalledTimes(1)
    })
  })
})

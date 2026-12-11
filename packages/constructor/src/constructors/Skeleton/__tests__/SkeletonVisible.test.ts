// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref, type Ref } from 'vue'
import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

import { SkeletonVisible } from '../SkeletonVisible'
import type { SkeletonProps } from '../props'

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('SkeletonVisible', () => {
  describe('Local and inherited loading state', () => {
    it('defaults to inactive without a parent or an active prop', () => {
      expect(SkeletonVisible.is({})).toBe(false)
    })

    it.each([
      [false, false, false],
      [false, true, true],
      [true, false, true],
      [true, true, true]
    ])('resolves active=%s with parent visibility=%s', (active, parentVisible, expected) => {
      expect(SkeletonVisible.is({ active }, parentVisible)).toBe(expected)
    })
  })

  describe('Standard functional requirements (Happy path)', () => {
    it('should extend DesignLifecycleDelayAbstract and initialize visible synchronously when active and delay <= 0', () => {
      const props = reactive<SkeletonProps>({
        active: true,
        delay: 0
      })

      const skeletonVisible = new SkeletonVisible(props, () => Boolean(props.active))

      expect(skeletonVisible).toBeInstanceOf(DesignLifecycleDelayAbstract)
      expect(skeletonVisible.visible.value).toBe(true)
      expectTypeOf(skeletonVisible.visible).toEqualTypeOf<Ref<boolean>>()
      expectTypeOf(skeletonVisible.onMounted).toEqualTypeOf<() => void>()
    })

    it('should initialize visible as false when inactive or when delay > 0', () => {
      const inactiveProps = reactive<SkeletonProps>({ active: false, delay: 0 })
      const inactiveVisible = new SkeletonVisible(inactiveProps, () => Boolean(inactiveProps.active))
      expect(inactiveVisible.visible.value).toBe(false)

      const delayedProps = reactive<SkeletonProps>({ active: true, delay: 250 })
      const delayedVisible = new SkeletonVisible(delayedProps, () => Boolean(delayedProps.active))
      expect(delayedVisible.visible.value).toBe(false)
    })

    it('should defer show and hide transitions according to delay and delayHide', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const active = ref(true)
      const props = reactive<SkeletonProps>({
        delay: 300,
        delayHide: 200
      })

      const skeletonVisible = scope.run(() => new SkeletonVisible(props, () => active.value))!
      expect(skeletonVisible.visible.value).toBe(false)

      skeletonVisible.onMounted()
      vi.advanceTimersByTime(299)
      expect(skeletonVisible.visible.value).toBe(false)

      vi.advanceTimersByTime(1)
      expect(skeletonVisible.visible.value).toBe(true)

      active.value = false
      await nextTick()
      vi.advanceTimersByTime(199)
      expect(skeletonVisible.visible.value).toBe(true)

      vi.advanceTimersByTime(1)
      expect(skeletonVisible.visible.value).toBe(false)

      skeletonVisible.stopAll()
      scope.stop()
    })

    it('should transition immediately without scheduling timers when delay and delayHide are 0 or omitted', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const active = ref(false)
      const props = reactive<SkeletonProps>({})

      const skeletonVisible = scope.run(() => new SkeletonVisible(props, () => active.value))!
      skeletonVisible.onMounted()
      expect(skeletonVisible.visible.value).toBe(false)
      expect(vi.getTimerCount()).toBe(0)

      active.value = true
      await nextTick()
      expect(skeletonVisible.visible.value).toBe(true)
      expect(vi.getTimerCount()).toBe(0)

      active.value = false
      await nextTick()
      expect(skeletonVisible.visible.value).toBe(false)
      expect(vi.getTimerCount()).toBe(0)

      skeletonVisible.stopAll()
      scope.stop()
    })
  })

  describe('Boundary values, rapid toggles, and invalid delay inputs', () => {
    it.each([
      ['150', '200', 150, 200],
      ['0', '0', 0, 0],
      [-50, -100, 0, 0],
      [NaN, Infinity, 0, 0],
      ['invalid', '', 0, 0],
      [undefined, undefined, 0, 0]
    ])('should normalize delay=%s and delayHide=%s safely', async (delay, delayHide, expectedShowMs, expectedHideMs) => {
      vi.useFakeTimers()
      const scope = effectScope()
      const active = ref(false)
      const props = reactive<SkeletonProps>({
        delay,
        delayHide
      })

      const skeletonVisible = scope.run(() => new SkeletonVisible(props, () => active.value))!
      skeletonVisible.onMounted()

      active.value = true
      await nextTick()

      if (expectedShowMs > 0) {
        expect(skeletonVisible.visible.value).toBe(false)
        vi.advanceTimersByTime(expectedShowMs)
      }
      expect(skeletonVisible.visible.value).toBe(true)

      active.value = false
      await nextTick()

      if (expectedHideMs > 0) {
        expect(skeletonVisible.visible.value).toBe(true)
        vi.advanceTimersByTime(expectedHideMs)
      }
      expect(skeletonVisible.visible.value).toBe(false)

      skeletonVisible.stopAll()
      scope.stop()
    })

    it('should cancel pending show timer when deactivated before delay elapses', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const active = ref(true)
      const props = reactive<SkeletonProps>({
        delay: 400
      })

      const skeletonVisible = scope.run(() => new SkeletonVisible(props, () => active.value))!
      skeletonVisible.onMounted()
      expect(vi.getTimerCount()).toBe(1)

      vi.advanceTimersByTime(200)
      expect(skeletonVisible.visible.value).toBe(false)

      active.value = false
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)

      vi.advanceTimersByTime(400)
      expect(skeletonVisible.visible.value).toBe(false)

      skeletonVisible.stopAll()
      scope.stop()
    })

    it('should cancel pending hide timer and avoid redundant show timers when reactivated before delayHide elapses', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const active = ref(true)
      const props = reactive<SkeletonProps>({
        delay: 300,
        delayHide: 400
      })

      const skeletonVisible = scope.run(() => new SkeletonVisible(props, () => active.value))!
      skeletonVisible.onMounted()

      vi.advanceTimersByTime(300)
      expect(skeletonVisible.visible.value).toBe(true)

      active.value = false
      await nextTick()
      vi.advanceTimersByTime(200)
      expect(skeletonVisible.visible.value).toBe(true)
      expect(vi.getTimerCount()).toBe(1)

      const setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout')
      active.value = true
      await nextTick()

      expect(setTimeoutSpy).not.toHaveBeenCalled()
      expect(vi.getTimerCount()).toBe(0)

      vi.advanceTimersByTime(400)
      expect(skeletonVisible.visible.value).toBe(true)

      skeletonVisible.stopAll()
      scope.stop()
    })

    it('should sync pre-mount state drift when active changes to false before onMounted()', () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const active = ref(true)
      const props = reactive<SkeletonProps>({
        delay: 0,
        delayHide: 150
      })

      const skeletonVisible = scope.run(() => new SkeletonVisible(props, () => active.value))!
      expect(skeletonVisible.visible.value).toBe(true)

      // State flips before mount — no timers should start yet
      active.value = false
      expect(vi.getTimerCount()).toBe(0)

      // Mount reconciles visible state via delayHide
      skeletonVisible.onMounted()
      expect(skeletonVisible.visible.value).toBe(true)
      expect(vi.getTimerCount()).toBe(1)

      vi.advanceTimersByTime(150)
      expect(skeletonVisible.visible.value).toBe(false)

      skeletonVisible.stopAll()
      scope.stop()
    })
  })

  describe('Lifecycle cleanup, idempotency, and resource safety', () => {
    it('should not start timers or watchers before onMounted()', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const active = ref(false)
      const props = reactive<SkeletonProps>({
        delay: 200
      })

      const skeletonVisible = scope.run(() => new SkeletonVisible(props, () => active.value))!
      active.value = true
      await nextTick()

      expect(vi.getTimerCount()).toBe(0)
      expect(skeletonVisible.visible.value).toBe(false)

      scope.stop()
    })

    it('should keep onMounted() idempotent without duplicating watchers or timers', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const active = ref(true)
      const props = reactive<SkeletonProps>({
        delay: 200,
        delayHide: 100
      })

      const skeletonVisible = scope.run(() => new SkeletonVisible(props, () => active.value))!
      skeletonVisible.onMounted()
      skeletonVisible.onMounted()
      expect(vi.getTimerCount()).toBe(1)

      vi.advanceTimersByTime(200)
      expect(skeletonVisible.visible.value).toBe(true)

      const setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout')
      active.value = false
      await nextTick()
      expect(setTimeoutSpy).toHaveBeenCalledTimes(1)

      vi.advanceTimersByTime(100)
      expect(skeletonVisible.visible.value).toBe(false)

      skeletonVisible.stopAll()
      scope.stop()
    })

    it('should cancel pending timers and watchers via stopAll()', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const active = ref(true)
      const props = reactive<SkeletonProps>({
        delay: 500
      })

      const skeletonVisible = scope.run(() => new SkeletonVisible(props, () => active.value))!
      skeletonVisible.onMounted()
      expect(vi.getTimerCount()).toBe(1)

      skeletonVisible.stopAll()
      expect(vi.getTimerCount()).toBe(0)

      vi.advanceTimersByTime(500)
      expect(skeletonVisible.visible.value).toBe(false)

      active.value = false
      await nextTick()
      active.value = true
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)

      scope.stop()
    })

    it('should isolate visibility state and delay timers across independent SkeletonVisible instances', () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const firstActive = ref(true)
      const secondActive = ref(true)

      const firstVisible = scope.run(() => new SkeletonVisible(
        reactive<SkeletonProps>({ delay: 100 }),
        () => firstActive.value
      ))!
      const secondVisible = scope.run(() => new SkeletonVisible(
        reactive<SkeletonProps>({ delay: 300 }),
        () => secondActive.value
      ))!

      firstVisible.onMounted()
      secondVisible.onMounted()

      vi.advanceTimersByTime(100)
      expect(firstVisible.visible.value).toBe(true)
      expect(secondVisible.visible.value).toBe(false)

      firstVisible.stopAll()
      vi.advanceTimersByTime(200)
      expect(secondVisible.visible.value).toBe(true)

      secondVisible.stopAll()
      scope.stop()
    })
  })
})

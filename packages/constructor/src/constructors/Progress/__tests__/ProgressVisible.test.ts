// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, type Ref } from 'vue'
import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

import { ProgressVisible } from '../ProgressVisible'
import { defaultsProgress, type ProgressProps } from '../props'

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('ProgressVisible', () => {
  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should evaluate static is predicate across props and determinate value states', () => {
      const readonlyProps = { visible: true } as const

      expect(ProgressVisible.is()).toBe(false)
      expect(ProgressVisible.is(undefined)).toBe(false)
      expect(ProgressVisible.is({})).toBe(false)
      expect(ProgressVisible.is({ visible: false })).toBe(false)
      expect(ProgressVisible.is({ visible: true })).toBe(true)
      expect(ProgressVisible.is({ visible: true }, false)).toBe(true)
      expect(ProgressVisible.is({ visible: true }, true)).toBe(false)
      expect(ProgressVisible.is(readonlyProps, false)).toBe(true)
    })

    it('should preserve exact public API types', () => {
      const scope = effectScope()
      const progressVisible = scope.run(() => new ProgressVisible(
        {},
        () => false,
        () => true
      ))!

      expectTypeOf(ProgressVisible.is).parameters.toEqualTypeOf<[Readonly<ProgressProps>?, boolean?]>()
      expectTypeOf(ProgressVisible.is).returns.toEqualTypeOf<boolean>()
      expectTypeOf(progressVisible.hide).toEqualTypeOf<Ref<boolean>>()
      expectTypeOf(progressVisible.visible).toEqualTypeOf<Ref<boolean>>()
      expectTypeOf(progressVisible.onAnimation).parameters.toEqualTypeOf<[AnimationEvent]>()
      expectTypeOf(progressVisible.onAnimation).returns.toEqualTypeOf<void>()
      expectTypeOf(progressVisible.onMounted).returns.toEqualTypeOf<void>()

      scope.stop()
    })

    it('should extend DesignLifecycleDelayAbstract and delay visibility changes according to delay and delayHide', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const props = reactive<ProgressProps>({
        visible: true,
        delay: 250,
        delayHide: 120
      })

      const progressVisible = scope.run(() => new ProgressVisible(
        props,
        () => false,
        () => true
      ))!

      expect(progressVisible).toBeInstanceOf(DesignLifecycleDelayAbstract)
      expect(progressVisible.visible.value).toBe(false)
      expect(progressVisible.hide.value).toBe(false)

      progressVisible.onMounted()
      vi.advanceTimersByTime(249)
      expect(progressVisible.visible.value).toBe(false)

      vi.advanceTimersByTime(1)
      expect(progressVisible.visible.value).toBe(true)
      expect(progressVisible.hide.value).toBe(false)

      props.visible = false
      await nextTick()
      vi.advanceTimersByTime(119)
      expect(progressVisible.visible.value).toBe(true)

      vi.advanceTimersByTime(1)
      expect(progressVisible.visible.value).toBe(false)
      expect(progressVisible.hide.value).toBe(true)

      progressVisible.onAnimation({ animationName: 'progress-fade-in' } as AnimationEvent)
      expect(progressVisible.hide.value).toBe(true)

      progressVisible.onAnimation({ animationName: '' } as AnimationEvent)
      expect(progressVisible.hide.value).toBe(true)

      progressVisible.onAnimation({ animationName: 'd1-progress-linear-hidden' } as AnimationEvent)
      expect(progressVisible.hide.value).toBe(false)

      // Also supports circular hidden animation name
      progressVisible.hide.value = true
      progressVisible.onAnimation({ animationName: 'd1-progress-circle-hidden' } as AnimationEvent)
      expect(progressVisible.hide.value).toBe(false)

      progressVisible.stopAll()
      scope.stop()
    })

    it('should stay hidden without starting timers or hide animation when mounted with visible false', () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const props = reactive<ProgressProps>({
        visible: false
      })

      const progressVisible = scope.run(() => new ProgressVisible(
        props,
        () => false,
        () => true
      ))!

      progressVisible.onMounted()
      expect(vi.getTimerCount()).toBe(0)
      expect(progressVisible.visible.value).toBe(false)
      expect(progressVisible.hide.value).toBe(false)

      progressVisible.stopAll()
      scope.stop()
    })

    it('should skip updates when not ready to render, reset when determinate value is active, and resume when determinate clears', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      let renderReady = false
      let determinate = false
      const props = reactive<ProgressProps>({
        visible: true,
        delay: 0
      })

      const progressVisible = scope.run(() => new ProgressVisible(
        props,
        () => determinate,
        () => renderReady
      ))!

      progressVisible.onMounted()
      expect(progressVisible.visible.value).toBe(false)

      renderReady = true
      props.visible = false
      await nextTick()
      props.visible = true
      await nextTick()
      expect(progressVisible.visible.value).toBe(true)

      // Determinate value (including falsy 0) resets both visible and hide immediately
      determinate = true
      props.value = 0
      await nextTick()
      expect(progressVisible.visible.value).toBe(false)
      expect(progressVisible.hide.value).toBe(false)

      // Clearing determinate value resumes indeterminate visibility
      determinate = false
      props.value = undefined
      await nextTick()
      expect(progressVisible.visible.value).toBe(true)
      expect(progressVisible.hide.value).toBe(false)

      progressVisible.stopAll()
      scope.stop()
    })
  })

  describe('Boundary values, falsy/invalid delays, and simultaneous updates', () => {
    it('should apply default delays, numeric string delays, and immediate zero/negative/invalid delays', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const props = reactive<ProgressProps>({
        visible: true
      })

      const progressVisible = scope.run(() => new ProgressVisible(
        props,
        () => false,
        () => true
      ))!

      progressVisible.onMounted()
      vi.advanceTimersByTime(defaultsProgress.delay - 1)
      expect(progressVisible.visible.value).toBe(false)
      vi.advanceTimersByTime(1)
      expect(progressVisible.visible.value).toBe(true)

      props.visible = false
      await nextTick()
      vi.advanceTimersByTime(defaultsProgress.delayHide - 1)
      expect(progressVisible.visible.value).toBe(true)
      vi.advanceTimersByTime(1)
      expect(progressVisible.visible.value).toBe(false)
      expect(progressVisible.hide.value).toBe(true)

      props.delay = '50'
      props.visible = true
      await nextTick()
      vi.advanceTimersByTime(49)
      expect(progressVisible.visible.value).toBe(false)
      vi.advanceTimersByTime(1)
      expect(progressVisible.visible.value).toBe(true)
      expect(progressVisible.hide.value).toBe(false)

      props.delayHide = 0
      props.visible = false
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)
      expect(progressVisible.visible.value).toBe(false)
      expect(progressVisible.hide.value).toBe(true)

      props.delay = -10
      props.visible = true
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)
      expect(progressVisible.visible.value).toBe(true)
      expect(progressVisible.hide.value).toBe(false)

      props.delayHide = '0'
      props.visible = false
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)
      expect(progressVisible.visible.value).toBe(false)
      expect(progressVisible.hide.value).toBe(true)

      // Non-numeric / NaN / Infinity delays coerce safely to 0 via toNumber -> immediate update
      props.delay = Number.NaN
      props.visible = true
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)
      expect(progressVisible.visible.value).toBe(true)

      props.delayHide = 'invalid'
      props.visible = false
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)
      expect(progressVisible.visible.value).toBe(false)

      props.delay = Number.POSITIVE_INFINITY
      props.visible = true
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)
      expect(progressVisible.visible.value).toBe(true)

      progressVisible.stopAll()
      scope.stop()
    })

    it('should coalesce simultaneous visible and value changes in a single tick', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      let determinate = false
      const props = reactive<ProgressProps>({
        visible: true,
        delay: 300
      })

      const progressVisible = scope.run(() => new ProgressVisible(
        props,
        () => determinate,
        () => true
      ))!

      progressVisible.onMounted()
      expect(vi.getTimerCount()).toBe(1)

      // Update both visible and value in the same tick -> single coalesced switch resets cleanly
      determinate = true
      props.visible = false
      props.value = 50
      await nextTick()

      expect(vi.getTimerCount()).toBe(0)
      expect(progressVisible.visible.value).toBe(false)
      expect(progressVisible.hide.value).toBe(false)

      progressVisible.stopAll()
      scope.stop()
    })
  })

  describe('Lifecycle, concurrency, SSR isolation, and resource cleanup', () => {
    it('should cancel pending show/hide timers on rapid toggles and stay idempotent across repeated onMounted calls', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const props = reactive<ProgressProps>({
        visible: true,
        delay: 300,
        delayHide: 200
      })

      const progressVisible = scope.run(() => new ProgressVisible(
        props,
        () => false,
        () => true
      ))!

      progressVisible.onMounted()
      progressVisible.onMounted()
      expect(vi.getTimerCount()).toBe(1)

      vi.advanceTimersByTime(150)
      props.visible = false
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)
      vi.advanceTimersByTime(300)
      expect(progressVisible.visible.value).toBe(false)
      expect(progressVisible.hide.value).toBe(false)

      props.visible = true
      await nextTick()
      vi.advanceTimersByTime(300)
      expect(progressVisible.visible.value).toBe(true)

      props.visible = false
      await nextTick()
      expect(vi.getTimerCount()).toBe(1)
      vi.advanceTimersByTime(100)
      props.visible = true
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)
      vi.advanceTimersByTime(200)
      expect(progressVisible.visible.value).toBe(true)
      expect(progressVisible.hide.value).toBe(false)

      progressVisible.stopAll()
      scope.stop()
    })

    it('should stop watchers and pending timers via stopAll()', async () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const props = reactive<ProgressProps>({
        visible: true,
        delay: 400
      })

      const progressVisible = scope.run(() => new ProgressVisible(
        props,
        () => false,
        () => true
      ))!

      progressVisible.onMounted()
      expect(vi.getTimerCount()).toBe(1)

      progressVisible.stopAll()
      expect(vi.getTimerCount()).toBe(0)

      vi.advanceTimersByTime(400)
      expect(progressVisible.visible.value).toBe(false)

      props.visible = false
      await nextTick()
      props.visible = true
      await nextTick()
      expect(vi.getTimerCount()).toBe(0)

      scope.stop()
    })

    it('should isolate reactive state and timers across independent instances', () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const firstProps = reactive<ProgressProps>({ visible: true, delay: 100 })
      const secondProps = reactive<ProgressProps>({ visible: true, delay: 300 })

      const firstVisible = scope.run(() => new ProgressVisible(firstProps, () => false, () => true))!
      const secondVisible = scope.run(() => new ProgressVisible(secondProps, () => false, () => true))!

      firstVisible.onMounted()
      secondVisible.onMounted()
      expect(vi.getTimerCount()).toBe(2)

      vi.advanceTimersByTime(100)
      expect(firstVisible.visible.value).toBe(true)
      expect(secondVisible.visible.value).toBe(false)

      secondVisible.stopAll()
      vi.advanceTimersByTime(300)
      expect(firstVisible.visible.value).toBe(true)
      expect(secondVisible.visible.value).toBe(false)

      firstVisible.stopAll()
      scope.stop()
    })

    it('should remain side-effect free before mount for deterministic SSR rendering', () => {
      vi.useFakeTimers()
      const props = reactive<ProgressProps>({ visible: true, delay: 0 })
      const progressVisible = new ProgressVisible(props, () => false, () => true)

      expect(progressVisible.visible.value).toBe(false)
      expect(progressVisible.hide.value).toBe(false)
      expect(vi.getTimerCount()).toBe(0)
    })
  })
})

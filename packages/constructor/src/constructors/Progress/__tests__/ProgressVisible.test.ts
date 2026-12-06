// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive } from 'vue'
import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

import { ProgressVisible } from '../ProgressVisible'
import { defaultsProgress, type ProgressProps } from '../props'

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('ProgressVisible', () => {
  it('should evaluate static is predicate across props and determinate value states', () => {
    expect(ProgressVisible.is()).toBe(false)
    expect(ProgressVisible.is({})).toBe(false)
    expect(ProgressVisible.is({ visible: false })).toBe(false)
    expect(ProgressVisible.is({ visible: true })).toBe(true)
    expect(ProgressVisible.is({ visible: true }, false)).toBe(true)
    expect(ProgressVisible.is({ visible: true }, true)).toBe(false)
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

    progressVisible.onAnimation({ animationName: 'd1-progress-hidden' } as AnimationEvent)
    expect(progressVisible.hide.value).toBe(false)

    progressVisible.stopAll()
    scope.stop()
  })

  it('should skip updates when not ready to render and reset when determinate value is active', async () => {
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

    determinate = true
    props.value = 50
    await nextTick()
    expect(progressVisible.visible.value).toBe(false)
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

  it('should apply default delays, numeric string delays, and immediate zero/negative delays', async () => {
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

    progressVisible.stopAll()
    scope.stop()
  })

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
})

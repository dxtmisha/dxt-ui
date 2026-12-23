// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { MotionTransformState } from '../MotionTransformState'

import type { TabIndexInclude } from '../../../classes/TabIndexInclude'
import type { MotionTransformElement } from '../MotionTransformElement'
import type { MotionTransformSize } from '../MotionTransformSize'

describe('MotionTransformState', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  const createElementMock = (options: {
    animation?: boolean
    windowMode?: boolean
    element?: HTMLDivElement
    head?: HTMLDivElement
    context?: HTMLDivElement
  } = {}) => {
    const element = options.element ?? document.createElement('div')
    const head = options.head ?? document.createElement('div')

    return {
      element: ref(element),
      elementHead: head,
      isAnimation: () => Boolean(options.animation),
      isWindow: () => Boolean(options.windowMode),
      getElement: () => element,
      getElementContext: () => options.context,
      style: {
        top: '--sys-top',
        left: '--sys-left',
        height: '--sys-height',
        scale: '--sys-scale',
        headWidth: '--sys-head-width',
        headHeight: '--sys-head-height',
        headScale: '--sys-head-scale',
        bodyHeight: '--sys-body-height',
        contextWidth: '--sys-context-width',
        contextHeight: '--sys-context-height'
      }
    } as unknown as MotionTransformElement
  }

  it('should synchronize initial open state on mount when props.open is true', () => {
    vi.useFakeTimers()
    const scope = effectScope()
    const element = document.createElement('div')
    const mockElement = createElementMock({ element })
    const sizeMock = { update: vi.fn(), reset: vi.fn() } as unknown as MotionTransformSize
    const tabIndexMock = { updateOldElement: vi.fn(), toggle: vi.fn() } as unknown as TabIndexInclude

    const state = scope.run(() => new MotionTransformState(
      { open: true },
      () => mockElement,
      () => sizeMock,
      () => tabIndexMock
    ))!

    state.onMounted()
    expect(element.dataset.show).toBe('none')
    expect(element.dataset.open).toBe('none')

    vi.advanceTimersToNextFrame()
    expect(state.open.value).toBe(true)
    expect(state.isOpen()).toBe(true)
    expect(state.isShow()).toBe(true)
    expect(sizeMock.update).toHaveBeenCalledTimes(1)

    state.onUnmounted()
    scope.stop()
  })

  it('should handle animated set, rapid cancellation, and unmount cleanup without leaking rAF or timers', () => {
    vi.useFakeTimers()
    const cancelFrameSpy = vi.spyOn(window, 'cancelAnimationFrame')
    const scope = effectScope()
    const element = document.createElement('div')
    const mockElement = createElementMock({ element, animation: true })
    const sizeMock = { update: vi.fn(), reset: vi.fn() } as unknown as MotionTransformSize
    const tabIndexMock = { updateOldElement: vi.fn(), toggle: vi.fn() } as unknown as TabIndexInclude

    const state = scope.run(() => new MotionTransformState(
      { open: false, animationShow: true },
      () => mockElement,
      () => sizeMock,
      () => tabIndexMock
    ))!

    state.onMounted()

    // Start opening with animation, then immediately close before rAF fires
    state.set(true, true)
    expect(state.show.value).toBe(true)
    expect(tabIndexMock.updateOldElement).toHaveBeenCalledTimes(1)

    state.set(false, false)
    expect(cancelFrameSpy).toHaveBeenCalled()
    expect(state.open.value).toBe(false)

    // Advance all frames/timers: should not flip back to open: true
    vi.runAllTimers()
    expect(state.open.value).toBe(false)

    // Unmount while animation is pending cancels pending frames and timer
    state.set(true, true)
    state.onUnmounted()
    vi.runAllTimers()
    expect(state.open.value).toBe(false)

    scope.stop()
  })

  it('should restore focus to elementHead on reset when closing', () => {
    vi.useFakeTimers()
    const div = document.createElement('div')
    const head = document.createElement('div')
    head.focus = vi.fn()
    document.body.appendChild(div)
    document.body.appendChild(head)

    const mockElement = createElementMock({ element: div, head })

    const state = new MotionTransformState(
      { open: false, clickOpen: true },
      () => mockElement,
      () => ({ update: vi.fn(), reset: vi.fn() } as unknown as MotionTransformSize),
      () => ({ updateOldElement: vi.fn(), toggle: vi.fn() } as unknown as TabIndexInclude)
    )

    state.reset()
    vi.advanceTimersToNextFrame()

    expect(head.focus).toHaveBeenCalledTimes(1)

    state.onUnmounted()
    div.remove()
    head.remove()
  })

  it('should report isTeleportClose only when teleport is active and open is false', () => {
    const state = new MotionTransformState(
      {},
      () => createElementMock(),
      () => ({ update: vi.fn(), reset: vi.fn() } as unknown as MotionTransformSize),
      () => ({ updateOldElement: vi.fn(), toggle: vi.fn() } as unknown as TabIndexInclude)
    )

    expect(state.isTeleportClose()).toBe(false)
    state.teleport.value = true
    expect(state.isTeleportClose()).toBe(true)
    state.open.value = true
    expect(state.isTeleportClose()).toBe(false)
  })

  it('should stop lifecycle watchers on unmount so later props.open mutations have no effect', async () => {
    const props = reactive({ open: false, animationShow: false })
    const element = document.createElement('div')
    const mockElement = createElementMock({ element })
    const sizeMock = { update: vi.fn(), reset: vi.fn() } as unknown as MotionTransformSize
    const tabIndexMock = { updateOldElement: vi.fn(), toggle: vi.fn() } as unknown as TabIndexInclude

    const state = new MotionTransformState(
      props,
      () => mockElement,
      () => sizeMock,
      () => tabIndexMock
    )

    state.onMounted()
    state.onUnmounted()

    props.open = true
    await nextTick()

    expect(state.open.value).toBe(false)
    expect(element.dataset.open).toBe('none')
  })

  it('should cancel pending fallback reset timer when reset() is called early (e.g. on transitionend)', () => {
    vi.useFakeTimers()
    const div = document.createElement('div')
    const head = document.createElement('div')
    head.focus = vi.fn()
    document.body.append(div, head)

    const mockElement = createElementMock({ element: div, head, animation: true })
    const sizeMock = { update: vi.fn(), reset: vi.fn() } as unknown as MotionTransformSize
    const tabIndexMock = { updateOldElement: vi.fn(), toggle: vi.fn() } as unknown as TabIndexInclude

    const state = new MotionTransformState(
      { open: false, clickOpen: true, animationShow: true },
      () => mockElement,
      () => sizeMock,
      () => tabIndexMock
    )

    state.onMounted()
    state.set(true, false)
    state.set(false, true)
    vi.advanceTimersToNextFrame()

    // Early transitionend invokes reset()
    state.reset()
    vi.advanceTimersToNextFrame()
    expect(head.focus).toHaveBeenCalledTimes(1)

    // Advancing past the 480ms fallback delay should not trigger reset() or focus() again
    vi.advanceTimersByTime(600)
    vi.advanceTimersToNextFrame()
    expect(head.focus).toHaveBeenCalledTimes(1)

    state.onUnmounted()
    div.remove()
    head.remove()
  })

  it('should cancel initial mount animation frame and nested transition frames via stopAll on unmount', () => {
    vi.useFakeTimers()
    const cancelFrameSpy = vi.spyOn(window, 'cancelAnimationFrame')
    const element = document.createElement('div')
    const mockElement = createElementMock({ element, animation: true })
    const sizeMock = { update: vi.fn(), reset: vi.fn() } as unknown as MotionTransformSize
    const tabIndexMock = { updateOldElement: vi.fn(), toggle: vi.fn() } as unknown as TabIndexInclude

    const state = new MotionTransformState(
      { open: true, animationShow: true },
      () => mockElement,
      () => sizeMock,
      () => tabIndexMock
    )

    state.onMounted()
    state.onUnmounted()

    expect(cancelFrameSpy).toHaveBeenCalled()
    vi.runAllTimers()
    expect(state.open.value).toBe(false)
    expect(sizeMock.update).not.toHaveBeenCalled()
  })

  it('should handle toggle(), window teleport styles, fallback timeout reset, and unmount timeout cleanup', () => {
    vi.useFakeTimers()
    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
    const element = document.createElement('div')
    const context = document.createElement('div')
    const head = document.createElement('div')
    head.focus = vi.fn()
    const otherButton = document.createElement('button')
    document.body.append(element, context, head, otherButton)

    const mockElement = createElementMock({ element, context, head, animation: true, windowMode: true })
    const sizeMock = {
      top: '10px',
      left: '20px',
      height: '100%',
      scale: '0.5',
      headWidth: '200px',
      headHeight: '40px',
      headScale: '2',
      bodyHeight: '300px',
      contextWidth: '200px',
      contextHeight: '40px',
      update: vi.fn(),
      reset: vi.fn()
    } as unknown as MotionTransformSize
    const tabIndexMock = { updateOldElement: vi.fn(), toggle: vi.fn() } as unknown as TabIndexInclude

    const state = new MotionTransformState(
      { open: false, clickOpen: true, animationShow: true },
      () => mockElement,
      () => sizeMock,
      () => tabIndexMock
    )

    state.onMounted()
    state.toggle()
    expect(state.show.value).toBe(true)
    expect(element.dataset.show).toBe('show')
    expect(state.teleport.value).toBe(true)
    expect(element.style.getPropertyValue('--sys-top')).toBe('10px')
    expect(context.style.getPropertyValue('--sys-context-width')).toBe('200px')

    vi.advanceTimersToNextFrame()
    expect(state.open.value).toBe(true)

    // Fallback timeout resets transition state after 480ms
    vi.advanceTimersByTime(480)
    expect(state.show.value).toBe(false)
    expect(state.teleport.value).toBe(true)
    expect(element.style.getPropertyValue('--sys-top')).toBe('')
    expect(context.style.getPropertyValue('--sys-context-width')).toBe('200px')
    expect(tabIndexMock.toggle).toHaveBeenCalledWith(true)
    expect(sizeMock.reset).toHaveBeenCalledTimes(1)

    // Keep focus on another connected element while closing -> should not steal focus
    otherButton.focus()
    state.toggle()
    vi.advanceTimersToNextFrame()
    vi.advanceTimersToNextFrame()
    expect(state.open.value).toBe(false)

    vi.advanceTimersByTime(480)
    vi.advanceTimersToNextFrame()
    expect(state.teleport.value).toBe(false)
    expect(context.style.getPropertyValue('--sys-context-width')).toBe('')
    expect(head.focus).not.toHaveBeenCalled()

    // Unmount cancels pending fallback timeout cleanly
    clearTimeoutSpy.mockClear()
    state.set(true, false)
    state.onUnmounted()
    expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)

    element.remove()
    context.remove()
    head.remove()
    otherButton.remove()
  })

  it('should move focus after a change made without animation', () => {
    vi.useFakeTimers()
    const scope = effectScope()
    const mockElement = createElementMock({ windowMode: true })
    const sizeMock = { update: vi.fn(), reset: vi.fn() } as unknown as MotionTransformSize
    const tabIndexMock = { updateOldElement: vi.fn(), toggle: vi.fn() } as unknown as TabIndexInclude

    const state = scope.run(() => new MotionTransformState(
      {},
      () => mockElement,
      () => sizeMock,
      () => tabIndexMock
    ))!

    state.set(true)
    expect(tabIndexMock.toggle).not.toHaveBeenCalled()

    vi.runAllTimers()
    expect(tabIndexMock.toggle).toHaveBeenCalledExactlyOnceWith(true)

    state.reset()
    expect(tabIndexMock.toggle).toHaveBeenCalledTimes(1)

    state.onUnmounted()
    scope.stop()
  })

  it('should synchronize initial and reactive modelOpen prop changes', async () => {
    vi.useFakeTimers()
    const scope = effectScope()
    const element = document.createElement('div')
    const mockElement = createElementMock({ element })
    const sizeMock = { update: vi.fn(), reset: vi.fn() } as unknown as MotionTransformSize
    const tabIndexMock = { updateOldElement: vi.fn(), toggle: vi.fn() } as unknown as TabIndexInclude
    const props = reactive<{ open?: boolean, modelOpen?: boolean, animationShow?: boolean }>({
      modelOpen: true,
      animationShow: false
    })

    const state = scope.run(() => new MotionTransformState(
      props,
      () => mockElement,
      () => sizeMock,
      () => tabIndexMock
    ))!

    state.onMounted()
    vi.advanceTimersToNextFrame()
    expect(state.isOpen()).toBe(true)

    props.modelOpen = false
    await nextTick()
    expect(state.isOpen()).toBe(false)

    props.modelOpen = true
    await nextTick()
    expect(state.isOpen()).toBe(true)

    state.onUnmounted()
    scope.stop()
  })
})

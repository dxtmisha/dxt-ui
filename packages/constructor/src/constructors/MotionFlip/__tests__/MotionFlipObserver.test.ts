// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, beforeEach, afterEach, vi } from 'vitest'
import { nextTick, reactive, ref } from 'vue'
import type { MotionFlipAction } from '../MotionFlipAction'
import type { MotionFlipElement } from '../MotionFlipElement'
import type { MotionFlipItems } from '../MotionFlipItems'
import { MotionFlipObserver } from '../MotionFlipObserver'
import type { MotionFlipProps } from '../props'

interface MockObserverRecord {
  callback: MutationCallback
  observe: ReturnType<typeof vi.fn>
  disconnect: ReturnType<typeof vi.fn>
  takeRecords: ReturnType<typeof vi.fn>
}

interface MockResizeObserverRecord {
  callback: ResizeObserverCallback
  observe: ReturnType<typeof vi.fn>
  disconnect: ReturnType<typeof vi.fn>
  unobserve: ReturnType<typeof vi.fn>
}

describe('MotionFlipObserver', () => {
  let instances: MockObserverRecord[]
  let resizeInstances: MockResizeObserverRecord[]
  let rafCallbacks: Map<number, FrameRequestCallback>
  let nextFrameId: number
  const attachedNodes: HTMLElement[] = []

  const getLatestObserver = (): MockObserverRecord | undefined => (
    instances[instances.length - 1]
  )

  const getLatestResizeObserver = (): MockResizeObserverRecord | undefined => (
    resizeInstances[resizeInstances.length - 1]
  )

  const flushNextFrame = (): void => {
    const entries = Array.from(rafCallbacks.entries())
    rafCallbacks.clear()

    for (const [, callback] of entries) {
      callback(performance.now())
    }
  }

  const createAttachedNode = (): HTMLDivElement => {
    const node = document.createElement('div')
    document.body.appendChild(node)
    attachedNodes.push(node)
    return node
  }

  const createDependencies = (
    props: MotionFlipProps = reactive<MotionFlipProps>({ auto: true, disabled: false }),
    initialNode?: HTMLElement,
    actionEnabled = true,
    isActive?: () => boolean,
    sizeChanged = true
  ) => {
    const elementRef = ref<HTMLElement | undefined>(initialNode)

    const action = {
      isEnable: vi.fn(() => actionEnabled),
      isUpdate: vi.fn(() => false),
      go: vi.fn()
    } as unknown as MotionFlipAction

    const elementManager = {
      getElement: vi.fn(() => elementRef.value),
      hasSizeChanged: vi.fn(() => sizeChanged)
    } as unknown as MotionFlipElement

    const items = {
      init: vi.fn(),
      initOriginalSize: vi.fn()
    } as unknown as MotionFlipItems

    const observer = new MotionFlipObserver(
      props,
      () => action,
      () => elementManager,
      () => items,
      isActive
    )

    return { observer, props, elementRef, action, elementManager, items }
  }

  beforeEach(() => {
    instances = []
    resizeInstances = []
    rafCallbacks = new Map()
    nextFrameId = 1

    vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => {
      const id = nextFrameId++
      rafCallbacks.set(id, callback)
      return id
    }))

    vi.stubGlobal('cancelAnimationFrame', vi.fn((id: number) => {
      rafCallbacks.delete(id)
    }))

    class MockMutationObserver {
      observe = vi.fn()
      disconnect = vi.fn()
      takeRecords = vi.fn(() => [])

      constructor(callback: MutationCallback) {
        instances.push({
          callback,
          observe: this.observe,
          disconnect: this.disconnect,
          takeRecords: this.takeRecords
        })
      }
    }

    class MockResizeObserver {
      observe = vi.fn()
      disconnect = vi.fn()
      unobserve = vi.fn()

      constructor(callback: ResizeObserverCallback) {
        resizeInstances.push({
          callback,
          observe: this.observe,
          disconnect: this.disconnect,
          unobserve: this.unobserve
        })
      }
    }

    vi.stubGlobal('MutationObserver', MockMutationObserver)
    vi.stubGlobal('ResizeObserver', MockResizeObserver)
  })

  afterEach(() => {
    while (attachedNodes.length > 0) {
      attachedNodes.pop()?.remove()
    }

    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should expose exact public static and lifecycle signatures', () => {
      const { observer } = createDependencies()

      expectTypeOf(MotionFlipObserver.is).parameters.toEqualTypeOf<[Readonly<MotionFlipProps>?]>()
      expectTypeOf(MotionFlipObserver.is).returns.toEqualTypeOf<boolean>()
      expectTypeOf(observer.onMounted).returns.toEqualTypeOf<void>()
      expectTypeOf(observer.onUnmounted).returns.toEqualTypeOf<void>()
    })

    it('should evaluate static is predicate across all prop combinations including readonly objects', () => {
      const readonlyEnabled = { auto: true, disabled: false } as const
      const readonlyDisabled = { auto: true, disabled: true } as const

      expect(MotionFlipObserver.is()).toBe(false)
      expect(MotionFlipObserver.is(undefined)).toBe(false)
      expect(MotionFlipObserver.is({})).toBe(false)
      expect(MotionFlipObserver.is({ auto: false })).toBe(false)
      expect(MotionFlipObserver.is({ auto: false, disabled: false })).toBe(false)
      expect(MotionFlipObserver.is({ auto: true, disabled: true })).toBe(false)
      expect(MotionFlipObserver.is(readonlyDisabled)).toBe(false)
      expect(MotionFlipObserver.is({ auto: true })).toBe(true)
      expect(MotionFlipObserver.is({ auto: true, disabled: false })).toBe(true)
      expect(MotionFlipObserver.is(readonlyEnabled)).toBe(true)
    })

    it('should keep constructor side-effect free without invoking getters or creating MutationObserver', () => {
      const props = reactive<MotionFlipProps>({ auto: true })
      const actionGetter = vi.fn()
      const elementGetter = vi.fn()
      const itemsGetter = vi.fn()

      new MotionFlipObserver(props, actionGetter, elementGetter, itemsGetter)

      expect(actionGetter).not.toHaveBeenCalled()
      expect(elementGetter).not.toHaveBeenCalled()
      expect(itemsGetter).not.toHaveBeenCalled()
      expect(instances).toHaveLength(0)
    })

    it('should initialize items, observe childList on mount, trigger action.go on mutation, and disconnect on unmount', () => {
      const node = document.createElement('div')
      const { observer, action, items } = createDependencies(
        reactive<MotionFlipProps>({ auto: true, disabled: false }),
        node,
        true
      )

      observer.onMounted()

      expect(items.init).toHaveBeenCalledTimes(1)
      expect(instances).toHaveLength(1)
      expect(getLatestObserver()?.observe).toHaveBeenCalledWith(node, { childList: true })

      getLatestObserver()?.callback([], {} as MutationObserver)
      expect(action.go).toHaveBeenCalledTimes(1)
      expect(getLatestObserver()?.takeRecords).toHaveBeenCalledTimes(1)

      observer.onUnmounted()
      expect(getLatestObserver()?.disconnect).toHaveBeenCalledTimes(1)
    })

    it('should refresh baseline geometry via a single coalesced animation frame on container and window resize', () => {
      const node = createAttachedNode()
      const { observer, items } = createDependencies(
        reactive<MotionFlipProps>({ auto: true, disabled: false }),
        node,
        true,
        () => false
      )

      observer.onMounted()
      expect(resizeInstances).toHaveLength(1)
      expect(getLatestResizeObserver()?.observe).toHaveBeenCalledWith(node)

      // Container resize and window resize in the same frame coalesce into a single RAF
      getLatestResizeObserver()?.callback([], {} as ResizeObserver)
      window.dispatchEvent(new Event('resize'))
      window.dispatchEvent(new Event('resize'))

      expect(rafCallbacks.size).toBe(1)
      expect(items.initOriginalSize).not.toHaveBeenCalled()

      flushNextFrame()
      expect(items.initOriginalSize).toHaveBeenCalledTimes(1)

      // Subsequent window resize schedules another update
      window.dispatchEvent(new Event('resize'))
      expect(rafCallbacks.size).toBe(1)
      flushNextFrame()
      expect(items.initOriginalSize).toHaveBeenCalledTimes(2)

      observer.onUnmounted()
      expect(getLatestResizeObserver()?.disconnect).toHaveBeenCalledTimes(1)
    })

    it('should skip redundant initial ResizeObserver notification when container size did not change on mount and after re-enable', async () => {
      const node = createAttachedNode()
      const props = reactive<MotionFlipProps>({ auto: true, disabled: false })
      const { observer, elementManager, items } = createDependencies(
        props,
        node,
        true,
        () => false,
        false
      )

      observer.onMounted()

      // First ResizeObserver notification with unchanged mount dimensions is skipped
      getLatestResizeObserver()?.callback([], {} as ResizeObserver)
      expect(elementManager.hasSizeChanged).toHaveBeenCalledTimes(1)
      expect(rafCallbacks.size).toBe(0)
      expect(items.initOriginalSize).not.toHaveBeenCalled()

      // Subsequent container resize schedules refresh normally without re-checking hasSizeChanged
      getLatestResizeObserver()?.callback([], {} as ResizeObserver)
      expect(elementManager.hasSizeChanged).toHaveBeenCalledTimes(1)
      expect(rafCallbacks.size).toBe(1)
      flushNextFrame()
      expect(items.initOriginalSize).toHaveBeenCalledTimes(1)

      // Disabling and re-enabling resets isResizeInitialized so the new initial mount notification is also skipped
      props.disabled = true
      await nextTick()
      props.disabled = false
      await nextTick()

      getLatestResizeObserver()?.callback([], {} as ResizeObserver)
      expect(elementManager.hasSizeChanged).toHaveBeenCalledTimes(2)
      expect(rafCallbacks.size).toBe(0)
      expect(items.initOriginalSize).toHaveBeenCalledTimes(1)

      observer.onUnmounted()
    })

    it('should ignore mutations and drain records while manual action.update callback is running', () => {
      const node = createAttachedNode()
      const { observer, action } = createDependencies(
        reactive<MotionFlipProps>({ auto: true, disabled: false }),
        node,
        true
      )
      vi.mocked(action.isUpdate).mockReturnValue(true)

      observer.onMounted()
      getLatestObserver()?.callback([], {} as MutationObserver)

      expect(action.go).not.toHaveBeenCalled()
      expect(getLatestObserver()?.takeRecords).toHaveBeenCalledTimes(1)

      observer.onUnmounted()
    })

    it('should skip refreshing baseline geometry when FLIP animation is active at resize time or when frame executes', () => {
      const node = createAttachedNode()
      let active = true
      const { observer, items } = createDependencies(
        reactive<MotionFlipProps>({ auto: true, disabled: false }),
        node,
        true,
        () => active
      )

      observer.onMounted()

      // Active at event time -> does not schedule RAF
      getLatestResizeObserver()?.callback([], {} as ResizeObserver)
      window.dispatchEvent(new Event('resize'))
      expect(rafCallbacks.size).toBe(0)
      expect(items.initOriginalSize).not.toHaveBeenCalled()

      // Idle at event time, becomes active before RAF fires -> skips initOriginalSize
      active = false
      getLatestResizeObserver()?.callback([], {} as ResizeObserver)
      expect(rafCallbacks.size).toBe(1)

      active = true
      flushNextFrame()
      expect(items.initOriginalSize).not.toHaveBeenCalled()

      observer.onUnmounted()
    })

    it('should cancel pending resize frame and stop ResizeObserver and window resize listener on disable, detach, and unmount', async () => {
      const node = createAttachedNode()
      const { observer, props, elementRef, items } = createDependencies(
        reactive<MotionFlipProps>({ auto: true, disabled: false }),
        node,
        true,
        () => false
      )

      observer.onMounted()
      const firstResizeObserver = getLatestResizeObserver()!

      // Schedule resize frame, then disable before frame executes
      window.dispatchEvent(new Event('resize'))
      expect(rafCallbacks.size).toBe(1)

      props.disabled = true
      await nextTick()
      expect(rafCallbacks.size).toBe(0)
      expect(firstResizeObserver.disconnect).toHaveBeenCalledTimes(1)

      // Window resize while disabled does nothing
      window.dispatchEvent(new Event('resize'))
      expect(rafCallbacks.size).toBe(0)

      // Re-enable, detach element, verify disconnect and cleanup
      props.disabled = false
      await nextTick()
      const secondResizeObserver = getLatestResizeObserver()!
      window.dispatchEvent(new Event('resize'))
      expect(rafCallbacks.size).toBe(1)

      elementRef.value = undefined
      await nextTick()
      expect(rafCallbacks.size).toBe(0)
      expect(secondResizeObserver.disconnect).toHaveBeenCalledTimes(1)

      // Re-attach, schedule resize frame, unmount
      elementRef.value = node
      await nextTick()
      const thirdResizeObserver = getLatestResizeObserver()!
      getLatestResizeObserver()?.callback([], {} as ResizeObserver)
      expect(rafCallbacks.size).toBe(1)

      observer.onUnmounted()
      expect(rafCallbacks.size).toBe(0)
      expect(thirdResizeObserver.disconnect).toHaveBeenCalledTimes(1)

      window.dispatchEvent(new Event('resize'))
      expect(rafCallbacks.size).toBe(0)
      expect(items.initOriginalSize).not.toHaveBeenCalled()
    })
  })

  describe('Boundary values, disabled states, and reactive detachment', () => {
    it('should skip action.go and takeRecords on mutation when action.isEnable returns false', () => {
      const node = document.createElement('div')
      const { observer, action } = createDependencies(
        reactive<MotionFlipProps>({ auto: true }),
        node,
        false
      )

      observer.onMounted()
      getLatestObserver()?.callback([], {} as MutationObserver)

      expect(action.go).not.toHaveBeenCalled()
      expect(getLatestObserver()?.takeRecords).not.toHaveBeenCalled()

      observer.onUnmounted()
    })

    it('should disconnect previous MutationObserver when element detaches to undefined while auto stays enabled', async () => {
      const nodeA = document.createElement('div')
      const nodeB = document.createElement('div')
      const { observer, elementRef, items } = createDependencies(
        reactive<MotionFlipProps>({ auto: true, disabled: false }),
        nodeA,
        true
      )

      observer.onMounted()
      expect(instances).toHaveLength(1)
      const firstObserver = instances[0]!
      expect(firstObserver.observe).toHaveBeenCalledWith(nodeA, { childList: true })

      // Detaching element must immediately disconnect existing MutationObserver
      elementRef.value = undefined
      await nextTick()
      expect(firstObserver.disconnect).toHaveBeenCalledTimes(1)
      expect(instances).toHaveLength(1)
      expect(items.init).toHaveBeenCalledTimes(1)

      // Re-attaching a new element re-initializes items and starts a fresh observer
      elementRef.value = nodeB
      await nextTick()
      expect(instances).toHaveLength(2)
      expect(items.init).toHaveBeenCalledTimes(2)
      expect(instances[1]?.observe).toHaveBeenCalledWith(nodeB, { childList: true })

      observer.onUnmounted()
      expect(instances[1]?.disconnect).toHaveBeenCalledTimes(1)
    })

    it('should react to auto, disabled, and element changes and stop watcher on unmount', async () => {
      const nodeA = document.createElement('div')
      const nodeB = document.createElement('div')
      const { observer, props, elementRef } = createDependencies(
        reactive<MotionFlipProps>({ auto: false, disabled: false }),
        nodeA,
        true
      )

      observer.onMounted()
      expect(instances).toHaveLength(0)

      props.auto = true
      await nextTick()
      expect(instances).toHaveLength(1)
      expect(instances[0]?.observe).toHaveBeenCalledWith(nodeA, { childList: true })

      elementRef.value = nodeB
      await nextTick()
      expect(instances[0]?.disconnect).toHaveBeenCalledTimes(1)
      expect(instances).toHaveLength(2)
      expect(instances[1]?.observe).toHaveBeenCalledWith(nodeB, { childList: true })

      props.disabled = true
      await nextTick()
      expect(instances[1]?.disconnect).toHaveBeenCalledTimes(1)

      props.disabled = false
      await nextTick()
      expect(instances).toHaveLength(3)
      expect(instances[2]?.observe).toHaveBeenCalledWith(nodeB, { childList: true })

      observer.onUnmounted()
      expect(instances[2]?.disconnect).toHaveBeenCalledTimes(1)

      // Watchers must remain stopped after unmount
      props.disabled = true
      await nextTick()
      props.disabled = false
      await nextTick()
      expect(instances).toHaveLength(3)
    })
  })

  describe('Lifecycle, SSR isolation, and resource cleanup', () => {
    it('should not leak duplicate observers or watchers on repeated onMounted calls', async () => {
      const node = document.createElement('div')
      const { observer, props } = createDependencies(
        reactive<MotionFlipProps>({ auto: true, disabled: false }),
        node,
        true
      )

      observer.onMounted()
      expect(instances).toHaveLength(1)

      observer.onMounted()
      expect(instances[0]?.disconnect).toHaveBeenCalledTimes(1)
      expect(instances).toHaveLength(2)

      // Single watcher should trigger only one reconnect on prop toggle
      props.disabled = true
      await nextTick()
      expect(instances[1]?.disconnect).toHaveBeenCalledTimes(1)

      props.disabled = false
      await nextTick()
      expect(instances).toHaveLength(3)

      observer.onUnmounted()
      expect(instances[2]?.disconnect).toHaveBeenCalledTimes(1)
    })

    it('should stop reactive watcher via DesignLifecycleAbstract.stopAll()', async () => {
      const node = document.createElement('div')
      const { observer, props } = createDependencies(
        reactive<MotionFlipProps>({ auto: false, disabled: false }),
        node,
        true
      )

      observer.onMounted()
      expect(instances).toHaveLength(0)

      observer.stopAll()

      props.auto = true
      await nextTick()
      expect(instances).toHaveLength(0)
    })

    it('should isolate observers and lifecycle state across independent instances', () => {
      const nodeFirst = document.createElement('div')
      const nodeSecond = document.createElement('div')
      const first = createDependencies(reactive<MotionFlipProps>({ auto: true }), nodeFirst, true)
      const second = createDependencies(reactive<MotionFlipProps>({ auto: true }), nodeSecond, true)

      first.observer.onMounted()
      second.observer.onMounted()
      expect(instances).toHaveLength(2)

      first.observer.onUnmounted()
      expect(instances[0]?.disconnect).toHaveBeenCalledTimes(1)
      expect(instances[1]?.disconnect).not.toHaveBeenCalled()

      instances[1]?.callback([], {} as MutationObserver)
      expect(first.action.go).not.toHaveBeenCalled()
      expect(second.action.go).toHaveBeenCalledTimes(1)

      second.observer.onUnmounted()
      expect(instances[1]?.disconnect).toHaveBeenCalledTimes(1)
    })

    it('should execute safely in non-DOM SSR environments without MutationObserver or element', async () => {
      vi.stubGlobal('MutationObserver', undefined)
      const node = document.createElement('div')
      const { observer, props, items } = createDependencies(
        reactive<MotionFlipProps>({ auto: true, disabled: false }),
        node,
        true
      )

      expect(() => observer.onMounted()).not.toThrow()
      expect(items.init).not.toHaveBeenCalled()

      props.disabled = true
      await nextTick()
      props.disabled = false
      await nextTick()
      expect(items.init).not.toHaveBeenCalled()

      expect(() => observer.onUnmounted()).not.toThrow()

      // Missing element with MutationObserver present also stays safe
      const noElement = createDependencies(
        reactive<MotionFlipProps>({ auto: true, disabled: false }),
        undefined,
        true
      )
      expect(() => noElement.observer.onMounted()).not.toThrow()
      expect(noElement.items.init).not.toHaveBeenCalled()
      expect(() => noElement.observer.onUnmounted()).not.toThrow()
    })
  })
})

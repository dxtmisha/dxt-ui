// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as functional from '@dxtmisha/functional'

import { type ResizeObserverBatchItem, ResizeObserverInstance } from '../ResizeObserverInstance'

describe('ResizeObserverInstance', () => {
  const originalResizeObserver = globalThis.ResizeObserver
  const originalRequestAnimationFrame = window.requestAnimationFrame
  const originalCancelAnimationFrame = window.cancelAnimationFrame

  afterEach(() => {
    globalThis.ResizeObserver = originalResizeObserver
    window.requestAnimationFrame = originalRequestAnimationFrame
    window.cancelAnimationFrame = originalCancelAnimationFrame
    vi.restoreAllMocks()
  })

  it('should share one native ResizeObserver, flush in read-then-write phases, and disconnect when last target unsubscribes', () => {
    let observerCallback: ResizeObserverCallback | undefined
    let constructorCalls = 0
    const observeSpy = vi.fn()
    const unobserveSpy = vi.fn()
    const disconnectSpy = vi.fn()

    class MockResizeObserver {
      constructor(callback: ResizeObserverCallback) {
        constructorCalls += 1
        observerCallback = callback
      }

      observe = observeSpy
      unobserve = unobserveSpy
      disconnect = disconnectSpy
    }

    globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver
    window.requestAnimationFrame = (callback) => {
      callback(0)
      return 1
    }

    const order: string[] = []
    const firstSubscriber: ResizeObserverBatchItem = {
      measure: () => {
        order.push('measure-1')
        return true
      },
      apply: () => {
        order.push('apply-1')
      }
    }
    const secondSubscriber: ResizeObserverBatchItem = {
      measure: () => {
        order.push('measure-2')
        return false
      },
      apply: () => {
        order.push('apply-2')
      }
    }

    const manager = new ResizeObserverInstance()
    const firstElement = document.createElement('div')
    const secondElement = document.createElement('div')
    const firstTargets = new Set<Element>()
    const secondTargets = new Set<Element>()

    manager.sync(firstTargets, new Set([firstElement]), firstSubscriber)
    manager.sync(secondTargets, new Set([secondElement]), secondSubscriber)

    expect(constructorCalls).toBe(1)
    expect(observeSpy).toHaveBeenCalledTimes(2)

    observerCallback?.(
      [
        { target: firstElement } as unknown as ResizeObserverEntry,
        { target: secondElement } as unknown as ResizeObserverEntry
      ],
      {} as ResizeObserver
    )

    // Both measures run before any apply; secondSubscriber returning false skips apply
    expect(order).toEqual(['measure-1', 'measure-2', 'apply-1'])

    manager.unobserveAll(firstTargets, firstSubscriber)
    expect(unobserveSpy).toHaveBeenCalledWith(firstElement)
    expect(disconnectSpy).not.toHaveBeenCalled()

    manager.unobserveAll(secondTargets, secondSubscriber)
    expect(unobserveSpy).toHaveBeenCalledWith(secondElement)
    expect(disconnectSpy).toHaveBeenCalledTimes(1)
  })

  it('should cancel pending animation frame when the last queued subscriber is removed', () => {
    let observerCallback: ResizeObserverCallback | undefined
    let queuedFrame: FrameRequestCallback | undefined
    const cancelSpy = vi.fn()

    class MockResizeObserver {
      constructor(callback: ResizeObserverCallback) {
        observerCallback = callback
      }

      observe = vi.fn()
      unobserve = vi.fn()
      disconnect = vi.fn()
    }

    globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver
    window.requestAnimationFrame = (callback) => {
      queuedFrame = callback
      return 42
    }
    window.cancelAnimationFrame = cancelSpy

    const manager = new ResizeObserverInstance()
    const element = document.createElement('div')
    const targets = new Set<Element>()
    const subscriber: ResizeObserverBatchItem = {
      measure: vi.fn(() => true),
      apply: vi.fn()
    }

    manager.sync(targets, new Set([element]), subscriber)
    observerCallback?.([{ target: element } as unknown as ResizeObserverEntry], {} as ResizeObserver)
    expect(queuedFrame).toBeDefined()

    manager.unobserveAll(targets, subscriber)
    expect(cancelSpy).toHaveBeenCalledWith(42)
  })

  it('should re-observe previously tracked elements after disconnect', () => {
    const observeSpy = vi.fn()
    const disconnectSpy = vi.fn()

    class MockResizeObserver {
      observe = observeSpy
      unobserve = vi.fn()
      disconnect = disconnectSpy
    }

    globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver

    const manager = new ResizeObserverInstance()
    const element = document.createElement('div')
    const subscriber: ResizeObserverBatchItem = {
      measure: vi.fn(() => false),
      apply: vi.fn()
    }

    manager.observe(element, subscriber)
    expect(observeSpy).toHaveBeenCalledTimes(1)

    manager.disconnect()
    expect(disconnectSpy).toHaveBeenCalledTimes(1)

    manager.observe(element, subscriber)
    expect(observeSpy).toHaveBeenCalledTimes(2)
  })

  it('should no-op safely outside DOM runtime and without ResizeObserver', () => {
    vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
    const manager = new ResizeObserverInstance()
    const element = document.createElement('div')
    const targets = new Set<Element>()
    const subscriber: ResizeObserverBatchItem = {
      measure: vi.fn(() => false),
      apply: vi.fn()
    }

    expect(() => manager.sync(targets, new Set([element]), subscriber)).not.toThrow()
    expect(targets.size).toBe(0)
    expect(() => manager.disconnect()).not.toThrow()
  })
})

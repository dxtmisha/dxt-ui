import { createSSRApp, defineComponent, effectScope, getCurrentScope, h, nextTick, onScopeDispose, ref, watch, type EffectScope } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import * as functionalBasic from '@dxtmisha/functional-basic'
import { type ElementOrWindow, EventItem } from '@dxtmisha/functional-basic'
import { DesignLifecycleAbstract, type DesignLifecycleEventItem } from '../DesignLifecycleAbstract'

/**
 * Concrete lifecycle dependency with instance-owned state.
 *
 * Конкретная зависимость жизненного цикла с собственным состоянием.
 */
class LifecycleDependency extends DesignLifecycleAbstract {
  /** Callback history / История вызовов */
  readonly history: string[] = []
  /** Last effect scope passed to callbacks / Последняя область эффектов, переданная в обработчики */
  lastScope?: EffectScope

  /** Mount callback / Обработчик монтирования */
  override readonly onMounted = (scope?: EffectScope): void => {
    this.history.push('mounted')
    this.lastScope = scope
  }

  /** Unmount callback / Обработчик демонтирования */
  override readonly onUnmounted = (scope?: EffectScope): void => {
    this.history.push('unmounted')
    this.lastScope = scope
  }
}

/**
 * Dependency using built-in watcher and animation frame registration helpers.
 *
 * Зависимость, использующая встроенные хелперы регистрации наблюдателей и кадров анимации.
 */
class WatcherDependency extends DesignLifecycleAbstract {
  readonly source = ref(0)
  readonly secondary = ref('init')
  readonly observed: string[] = []

  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(this.source, value => this.observed.push(`source:${value}`)),
      undefined,
      watch(this.secondary, value => this.observed.push(`secondary:${value}`))
    )
  }

  /** Exposes lazy watchStops state for testing / Возвращает состояние ленивого watchStops для тестов */
  hasWatchStops(): boolean {
    return this.watchStops !== undefined
  }

  /** Exposes lazy animationFrameStops state for testing / Возвращает состояние ленивого animationFrameStops для тестов */
  hasAnimationFrames(): boolean {
    return this.animationFrameStops !== undefined
  }

  /** Registers arbitrary stop handles for boundary testing / Регистрирует произвольные функции остановки для граничных тестов */
  addStops(...stops: ((() => void) | undefined)[]): this {
    return this.registerWatch(...stops)
  }

  /** Registers arbitrary frame IDs for boundary testing / Регистрирует произвольные идентификаторы кадров для граничных тестов */
  addFrames(...frames: (number | undefined)[]): this {
    return this.registerAnimationFrame(...frames)
  }

  /** Exposes protected startAnimationFrame helper for testing / Открывает защищённый метод startAnimationFrame для тестов */
  runFrame(callback: FrameRequestCallback, isSsr?: boolean): this {
    return this.startAnimationFrame(callback, isSsr)
  }

  /** Exposes protected removeAnimationFrame helper for testing / Открывает защищённый метод removeAnimationFrame для тестов */
  deleteFrame(frame?: number): void {
    this.removeAnimationFrame(frame)
  }

  /** Exposes lazy eventStops state for testing / Возвращает состояние ленивого eventStops для тестов */
  hasEventStops(): boolean {
    return this.eventStops !== undefined
  }

  /** Exposes protected hasEventItem helper for testing / Открывает защищённый метод hasEventItem для тестов */
  hasEvents(name: string): boolean {
    return this.hasEventItem(name)
  }

  /** Exposes protected getEventItem helper for testing / Открывает защищённый метод getEventItem для тестов */
  readEvent<
    E extends ElementOrWindow = ElementOrWindow,
    O extends Event = Event,
    D extends Record<string, unknown> = Record<string, unknown>
  >(name: string): EventItem<E, O, D> | undefined {
    return this.getEventItem<E, O, D>(name)
  }

  /** Registers a lazy EventItem factory by name for testing / Регистрирует ленивую фабрику EventItem по имени для тестов */
  addEvent<
    E extends ElementOrWindow = ElementOrWindow,
    O extends Event = Event,
    D extends Record<string, unknown> = Record<string, unknown>
  >(
    name: string,
    callback: () => EventItem<E, O, D>,
    isStart?: boolean
  ): this {
    return this.registerEventItem(name, callback, isStart)
  }

  /** Exposes protected removeEventItem helper for testing / Открывает защищённый метод removeEventItem для тестов */
  deleteEvents(...names: string[]): this {
    return this.removeEventItem(...names)
  }

  /** Exposes protected resetEventItem helper for testing / Открывает защищённый метод resetEventItem для тестов */
  clearEvents(...names: string[]): this {
    return this.resetEventItem(...names)
  }

  /** Exposes protected startEventItem helper for testing / Открывает защищённый метод startEventItem для тестов */
  runEvents(...names: string[]): this {
    return this.startEventItem(...names)
  }
}

/**
 * Dependency leaving both optional callbacks unimplemented.
 *
 * Зависимость без реализаций обоих необязательных обработчиков.
 */
class EmptyDependency extends DesignLifecycleAbstract {}

describe('DesignLifecycleAbstract', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Initialization, optional callbacks, and types', () => {
    it('allows dependencies to omit both synchronous callbacks and preserves exact types', () => {
      const dependency = new EmptyDependency()
      expect(dependency).toBeInstanceOf(DesignLifecycleAbstract)
      expect(dependency.onMounted).toBeUndefined()
      expect(dependency.onUnmounted).toBeUndefined()
      expect(dependency.stopAll()).toBe(dependency)
      expect(dependency.setScope()).toBe(dependency)
      expect(dependency.stopWatch()).toBe(dependency)
      expect(dependency.stopAnimationFrame()).toBe(dependency)
      expect(dependency.stopEventAll()).toBe(dependency)
      expect(dependency.stopEventItem()).toBe(dependency)
      expectTypeOf<DesignLifecycleAbstract['onMounted']>().toEqualTypeOf<((scope?: EffectScope) => void) | undefined>()
      expectTypeOf<DesignLifecycleAbstract['onUnmounted']>().toEqualTypeOf<((scope?: EffectScope) => void) | undefined>()
      expectTypeOf(dependency.setScope()).toEqualTypeOf<EmptyDependency>()
      expectTypeOf(dependency.stopAll()).toEqualTypeOf<EmptyDependency>()
      expectTypeOf(dependency.stopWatch()).toEqualTypeOf<EmptyDependency>()
      expectTypeOf(dependency.stopAnimationFrame()).toEqualTypeOf<EmptyDependency>()
      expectTypeOf(dependency.stopEventAll()).toEqualTypeOf<EmptyDependency>()
      expectTypeOf(dependency.stopEventItem()).toEqualTypeOf<EmptyDependency>()
      expectTypeOf<DesignLifecycleEventItem['callback']>().toEqualTypeOf<() => EventItem>()
      expectTypeOf<DesignLifecycleEventItem['item']>().toEqualTypeOf<EventItem | undefined>()
    })

    it('keeps initialization lazy and invokes callbacks with their instance state', () => {
      const dependency = new LifecycleDependency()
      const scope = effectScope()
      expect(dependency.history).toEqual([])
      dependency.onMounted(scope)
      expect(dependency.lastScope).toBe(scope)
      dependency.onUnmounted(scope)
      expect(dependency.lastScope).toBe(scope)
      expect(dependency.history).toEqual(['mounted', 'unmounted'])
      scope.stop()
    })

    it('keeps callback state isolated between dependencies', () => {
      const first = new LifecycleDependency()
      const second = new LifecycleDependency()
      first.onMounted()
      expect(first.history).toEqual(['mounted'])
      expect(second.history).toEqual([])
      second.onUnmounted()
      expect(second.history).toEqual(['unmounted'])
      expect(first.history).toEqual(['mounted'])
    })

    it('distinguishes real instances from duck-typed plain objects via instanceof', () => {
      const plainObject = {
        onMounted: () => {},
        onUnmounted: () => {}
      }
      expect(plainObject instanceof DesignLifecycleAbstract).toBe(false)
    })
  })

  describe('Watcher registration (registerWatch / stopWatch) and lazy allocation', () => {
    it('keeps watchStops undefined until a real stop handle is registered and resets to undefined after stopWatch()', () => {
      const dependency = new WatcherDependency()

      expect(dependency.hasWatchStops()).toBe(false)

      // Calling registerWatch with no arguments or only undefined does not allocate watchStops
      expect(dependency.addStops()).toBe(dependency)
      expect(dependency.addStops(undefined, undefined)).toBe(dependency)
      expect(dependency.hasWatchStops()).toBe(false)

      const stopSpy = vi.fn()
      dependency.addStops(undefined, stopSpy)
      expect(dependency.hasWatchStops()).toBe(true)

      expect(dependency.stopWatch()).toBe(dependency)
      expect(stopSpy).toHaveBeenCalledTimes(1)
      expect(dependency.hasWatchStops()).toBe(false)

      // Repeated stopWatch() is a safe no-op
      expect(dependency.stopWatch()).toBe(dependency)
      expect(stopSpy).toHaveBeenCalledTimes(1)
    })

    it('deduplicates repeated onMounted calls and stops registered watchers via stopWatch()', async () => {
      const dependency = new WatcherDependency()
      dependency.onMounted()
      dependency.onMounted()

      dependency.source.value = 1
      dependency.secondary.value = 'updated'
      await nextTick()
      expect(dependency.observed).toEqual(['source:1', 'secondary:updated'])

      dependency.stopWatch()

      dependency.source.value = 2
      dependency.secondary.value = 'ignored'
      await nextTick()
      expect(dependency.observed).toEqual(['source:1', 'secondary:updated'])
    })

    it('invokes stop handles in registration order and handles re-entrant stopWatch() safely', () => {
      const order: string[] = []
      const dependency = new WatcherDependency()

      dependency.addStops(
        () => {
          order.push('first')
          dependency.stopWatch()
        },
        () => {
          order.push('second')
        }
      )

      dependency.stopWatch()
      expect(order).toEqual(['first', 'second'])
      expect(dependency.hasWatchStops()).toBe(false)
    })
  })

  describe('Animation frame registration (registerAnimationFrame / startAnimationFrame / stopAnimationFrame)', () => {
    it('keeps animationFrameStops undefined until a valid frame ID (including 0) is registered and resets after stopAnimationFrame()', () => {
      vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(true)
      const cancelSpy = vi.fn()
      vi.stubGlobal('cancelAnimationFrame', cancelSpy)

      const dependency = new WatcherDependency()

      expect(dependency.hasAnimationFrames()).toBe(false)
      expect(dependency.addFrames()).toBe(dependency)
      expect(dependency.addFrames(undefined, undefined)).toBe(dependency)
      expect(dependency.hasAnimationFrames()).toBe(false)

      dependency.addFrames(0, undefined, 7)
      expect(dependency.hasAnimationFrames()).toBe(true)

      expect(dependency.stopAnimationFrame()).toBe(dependency)
      expect(cancelSpy).toHaveBeenNthCalledWith(1, 0)
      expect(cancelSpy).toHaveBeenNthCalledWith(2, 7)
      expect(dependency.hasAnimationFrames()).toBe(false)

      // Repeated stopAnimationFrame() is a safe no-op
      expect(dependency.stopAnimationFrame()).toBe(dependency)
      expect(cancelSpy).toHaveBeenCalledTimes(2)
    })

    it('coalesces pending frames on repeated startAnimationFrame calls and clears ID before invoking callback', () => {
      vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(true)
      let nextFrameId = 0
      const callbacks = new Map<number, FrameRequestCallback>()
      const cancelSpy = vi.fn((frameId: number) => {
        callbacks.delete(frameId)
      })

      vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        const id = ++nextFrameId
        callbacks.set(id, callback)
        return id
      })
      vi.stubGlobal('cancelAnimationFrame', cancelSpy)

      const dependency = new WatcherDependency()
      const firstCallback = vi.fn()
      const secondCallback = vi.fn(() => {
        // Pending state is cleared before callback runs, allowing re-entrant scheduling
        expect(dependency.hasAnimationFrames()).toBe(false)
        dependency.runFrame(thirdCallback)
      })
      const thirdCallback = vi.fn()

      dependency.runFrame(firstCallback)
      expect(dependency.hasAnimationFrames()).toBe(true)

      dependency.runFrame(secondCallback)
      expect(cancelSpy).toHaveBeenCalledWith(1)
      expect(firstCallback).not.toHaveBeenCalled()

      callbacks.get(2)?.(16)
      expect(secondCallback).toHaveBeenCalledWith(16)
      expect(dependency.hasAnimationFrames()).toBe(true)

      callbacks.get(3)?.(32)
      expect(thirdCallback).toHaveBeenCalledWith(32)
      expect(dependency.hasAnimationFrames()).toBe(false)

      // Unmount cleanup does not cancel already-completed frames
      cancelSpy.mockClear()
      dependency.stopAnimationFrame()
      expect(cancelSpy).not.toHaveBeenCalled()
    })

    it('skips requestAnimationFrame and cancelAnimationFrame when isDomRuntime returns false unless isSsr is true', () => {
      vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(false)
      const rafSpy = vi.fn()
      const cancelSpy = vi.fn()
      const skippedCallback = vi.fn()
      const ssrCallback = vi.fn()

      vi.stubGlobal('requestAnimationFrame', rafSpy)
      vi.stubGlobal('cancelAnimationFrame', cancelSpy)

      const dependency = new WatcherDependency()
      dependency.addFrames(42)
      dependency.runFrame(skippedCallback)

      expect(rafSpy).not.toHaveBeenCalled()
      expect(cancelSpy).not.toHaveBeenCalled()
      expect(skippedCallback).not.toHaveBeenCalled()
      expect(dependency.hasAnimationFrames()).toBe(false)

      dependency.runFrame(ssrCallback, true)
      expect(rafSpy).not.toHaveBeenCalled()
      expect(ssrCallback).toHaveBeenCalledTimes(1)
      expect(ssrCallback).toHaveBeenCalledWith(0)
      expect(dependency.hasAnimationFrames()).toBe(false)
    })

    it('removes a single frame via removeAnimationFrame and isolates frames across instances', () => {
      vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(true)
      const cancelSpy = vi.fn()
      vi.stubGlobal('cancelAnimationFrame', cancelSpy)

      const first = new WatcherDependency()
      const second = new WatcherDependency()

      first.addFrames(0, 12)
      second.addFrames(24)

      first.deleteFrame(undefined)
      first.deleteFrame(0)
      expect(first.hasAnimationFrames()).toBe(true)
      expect(second.hasAnimationFrames()).toBe(true)

      first.stopAnimationFrame()
      expect(cancelSpy).toHaveBeenCalledTimes(1)
      expect(cancelSpy).toHaveBeenCalledWith(12)
      expect(first.hasAnimationFrames()).toBe(false)
      expect(second.hasAnimationFrames()).toBe(true)

      second.stopAnimationFrame()
      expect(cancelSpy).toHaveBeenCalledTimes(2)
      expect(cancelSpy).toHaveBeenLastCalledWith(24)
      expect(second.hasAnimationFrames()).toBe(false)
    })

    it('handles synchronous requestAnimationFrame callbacks without TDZ errors or stale frame IDs', () => {
      vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(true)
      const cancelSpy = vi.fn()
      let nextFrameId = 0

      vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        callback(16)
        return ++nextFrameId
      })
      vi.stubGlobal('cancelAnimationFrame', cancelSpy)

      const dependency = new WatcherDependency()
      const callback = vi.fn()

      expect(() => dependency.runFrame(callback)).not.toThrow()
      expect(callback).toHaveBeenCalledTimes(1)
      expect(callback).toHaveBeenCalledWith(16)
      expect(dependency.hasAnimationFrames()).toBe(false)

      dependency.stopAnimationFrame()
      expect(cancelSpy).not.toHaveBeenCalled()
    })

    it('clears animationFrameStops via single-element fast path without dropping unrelated frame IDs', () => {
      vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(true)
      const cancelSpy = vi.fn()
      vi.stubGlobal('cancelAnimationFrame', cancelSpy)

      const dependency = new WatcherDependency()

      // Removing a missing frame from a single-element list must preserve the tracked frame
      dependency.addFrames(0)
      dependency.deleteFrame(99)
      expect(dependency.hasAnimationFrames()).toBe(true)

      // Removing the sole tracked frame (including ID 0) resets animationFrameStops to undefined
      dependency.deleteFrame(0)
      expect(dependency.hasAnimationFrames()).toBe(false)

      dependency.stopAnimationFrame()
      expect(cancelSpy).not.toHaveBeenCalled()
    })

    it('preserves inner frame when a synchronous requestAnimationFrame callback schedules a follow-up frame', () => {
      vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(true)
      let nextFrameId = 0
      const pending = new Map<number, FrameRequestCallback>()
      const cancelSpy = vi.fn((frameId: number) => {
        pending.delete(frameId)
      })

      vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        const id = ++nextFrameId

        if (id === 1) {
          callback(16)
        } else {
          pending.set(id, callback)
        }

        return id
      })
      vi.stubGlobal('cancelAnimationFrame', cancelSpy)

      const dependency = new WatcherDependency()
      const followUp = vi.fn()

      dependency.runFrame(() => {
        dependency.runFrame(followUp)
      })

      expect(dependency.hasAnimationFrames()).toBe(true)
      expect(pending.has(2)).toBe(true)

      dependency.stopAnimationFrame()
      expect(cancelSpy).toHaveBeenCalledTimes(1)
      expect(cancelSpy).toHaveBeenCalledWith(2)
      expect(dependency.hasAnimationFrames()).toBe(false)
    })
  })

  describe('Event item registration (hasEventItem / getEventItem / registerEventItem / startEventItem / stopEventAll / stopEventItem / resetEventItem / removeEventItem)', () => {
    it('keeps eventStops undefined until registered, instantiates lazily via getEventItem()/startEventItem(), pauses via stopEventItem(), and clears via stopEventAll()', () => {
      const dependency = new WatcherDependency()

      expect(dependency.hasEventStops()).toBe(false)
      expect(dependency.hasEvents('first')).toBe(false)
      expect(dependency.readEvent('first')).toBeUndefined()
      expect(dependency.runEvents()).toBe(dependency)
      expect(dependency.runEvents('first')).toBe(dependency)
      expect(dependency.stopEventItem()).toBe(dependency)
      expect(dependency.clearEvents()).toBe(dependency)
      expect(dependency.deleteEvents()).toBe(dependency)
      expect(dependency.hasEventStops()).toBe(false)
      expect(dependency.hasEvents('first')).toBe(false)

      const firstEvent = new EventItem(undefined, 'click')
      const secondEvent = new EventItem<HTMLElement, KeyboardEvent>(undefined, 'keydown')
      const autoStartEvent = new EventItem(undefined, 'scroll')
      const firstFactory = vi.fn(() => firstEvent)
      const secondFactory = vi.fn(() => secondEvent)
      const autoStartFactory = vi.fn(() => autoStartEvent)

      const firstStartSpy = vi.spyOn(firstEvent, 'start')
      const firstStopSpy = vi.spyOn(firstEvent, 'stop')
      const secondStartSpy = vi.spyOn(secondEvent, 'start')
      const secondStopSpy = vi.spyOn(secondEvent, 'stop')
      const autoStartSpy = vi.spyOn(autoStartEvent, 'start')

      expect(dependency.addEvent('first', firstFactory)).toBe(dependency)
      expect(dependency.addEvent('second', secondFactory)).toBe(dependency)
      expect(firstFactory).not.toHaveBeenCalled()
      expect(secondFactory).not.toHaveBeenCalled()
      expect(firstStartSpy).not.toHaveBeenCalled()

      expect(dependency.addEvent('auto', autoStartFactory, true)).toBe(dependency)
      expect(autoStartFactory).toHaveBeenCalledTimes(1)
      expect(autoStartSpy).toHaveBeenCalledTimes(1)
      dependency.deleteEvents('auto')

      expectTypeOf(dependency.addEvent('second', secondFactory)).toEqualTypeOf<WatcherDependency>()

      expect(dependency.hasEventStops()).toBe(true)
      expect(dependency.hasEvents('first')).toBe(true)
      expect(dependency.hasEvents('second')).toBe(true)
      expect(dependency.hasEvents('missing')).toBe(false)

      // Calling stopEventItem() before instantiation does not invoke factories
      expect(dependency.stopEventItem('first')).toBe(dependency)
      expect(dependency.stopEventItem()).toBe(dependency)
      expect(firstFactory).not.toHaveBeenCalled()
      expect(secondFactory).not.toHaveBeenCalled()
      expect(firstStopSpy).not.toHaveBeenCalled()

      // First getEventItem() call invokes factory once and caches the result
      expect(dependency.readEvent('first')).toBe(firstEvent)
      expect(dependency.readEvent('first')).toBe(firstEvent)
      expect(firstFactory).toHaveBeenCalledTimes(1)
      expect(dependency.readEvent('missing')).toBeUndefined()

      // Pausing specific identifier(s) via stopEventItem() stops only instantiated events and retains them
      expect(dependency.stopEventItem('first')).toBe(dependency)
      expect(firstStopSpy).toHaveBeenCalledTimes(1)
      expect(secondStopSpy).not.toHaveBeenCalled()
      expect(dependency.hasEvents('first')).toBe(true)

      // Start only a single event by identifier
      expect(dependency.runEvents('first')).toBe(dependency)
      expect(firstStartSpy).toHaveBeenCalledTimes(1)
      expect(secondStartSpy).not.toHaveBeenCalled()
      expect(secondFactory).not.toHaveBeenCalled()

      // Start all registered events when no identifiers are passed (lazily instantiating second)
      expect(dependency.runEvents()).toBe(dependency)
      expect(firstStartSpy).toHaveBeenCalledTimes(2)
      expect(secondFactory).toHaveBeenCalledTimes(1)
      expect(secondStartSpy).toHaveBeenCalledTimes(1)
      expectTypeOf(dependency.readEvent<HTMLElement, KeyboardEvent>('second')).toEqualTypeOf<EventItem<HTMLElement, KeyboardEvent, Record<string, unknown>> | undefined>()

      // Pausing all via stopEventItem() without arguments stops all instantiated listeners while retaining entries
      expect(dependency.stopEventItem()).toBe(dependency)
      expect(firstStopSpy).toHaveBeenCalledTimes(2)
      expect(secondStopSpy).toHaveBeenCalledTimes(1)
      expect(dependency.hasEventStops()).toBe(true)

      // Start multiple events by identifier list (ignoring missing keys)
      expect(dependency.runEvents('first', 'second', 'missing')).toBe(dependency)
      expect(firstStartSpy).toHaveBeenCalledTimes(3)
      expect(secondStartSpy).toHaveBeenCalledTimes(2)
      expect(secondFactory).toHaveBeenCalledTimes(1)

      // Stopping and clearing all via stopEventAll() stops listeners and resets eventStops to undefined
      expect(dependency.stopEventAll()).toBe(dependency)
      expect(firstStopSpy).toHaveBeenCalledTimes(3)
      expect(secondStopSpy).toHaveBeenCalledTimes(2)
      expect(dependency.hasEventStops()).toBe(false)
      expect(dependency.hasEvents('first')).toBe(false)

      // Repeated stopEventAll() is a safe no-op
      expect(dependency.stopEventAll()).toBe(dependency)
      expect(firstStopSpy).toHaveBeenCalledTimes(3)
    })

    it('clears cached item instances via resetEventItem() while keeping factories for lazy re-creation', () => {
      const dependency = new WatcherDependency()
      const createdFirst: EventItem[] = []
      const createdSecond: EventItem[] = []
      const stopSpies: ReturnType<typeof vi.spyOn>[] = []

      const firstFactory = vi.fn(() => {
        const instance = new EventItem(undefined, 'click')
        stopSpies.push(vi.spyOn(instance, 'stop'))
        createdFirst.push(instance)
        return instance
      })
      const secondFactory = vi.fn(() => {
        const instance = new EventItem(undefined, 'scroll')
        stopSpies.push(vi.spyOn(instance, 'stop'))
        createdSecond.push(instance)
        return instance
      })

      dependency
        .addEvent('first', firstFactory)
        .addEvent('second', secondFactory)

      // Resetting uninstantiated entries does not invoke factories
      expect(dependency.clearEvents('first')).toBe(dependency)
      expect(dependency.clearEvents()).toBe(dependency)
      expect(firstFactory).not.toHaveBeenCalled()
      expect(secondFactory).not.toHaveBeenCalled()

      // Instantiate both, then reset only 'first'
      dependency.runEvents()
      expect(createdFirst).toHaveLength(1)
      expect(createdSecond).toHaveLength(1)

      expect(dependency.clearEvents('first')).toBe(dependency)
      expect(stopSpies[0]).toHaveBeenCalledTimes(1)
      expect(stopSpies[1]).not.toHaveBeenCalled()
      expect(dependency.hasEvents('first')).toBe(true)

      // Next getEventItem('first') creates a fresh instance, while 'second' returns cached one
      const recreatedFirst = dependency.readEvent('first')
      expect(recreatedFirst).toBe(createdFirst[1])
      expect(recreatedFirst).not.toBe(createdFirst[0])
      expect(dependency.readEvent('second')).toBe(createdSecond[0])
      expect(firstFactory).toHaveBeenCalledTimes(2)
      expect(secondFactory).toHaveBeenCalledTimes(1)

      // Calling resetEventItem() with no arguments stops and clears cached items for all entries
      expect(dependency.clearEvents()).toBe(dependency)
      expect(stopSpies[2]).toHaveBeenCalledTimes(1)
      expect(stopSpies[1]).toHaveBeenCalledTimes(1)
      expect(dependency.hasEvents('first')).toBe(true)
      expect(dependency.hasEvents('second')).toBe(true)

      // Subsequent startEventItem() lazily recreates both items
      dependency.runEvents()
      expect(firstFactory).toHaveBeenCalledTimes(3)
      expect(secondFactory).toHaveBeenCalledTimes(2)
    })

    it('ignores duplicate keys on registerEventItem(), skips factory on unused cleanup, and supports removeEventItem() by name or for all entries', () => {
      const dependency = new WatcherDependency()
      const firstEvent = new EventItem(undefined, 'resize')
      const ignoredEvent = new EventItem(undefined, 'resize')
      const replacementEvent = new EventItem(undefined, 'resize')
      const secondEvent = new EventItem(undefined, 'scroll')

      const firstFactory = vi.fn(() => firstEvent)
      const ignoredFactory = vi.fn(() => ignoredEvent)
      const replacementFactory = vi.fn(() => replacementEvent)
      const secondFactory = vi.fn(() => secondEvent)

      const firstStartSpy = vi.spyOn(firstEvent, 'start')
      const firstStopSpy = vi.spyOn(firstEvent, 'stop')
      const replacementStopSpy = vi.spyOn(replacementEvent, 'stop')
      const secondStopSpy = vi.spyOn(secondEvent, 'stop')

      dependency.addEvent('resize', firstFactory)
      dependency.addEvent('scroll', secondFactory)

      // Re-registering existing key keeps original entry and never invokes the duplicate factory
      dependency.addEvent('resize', ignoredFactory)
      expect(ignoredFactory).not.toHaveBeenCalled()
      expect(dependency.readEvent('resize')).toBe(firstEvent)
      expect(firstFactory).toHaveBeenCalledTimes(1)

      // Re-registering existing key with isStart=true starts the existing entry without replacing it
      dependency.addEvent('resize', ignoredFactory, true)
      expect(ignoredFactory).not.toHaveBeenCalled()
      expect(firstStartSpy).toHaveBeenCalledTimes(1)
      expect(firstStopSpy).not.toHaveBeenCalled()

      // Stopping missing or valid single key via stopEventItem() leaves it registered and ignores others
      dependency.stopEventItem('resize', 'missing')
      expect(firstStopSpy).toHaveBeenCalledTimes(1)
      expect(secondFactory).not.toHaveBeenCalled()
      expect(secondStopSpy).not.toHaveBeenCalled()
      expect(dependency.hasEvents('resize')).toBe(true)

      // Removing single key stops instantiated item, deletes only that key, and allows re-registering a new factory
      dependency.deleteEvents('resize')
      expect(firstStopSpy).toHaveBeenCalledTimes(2)
      expect(dependency.hasEvents('resize')).toBe(false)
      expect(dependency.hasEvents('scroll')).toBe(true)
      expect(dependency.hasEventStops()).toBe(true)

      dependency.addEvent('resize', replacementFactory, true)
      expect(replacementFactory).toHaveBeenCalledTimes(1)
      expect(dependency.readEvent('resize')).toBe(replacementEvent)

      // Removing missing key is a safe no-op
      dependency.deleteEvents('missing')
      expect(secondFactory).not.toHaveBeenCalled()

      // Calling removeEventItem() with no arguments removes all entries and stops only instantiated ones
      dependency.deleteEvents()
      expect(replacementStopSpy).toHaveBeenCalledTimes(1)
      expect(secondFactory).not.toHaveBeenCalled()
      expect(secondStopSpy).not.toHaveBeenCalled()
      expect(dependency.hasEvents('resize')).toBe(false)
      expect(dependency.hasEvents('scroll')).toBe(false)
      expect(dependency.hasEventStops()).toBe(false)
    })

    it('handles re-entrant stopEventAll() safely and isolates events across instances', () => {
      const order: string[] = []
      const firstDependency = new WatcherDependency()
      const secondDependency = new WatcherDependency()

      const firstEvent = new EventItem(undefined, 'click')
      const secondEvent = new EventItem(undefined, 'scroll')
      const otherEvent = new EventItem(undefined, 'resize')
      const unusedFactory = vi.fn(() => new EventItem(undefined, 'keydown'))

      vi.spyOn(firstEvent, 'stop').mockImplementation(() => {
        order.push('stop:first-1')
        firstDependency.stopEventAll()
        return firstEvent
      })
      vi.spyOn(secondEvent, 'stop').mockImplementation(() => {
        order.push('stop:first-2')
        return secondEvent
      })
      const otherStopSpy = vi.spyOn(otherEvent, 'stop')

      firstDependency
        .addEvent('first', () => firstEvent, true)
        .addEvent('second', () => secondEvent, true)
        .addEvent('unused', unusedFactory)

      secondDependency.addEvent('other', () => otherEvent, true)

      firstDependency.stopEventAll()
      expect(order).toEqual(['stop:first-1', 'stop:first-2'])
      expect(unusedFactory).not.toHaveBeenCalled()
      expect(firstDependency.hasEventStops()).toBe(false)
      expect(secondDependency.hasEventStops()).toBe(true)
      expect(otherStopSpy).not.toHaveBeenCalled()

      secondDependency.stopEventAll()
      expect(otherStopSpy).toHaveBeenCalledTimes(1)
      expect(secondDependency.hasEventStops()).toBe(false)
    })

    it('handles re-entrant stopEventAll() safely inside stopEventItem(), startEventItem(), resetEventItem(), and removeEventItem()', () => {
      const dependency = new WatcherDependency()

      const firstEvent = new EventItem(undefined, 'click')
      const secondEvent = new EventItem(undefined, 'scroll')

      const secondStopSpy = vi.spyOn(secondEvent, 'stop')
      const secondStartSpy = vi.spyOn(secondEvent, 'start')

      vi.spyOn(firstEvent, 'stop').mockImplementation(() => {
        dependency.stopEventAll()
        return firstEvent
      })

      dependency
        .addEvent('first', () => firstEvent, true)
        .addEvent('second', () => secondEvent, true)
      expect(() => dependency.stopEventItem('first', 'second')).not.toThrow()
      expect(dependency.hasEventStops()).toBe(false)
      expect(secondStopSpy).toHaveBeenCalledTimes(1)

      secondStopSpy.mockClear()

      dependency
        .addEvent('first', () => firstEvent, true)
        .addEvent('second', () => secondEvent, true)
      expect(() => dependency.clearEvents('first', 'second')).not.toThrow()
      expect(dependency.hasEventStops()).toBe(false)
      expect(secondStopSpy).toHaveBeenCalledTimes(1)

      secondStopSpy.mockClear()
      secondStartSpy.mockClear()

      vi.spyOn(firstEvent, 'start').mockImplementation(() => {
        dependency.stopEventAll()
        return firstEvent
      })

      dependency
        .addEvent('first', () => firstEvent)
        .addEvent('second', () => secondEvent)
      dependency.readEvent('second')
      expect(() => dependency.runEvents('first', 'second')).not.toThrow()
      expect(dependency.hasEventStops()).toBe(false)
      expect(secondStartSpy).not.toHaveBeenCalled()
      expect(secondStopSpy).toHaveBeenCalledTimes(1)

      secondStopSpy.mockClear()

      dependency
        .addEvent('first', () => firstEvent)
        .addEvent('second', () => secondEvent)
      dependency.readEvent('first')
      dependency.readEvent('second')
      expect(() => dependency.deleteEvents('first', 'second')).not.toThrow()
      expect(dependency.hasEventStops()).toBe(false)
      expect(secondStopSpy).toHaveBeenCalledTimes(1)
    })

    it('supports prototype-like and multilingual event identifiers safely via Map storage', () => {
      const dependency = new WatcherDependency()
      const protoEvent = new EventItem(undefined, 'click')
      const unicodeEvent = new EventItem(undefined, 'scroll')

      const protoStopSpy = vi.spyOn(protoEvent, 'stop')
      const unicodeStopSpy = vi.spyOn(unicodeEvent, 'stop')

      dependency
        .addEvent('__proto__', () => protoEvent, true)
        .addEvent('прокрутка-cuộn-🚀', () => unicodeEvent, true)

      expect(dependency.hasEvents('__proto__')).toBe(true)
      expect(dependency.readEvent('__proto__')).toBe(protoEvent)
      expect(dependency.hasEvents('constructor')).toBe(false)
      expect(dependency.hasEvents('прокрутка-cuộn-🚀')).toBe(true)
      expect(Object.prototype).not.toHaveProperty('start')

      dependency.stopEventAll()
      expect(protoStopSpy).toHaveBeenCalledTimes(1)
      expect(unicodeStopSpy).toHaveBeenCalledTimes(1)
      expect(dependency.hasEventStops()).toBe(false)
    })

    it('supports empty-string identifiers, duplicate argument names, readonly tuple spreads, and retries after factory error', () => {
      const dependency = new WatcherDependency()
      const emptyKeyEvent = new EventItem(undefined, 'click')
      const emptyStartSpy = vi.spyOn(emptyKeyEvent, 'start')
      const emptyStopSpy = vi.spyOn(emptyKeyEvent, 'stop')

      dependency.addEvent('', () => emptyKeyEvent)
      expect(dependency.hasEvents('')).toBe(true)
      expect(dependency.readEvent('')).toBe(emptyKeyEvent)

      const readonlyKeys = ['', ''] as const
      dependency.runEvents(...readonlyKeys)
      expect(emptyStartSpy).toHaveBeenCalledTimes(2)

      dependency.stopEventItem(...readonlyKeys)
      expect(emptyStopSpy).toHaveBeenCalledTimes(2)

      dependency.clearEvents(...readonlyKeys)
      expect(emptyStopSpy).toHaveBeenCalledTimes(3)
      expect(dependency.hasEvents('')).toBe(true)

      dependency.deleteEvents(...readonlyKeys)
      expect(dependency.hasEvents('')).toBe(false)
      expect(dependency.hasEventStops()).toBe(false)

      // A failing factory must not cache a broken item and must allow subsequent retries
      let shouldFail = true
      const recoveredEvent = new EventItem(undefined, 'scroll')
      const flakyFactory = vi.fn(() => {
        if (shouldFail) {
          throw new Error('Factory init failed')
        }

        return recoveredEvent
      })

      dependency.addEvent('flaky', flakyFactory)
      expect(() => dependency.readEvent('flaky')).toThrow('Factory init failed')

      shouldFail = false
      expect(dependency.readEvent('flaky')).toBe(recoveredEvent)
      expect(flakyFactory).toHaveBeenCalledTimes(2)
    })

    it('preserves newly registered events created inside a stopEventAll() callback', () => {
      const dependency = new WatcherDependency()
      const firstEvent = new EventItem(undefined, 'click')
      const replacementEvent = new EventItem(undefined, 'resize')
      const replacementStopSpy = vi.spyOn(replacementEvent, 'stop')

      vi.spyOn(firstEvent, 'stop').mockImplementation(() => {
        dependency.addEvent('replacement', () => replacementEvent, true)
        return firstEvent
      })

      dependency.addEvent('first', () => firstEvent, true)
      dependency.stopEventAll()

      expect(dependency.hasEvents('first')).toBe(false)
      expect(dependency.hasEvents('replacement')).toBe(true)
      expect(replacementStopSpy).not.toHaveBeenCalled()

      dependency.stopEventAll()
      expect(replacementStopSpy).toHaveBeenCalledTimes(1)
      expect(dependency.hasEventStops()).toBe(false)
    })

    it('invokes lazy event factories inside bound active EffectScope via setScope() and skips inactive scopes', () => {
      const dependency = new WatcherDependency()
      const scope = effectScope()
      const disposeSpy = vi.fn()
      const capturedScopes: (EffectScope | undefined)[] = []

      expect(dependency.setScope(scope)).toBe(dependency)

      const scopedEvent = new EventItem(undefined, 'resize')
      const scopedFactory = vi.fn(() => {
        capturedScopes.push(getCurrentScope())
        onScopeDispose(disposeSpy)
        return scopedEvent
      })

      dependency.addEvent('scoped', scopedFactory)

      // Invoked outside scope.run(), getEventItem() still binds execution to the stored active scope
      expect(getCurrentScope()).toBeUndefined()
      expect(dependency.readEvent('scoped')).toBe(scopedEvent)
      expect(scopedFactory).toHaveBeenCalledTimes(1)
      expect(capturedScopes).toEqual([scope])

      // Disposing the scope cleans up effects registered inside the event factory
      scope.stop()
      expect(disposeSpy).toHaveBeenCalledTimes(1)

      // While bound to an inactive scope, lazy factories must not run and getEventItem() / startEventItem() are safe no-ops
      const inactiveFactory = vi.fn(() => new EventItem(undefined, 'click'))
      dependency.addEvent('inactive', inactiveFactory)
      expect(dependency.readEvent('inactive')).toBeUndefined()
      expect(dependency.runEvents('inactive')).toBe(dependency)
      expect(inactiveFactory).not.toHaveBeenCalled()

      // A failing factory inside an active scope must not cache a broken item and allows subsequent scoped retry
      const retryScope = effectScope()
      let shouldFail = true
      const retryEvent = new EventItem(undefined, 'scroll')
      const retryScopes: (EffectScope | undefined)[] = []
      const flakyScopedFactory = vi.fn(() => {
        retryScopes.push(getCurrentScope())

        if (shouldFail) {
          throw new Error('Scoped factory failed')
        }

        return retryEvent
      })

      dependency.setScope(retryScope)
      dependency.addEvent('flakyScoped', flakyScopedFactory)
      expect(() => dependency.readEvent('flakyScoped')).toThrow('Scoped factory failed')
      expect(getCurrentScope()).toBeUndefined()

      shouldFail = false
      expect(dependency.readEvent('flakyScoped')).toBe(retryEvent)
      expect(retryScopes).toEqual([retryScope, retryScope])
      retryScope.stop()

      // Clearing scope via setScope(undefined) restores direct invocation
      dependency.setScope(undefined)
      expect(dependency.readEvent('inactive')).toBeInstanceOf(EventItem)
      expect(inactiveFactory).toHaveBeenCalledTimes(1)
    })

    it('stops and clears watchers, animation frames, and event items together via stopAll()', () => {
      vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(true)
      const cancelSpy = vi.fn()
      vi.stubGlobal('cancelAnimationFrame', cancelSpy)

      const dependency = new WatcherDependency()
      const order: string[] = []
      const event = new EventItem(undefined, 'click')

      vi.spyOn(event, 'stop').mockImplementation(() => {
        order.push('stopEventAll')
        return event
      })

      dependency.addStops(() => order.push('stopWatch'))
      dependency.addFrames(99)
      dependency.addEvent('click', () => event, true)

      expect(dependency.hasWatchStops()).toBe(true)
      expect(dependency.hasAnimationFrames()).toBe(true)
      expect(dependency.hasEventStops()).toBe(true)

      expect(dependency.stopAll()).toBe(dependency)
      expect(cancelSpy).toHaveBeenCalledWith(99)
      expect(order).toEqual(['stopWatch', 'stopEventAll'])
      expect(dependency.hasWatchStops()).toBe(false)
      expect(dependency.hasAnimationFrames()).toBe(false)
      expect(dependency.hasEventStops()).toBe(false)

      // Repeated stopAll() is a safe no-op
      expect(dependency.stopAll()).toBe(dependency)
      expect(cancelSpy).toHaveBeenCalledTimes(1)
    })
  })

  describe('SSR isomorphism', () => {
    it('renders safely during SSR without creating watchers or leaking state across requests', async () => {
      const app = createSSRApp(defineComponent({
        setup() {
          const dependency = new WatcherDependency()
          let ssrRan = false

          dependency.runFrame(() => {})
          dependency.runFrame(() => {
            ssrRan = true
          }, true)

          return () => h('div', {
            'data-has-stops': String(dependency.hasWatchStops()),
            'data-has-frames': String(dependency.hasAnimationFrames()),
            'data-has-events': String(dependency.hasEventStops()),
            'data-ssr-ran': String(ssrRan)
          })
        }
      }))

      const html = await renderToString(app)
      expect(html).toBe('<div data-has-stops="false" data-has-frames="false" data-has-events="false" data-ssr-ran="true"></div>')
    })
  })
})

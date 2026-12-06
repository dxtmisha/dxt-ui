import { createSSRApp, defineComponent, effectScope, h, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import * as functionalBasic from '@dxtmisha/functional-basic'
import { EventItem } from '@dxtmisha/functional-basic'

import { DesignLifecycleAbstract } from '../DesignLifecycleAbstract'
import { DesignLifecycleDelayAbstract } from '../DesignLifecycleDelayAbstract'
import { DesignLogicAbstract } from '../DesignLogicAbstract'
import { DesignName } from '../DesignName'
import type { ConstrItems } from '../../../types/constructorTypes'

/**
 * Concrete delay lifecycle dependency exposing protected helpers for unit tests.
 *
 * Конкретная зависимость жизненного цикла с задержкой, открывающая защищённые методы для модульных тестов.
 */
class DelayDependency extends DesignLifecycleDelayAbstract {
  /** Exposes whether timeoutStops Map is currently allocated / Возвращает, создана ли в данный момент карта timeoutStops */
  hasTimeoutMap(): boolean {
    return this.timeoutStops !== undefined
  }

  /** Exposes protected hasTimeout helper / Открывает защищённый метод hasTimeout */
  isActive(name?: string): boolean {
    return this.hasTimeout(name)
  }

  /** Exposes protected startTimeout helper / Открывает защищённый метод startTimeout */
  runTimeout(callback: () => void, delay?: number, name?: string): this {
    return this.startTimeout(callback, delay, name)
  }

  /** Exposes protected removeTimeout helper / Открывает защищённый метод removeTimeout */
  deleteTimeout(name: string, timeoutId: ReturnType<typeof setTimeout>): void {
    this.removeTimeout(name, timeoutId)
  }

  /** Registers watcher handle for unified stopAll testing / Регистрирует наблюдатель для проверки stopAll */
  addWatchStop(stop: () => void): this {
    return this.registerWatch(stop)
  }

  /** Registers animation frame ID for unified stopAll testing / Регистрирует кадр анимации для проверки stopAll */
  addAnimationFrame(frame: number): this {
    return this.registerAnimationFrame(frame)
  }

  /** Registers event item for unified stopAll testing / Регистрирует событие для проверки stopAll */
  addEventItem(name: string, event: EventItem): this {
    return this.registerEventItem(name, () => event, true)
  }
}

/**
 * Empty subclass verifying minimal inheritance contract.
 *
 * Пустой подкласс для проверки минимального контракта наследования.
 */
class EmptyDelayDependency extends DesignLifecycleDelayAbstract {}

/**
 * Custom-keyed delay lifecycle dependency verifying generic `Name` parameter support.
 *
 * Зависимость жизненного цикла с пользовательским типом ключа для проверки дженерика `Name`.
 */
class ObjectDelayDependency extends DesignLifecycleDelayAbstract<object> {
  /** Exposes whether timeoutStops Map is currently allocated / Возвращает, создана ли в данный момент карта timeoutStops */
  hasTimeoutMap(): boolean {
    return this.timeoutStops !== undefined
  }

  /** Exposes protected hasTimeout helper / Открывает защищённый метод hasTimeout */
  isActive(name?: object | 'default'): boolean {
    return this.hasTimeout(name)
  }

  /** Exposes protected startTimeout helper / Открывает защищённый метод startTimeout */
  runTimeout(callback: () => void, delay?: number, name?: object | 'default'): this {
    return this.startTimeout(callback, delay, name)
  }
}

/**
 * Minimal DesignLogicAbstract host for verifying automatic unmount timeout cleanup.
 *
 * Минимальный оркестратор DesignLogicAbstract для проверки автоматической очистки таймеров при размонтировании.
 */
class HostLogic extends DesignLogicAbstract<
  HTMLElement,
  Record<string, never>,
  Record<string, never>,
  Record<string, never>,
  Record<string, never>,
  { delay: typeof DelayDependency }
> {
  protected readonly constructorItems: ConstrItems<{ delay: typeof DelayDependency }> = {
    delay: {
      item: DelayDependency
    }
  }

  /** Invokes lifecycle callbacks for unit tests / Вызывает обработчики жизненного цикла для модульных тестов */
  triggerLifecycle(name: 'onMounted' | 'onUnmounted'): void {
    this.callLifecycle(name)
  }
}

describe('DesignLifecycleDelayAbstract', () => {
  afterEach(() => {
    vi.clearAllTimers()
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Initialization, inheritance, and types', () => {
    it('extends DesignLifecycleAbstract, keeps lazy allocation, and preserves fluent return types', () => {
      const dependency = new EmptyDelayDependency()

      expect(dependency).toBeInstanceOf(DesignLifecycleAbstract)
      expect(dependency).toBeInstanceOf(DesignLifecycleDelayAbstract)
      expect(dependency.onMounted).toBeUndefined()
      expect(dependency.onUnmounted).toBeUndefined()
      expect(dependency.stopTimeout()).toBe(dependency)
      expect(dependency.stopTimeoutAll()).toBe(dependency)
      expect(dependency.stopAll()).toBe(dependency)

      expectTypeOf(dependency.stopTimeout()).toEqualTypeOf<EmptyDelayDependency>()
      expectTypeOf(dependency.stopTimeoutAll()).toEqualTypeOf<EmptyDelayDependency>()
      expectTypeOf(dependency.stopAll()).toEqualTypeOf<EmptyDelayDependency>()
    })
  })

  describe('Default single timeout management', () => {
    it('keeps timeoutStops undefined until started, executes callback after delay, and cleans up after completion', () => {
      vi.useFakeTimers()
      const dependency = new DelayDependency()
      const callback = vi.fn()

      expect(dependency.hasTimeoutMap()).toBe(false)
      expect(dependency.isActive()).toBe(false)

      expect(dependency.runTimeout(callback, 200)).toBe(dependency)
      expect(dependency.hasTimeoutMap()).toBe(true)
      expect(dependency.isActive()).toBe(true)
      expect(dependency.isActive('default')).toBe(true)

      vi.advanceTimersByTime(199)
      expect(callback).not.toHaveBeenCalled()
      expect(dependency.isActive()).toBe(true)

      vi.advanceTimersByTime(1)
      expect(callback).toHaveBeenCalledTimes(1)
      expect(dependency.isActive()).toBe(false)
      expect(dependency.hasTimeoutMap()).toBe(false)
    })

    it('defaults delay to 0ms when omitted and executes valid 0ms timers', () => {
      vi.useFakeTimers()
      const dependency = new DelayDependency()
      const callback = vi.fn()

      dependency.runTimeout(callback)
      expect(dependency.isActive()).toBe(true)

      vi.advanceTimersByTime(0)
      expect(callback).toHaveBeenCalledTimes(1)
      expect(dependency.isActive()).toBe(false)
      expect(dependency.hasTimeoutMap()).toBe(false)
    })

    it('cancels prior default timer when startTimeout is called repeatedly', () => {
      vi.useFakeTimers()
      const dependency = new DelayDependency()
      const firstCallback = vi.fn()
      const secondCallback = vi.fn()

      dependency.runTimeout(firstCallback, 200)
      vi.advanceTimersByTime(100)

      dependency.runTimeout(secondCallback, 200)
      vi.advanceTimersByTime(150)
      expect(firstCallback).not.toHaveBeenCalled()
      expect(secondCallback).not.toHaveBeenCalled()

      vi.advanceTimersByTime(50)
      expect(firstCallback).not.toHaveBeenCalled()
      expect(secondCallback).toHaveBeenCalledTimes(1)
      expect(dependency.hasTimeoutMap()).toBe(false)
    })

    it('stops default timer via stopTimeout() without affecting safe repeated calls', () => {
      vi.useFakeTimers()
      const dependency = new DelayDependency()
      const callback = vi.fn()

      dependency.runTimeout(callback, 300)
      expect(dependency.isActive()).toBe(true)

      expect(dependency.stopTimeout()).toBe(dependency)
      expect(dependency.isActive()).toBe(false)
      expect(dependency.hasTimeoutMap()).toBe(false)

      // Repeated stopTimeout() is a safe no-op
      expect(dependency.stopTimeout()).toBe(dependency)

      vi.advanceTimersByTime(300)
      expect(callback).not.toHaveBeenCalled()
    })
  })

  describe('Named timers management (Map storage)', () => {
    it('manages multiple independent named timers concurrently', () => {
      vi.useFakeTimers()
      const dependency = new DelayDependency()
      const defaultCallback = vi.fn()
      const showCallback = vi.fn()
      const hideCallback = vi.fn()

      dependency
        .runTimeout(defaultCallback, 100)
        .runTimeout(showCallback, 200, 'show')
        .runTimeout(hideCallback, 300, 'hide')

      expect(dependency.isActive()).toBe(true)
      expect(dependency.isActive('show')).toBe(true)
      expect(dependency.isActive('hide')).toBe(true)

      // Calling stopTimeout() without arguments stops only 'default'
      dependency.stopTimeout()
      expect(dependency.isActive()).toBe(false)
      expect(dependency.isActive('show')).toBe(true)
      expect(dependency.isActive('hide')).toBe(true)

      vi.advanceTimersByTime(200)
      expect(defaultCallback).not.toHaveBeenCalled()
      expect(showCallback).toHaveBeenCalledTimes(1)
      expect(dependency.isActive('show')).toBe(false)
      expect(dependency.isActive('hide')).toBe(true)
      expect(dependency.hasTimeoutMap()).toBe(true)

      vi.advanceTimersByTime(100)
      expect(hideCallback).toHaveBeenCalledTimes(1)
      expect(dependency.isActive('hide')).toBe(false)
      expect(dependency.hasTimeoutMap()).toBe(false)
    })

    it('stops specific named timers via stopTimeout(...names) and all timers via stopTimeoutAll()', () => {
      vi.useFakeTimers()
      const dependency = new DelayDependency()
      const first = vi.fn()
      const second = vi.fn()
      const third = vi.fn()

      dependency
        .runTimeout(first, 100, 'first')
        .runTimeout(second, 200, 'second')
        .runTimeout(third, 300, 'third')

      dependency.stopTimeout('first', 'missing', 'third')
      expect(dependency.isActive('first')).toBe(false)
      expect(dependency.isActive('second')).toBe(true)
      expect(dependency.isActive('third')).toBe(false)

      dependency.stopTimeoutAll()
      expect(dependency.isActive('second')).toBe(false)
      expect(dependency.hasTimeoutMap()).toBe(false)

      // Repeated stopTimeoutAll() is a safe no-op
      expect(dependency.stopTimeoutAll()).toBe(dependency)

      vi.advanceTimersByTime(500)
      expect(first).not.toHaveBeenCalled()
      expect(second).not.toHaveBeenCalled()
      expect(third).not.toHaveBeenCalled()
    })

    it('supports empty string, prototype-like, and Unicode keys safely via Map', () => {
      vi.useFakeTimers()
      const dependency = new DelayDependency()
      const emptyCallback = vi.fn()
      const protoCallback = vi.fn()
      const unicodeCallback = vi.fn()

      dependency
        .runTimeout(emptyCallback, 50, '')
        .runTimeout(protoCallback, 100, '__proto__')
        .runTimeout(unicodeCallback, 150, 'таймер-🚀')

      expect(dependency.isActive('')).toBe(true)
      expect(dependency.isActive('__proto__')).toBe(true)
      expect(dependency.isActive('constructor')).toBe(false)
      expect(dependency.isActive('toString')).toBe(false)
      expect(dependency.isActive('таймер-🚀')).toBe(true)
      expect(Object.prototype.toString).toBeTypeOf('function')

      vi.advanceTimersByTime(150)
      expect(emptyCallback).toHaveBeenCalledTimes(1)
      expect(protoCallback).toHaveBeenCalledTimes(1)
      expect(unicodeCallback).toHaveBeenCalledTimes(1)
      expect(dependency.hasTimeoutMap()).toBe(false)
    })

    it('supports custom generic key types such as object references alongside default timeout', () => {
      vi.useFakeTimers()
      const dependency = new ObjectDelayDependency()
      const firstKey = { id: 1 }
      const secondKey = { id: 2 }
      const firstCallback = vi.fn()
      const secondCallback = vi.fn()
      const defaultCallback = vi.fn()

      dependency
        .runTimeout(firstCallback, 100, firstKey)
        .runTimeout(secondCallback, 200, secondKey)
        .runTimeout(defaultCallback, 150)

      expect(dependency.isActive(firstKey)).toBe(true)
      expect(dependency.isActive(secondKey)).toBe(true)
      expect(dependency.isActive()).toBe(true)

      dependency.stopTimeout(firstKey)
      expect(dependency.isActive(firstKey)).toBe(false)
      expect(dependency.isActive(secondKey)).toBe(true)

      vi.advanceTimersByTime(200)
      expect(firstCallback).not.toHaveBeenCalled()
      expect(defaultCallback).toHaveBeenCalledTimes(1)
      expect(secondCallback).toHaveBeenCalledTimes(1)
      expect(dependency.hasTimeoutMap()).toBe(false)

      expectTypeOf(dependency.stopTimeout(firstKey)).toEqualTypeOf<ObjectDelayDependency>()
    })
  })

  describe('Re-entrancy and boundary guards', () => {
    it('removes timer handle before invoking callback so re-entrant startTimeout works cleanly', () => {
      vi.useFakeTimers()
      const dependency = new DelayDependency()
      const secondCallback = vi.fn()
      const firstCallback = vi.fn(() => {
        expect(dependency.isActive('loop')).toBe(false)
        dependency.runTimeout(secondCallback, 100, 'loop')
        expect(dependency.isActive('loop')).toBe(true)
      })

      dependency.runTimeout(firstCallback, 100, 'loop')
      vi.advanceTimersByTime(100)

      expect(firstCallback).toHaveBeenCalledTimes(1)
      expect(dependency.isActive('loop')).toBe(true)

      vi.advanceTimersByTime(100)
      expect(secondCallback).toHaveBeenCalledTimes(1)
      expect(dependency.isActive('loop')).toBe(false)
      expect(dependency.hasTimeoutMap()).toBe(false)
    })

    it('handles re-entrant stopTimeoutAll() safely during stopTimeout(...names) iteration', () => {
      const clearSpy = vi.fn(() => {
        dependency.stopTimeoutAll()
      })
      let nextId = 0

      vi.stubGlobal('setTimeout', () => ++nextId as unknown as ReturnType<typeof setTimeout>)
      vi.stubGlobal('clearTimeout', clearSpy)

      const dependency = new DelayDependency()
      dependency
        .runTimeout(() => {}, 100, 'first')
        .runTimeout(() => {}, 200, 'second')

      expect(() => dependency.stopTimeout('first', 'second')).not.toThrow()
      expect(dependency.hasTimeoutMap()).toBe(false)
      expect(clearSpy).toHaveBeenCalledTimes(2)
    })

    it('does not remove a newer timeout if removeTimeout is called with a stale handle', () => {
      vi.useFakeTimers()
      const dependency = new DelayDependency()
      const callback = vi.fn()

      dependency.runTimeout(callback, 200, 'guarded')
      const staleId = 999999 as unknown as ReturnType<typeof setTimeout>
      dependency.deleteTimeout('guarded', staleId)

      expect(dependency.isActive('guarded')).toBe(true)

      vi.advanceTimersByTime(200)
      expect(callback).toHaveBeenCalledTimes(1)
      expect(dependency.hasTimeoutMap()).toBe(false)
    })
  })

  describe('Unified cleanup (stopAll), DesignLogicAbstract integration, and isolation', () => {
    it('stops watchers, animation frames, event items, and timeouts together via stopAll()', () => {
      vi.useFakeTimers()
      vi.spyOn(functionalBasic, 'isDomRuntime').mockReturnValue(true)
      const cancelFrameSpy = vi.fn()
      vi.stubGlobal('cancelAnimationFrame', cancelFrameSpy)

      const dependency = new DelayDependency()
      const order: string[] = []
      const event = new EventItem(undefined, 'click')
      const timeoutCallback = vi.fn()

      vi.spyOn(event, 'stop').mockImplementation(() => {
        order.push('stopEventAll')
        return event
      })

      dependency
        .addWatchStop(() => order.push('stopWatch'))
        .addAnimationFrame(42)
        .addEventItem('click', event)
        .runTimeout(timeoutCallback, 150, 'delayA')
        .runTimeout(timeoutCallback, 300, 'delayB')

      expect(dependency.stopAll()).toBe(dependency)
      expect(order).toEqual(['stopWatch', 'stopEventAll'])
      expect(cancelFrameSpy).toHaveBeenCalledWith(42)
      expect(dependency.hasTimeoutMap()).toBe(false)

      vi.advanceTimersByTime(500)
      expect(timeoutCallback).not.toHaveBeenCalled()
    })

    it('automatically cleans up pending timeouts on DesignLogicAbstract unmount even without onUnmounted', () => {
      vi.useFakeTimers()
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const naming = new DesignName('d1.test')

      const logic = scope.run(() => new HostLogic({}, element, naming, undefined, undefined, undefined, undefined, false))!
      const delay = logic.i('delay')
      const callback = vi.fn()

      delay.runTimeout(callback, 250, 'autoCleanup')
      expect(delay.isActive('autoCleanup')).toBe(true)

      logic.triggerLifecycle('onUnmounted')
      expect(delay.isActive('autoCleanup')).toBe(false)
      expect(delay.hasTimeoutMap()).toBe(false)

      vi.advanceTimersByTime(250)
      expect(callback).not.toHaveBeenCalled()

      scope.stop()
    })

    it('isolates active timers between separate instances', () => {
      vi.useFakeTimers()
      const first = new DelayDependency()
      const second = new DelayDependency()
      const firstCallback = vi.fn()
      const secondCallback = vi.fn()

      first.runTimeout(firstCallback, 100)
      second.runTimeout(secondCallback, 100)

      first.stopTimeout()
      expect(first.isActive()).toBe(false)
      expect(second.isActive()).toBe(true)

      vi.advanceTimersByTime(100)
      expect(firstCallback).not.toHaveBeenCalled()
      expect(secondCallback).toHaveBeenCalledTimes(1)
    })
  })

  describe('SSR isomorphism', () => {
    it('renders safely during SSR without creating active timeouts or leaking state across requests', async () => {
      const app = createSSRApp(defineComponent({
        setup() {
          const dependency = new DelayDependency()

          return () => h('div', {
            'data-has-map': String(dependency.hasTimeoutMap()),
            'data-has-default': String(dependency.isActive())
          })
        }
      }))

      const html = await renderToString(app)
      expect(html).toBe('<div data-has-map="false" data-has-default="false"></div>')
    })
  })
})

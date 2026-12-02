import { createSSRApp, defineComponent, effectScope, h, nextTick, ref, watch, type EffectScope } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { describe, expect, expectTypeOf, it, vi } from 'vitest'
import { DesignLifecycleAbstract } from '../DesignLifecycleAbstract'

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
 * Dependency using built-in watcher registration helpers.
 *
 * Зависимость, использующая встроенные хелперы регистрации наблюдателей.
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

  /** Registers arbitrary stop handles for boundary testing / Регистрирует произвольные функции остановки для граничных тестов */
  addStops(...stops: ((() => void) | undefined)[]): this {
    return this.registerWatch(...stops)
  }
}

/**
 * Dependency leaving both optional callbacks unimplemented.
 *
 * Зависимость без реализаций обоих необязательных обработчиков.
 */
class EmptyDependency extends DesignLifecycleAbstract {}

describe('DesignLifecycleAbstract', () => {
  describe('Initialization, optional callbacks, and types', () => {
    it('allows dependencies to omit both synchronous callbacks and preserves exact types', () => {
      const dependency = new EmptyDependency()
      expect(dependency).toBeInstanceOf(DesignLifecycleAbstract)
      expect(dependency.onMounted).toBeUndefined()
      expect(dependency.onUnmounted).toBeUndefined()
      expect(dependency.stopWatch()).toBe(dependency)
      expectTypeOf<DesignLifecycleAbstract['onMounted']>().toEqualTypeOf<((scope?: EffectScope) => void) | undefined>()
      expectTypeOf<DesignLifecycleAbstract['onUnmounted']>().toEqualTypeOf<((scope?: EffectScope) => void) | undefined>()
      expectTypeOf(dependency.stopWatch()).toEqualTypeOf<EmptyDependency>()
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

  describe('SSR isomorphism', () => {
    it('renders safely during SSR without creating watchers or leaking state across requests', async () => {
      const app = createSSRApp(defineComponent({
        setup() {
          const dependency = new WatcherDependency()
          return () => h('div', { 'data-has-stops': String(dependency.hasWatchStops()) })
        }
      }))

      const html = await renderToString(app)
      expect(html).toBe('<div data-has-stops="false"></div>')
    })
  })
})

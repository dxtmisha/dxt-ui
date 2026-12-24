// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, beforeEach, afterEach, vi } from 'vitest'
import { createApp, defineComponent, effectScope, h, nextTick, reactive, ref } from 'vue'
import type { ConstrBind, DesignName } from '@dxtmisha/functional'

import { MotionFlip } from '../MotionFlip'
import { MotionFlipAction } from '../MotionFlipAction'
import { MotionFlipElement } from '../MotionFlipElement'
import { MotionFlipItems } from '../MotionFlipItems'
import { MotionFlipObserver } from '../MotionFlipObserver'
import type { MotionFlipCallback } from '../basicTypes'
import type { MotionFlipProps } from '../props'

const createMockNaming = (): DesignName => ({
  getName: () => 'd1-motion-flip',
  getStatusClass: (status: string) => `d1-motion-flip--${status}`,
  getSubClass: (sub: string) => `d1-motion-flip__${sub}`
} as unknown as DesignName)

describe('MotionFlip (Orchestrator Unit)', () => {
  let observeSpy: ReturnType<typeof vi.fn>
  let disconnectSpy: ReturnType<typeof vi.fn>
  let mutationCallback: MutationCallback | undefined
  const containers: HTMLElement[] = []

  beforeEach(() => {
    observeSpy = vi.fn()
    disconnectSpy = vi.fn()
    mutationCallback = undefined

    class MockMutationObserver {
      constructor(callback: MutationCallback) {
        mutationCallback = callback
      }

      observe = observeSpy
      disconnect = disconnectSpy
      takeRecords = vi.fn(() => [])
    }

    vi.stubGlobal('MutationObserver', MockMutationObserver)
  })

  afterEach(() => {
    while (containers.length > 0) {
      containers.pop()?.remove()
    }

    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  const mountOrchestrator = (initialProps: MotionFlipProps) => {
    const props = reactive<MotionFlipProps>({ ...initialProps })
    const element = ref<HTMLElement | undefined>(undefined)
    let flip!: MotionFlip

    const Host = defineComponent({
      name: 'MotionFlipTestHost',
      setup() {
        flip = new MotionFlip(props, element, createMockNaming())
        return () => h('div', { ...flip.binds, ref: element })
      }
    })

    const container = document.createElement('div')
    document.body.appendChild(container)
    containers.push(container)

    const app = createApp(Host)
    app.mount(container)

    return {
      flip,
      props,
      element,
      unmount: () => app.unmount()
    }
  }

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should expose exact public getter and method signatures', () => {
      const scope = effectScope()
      let flip!: MotionFlip

      scope.run(() => {
        flip = new MotionFlip(
          reactive<MotionFlipProps>({ auto: false }),
          ref<HTMLElement | undefined>(document.createElement('div')),
          createMockNaming()
        )
      })

      expectTypeOf(flip.binds).toEqualTypeOf<ConstrBind>()
      expectTypeOf(flip.isActive).returns.toEqualTypeOf<boolean>()
      expectTypeOf(flip.update).parameters.toEqualTypeOf<[MotionFlipCallback]>()
      expectTypeOf(flip.update).returns.toEqualTypeOf<Promise<void>>()
      expectTypeOf(flip.onTransition).parameters.toEqualTypeOf<[TransitionEvent]>()
      expectTypeOf(flip.onTransition).returns.toEqualTypeOf<void>()
      expectTypeOf(flip.stop).returns.toEqualTypeOf<void>()

      scope.stop()
    })

    it('should support constructor DI overrides and delegate update, stop, and onTransition to action while keeping observer lazy', async () => {
      const scope = effectScope()
      const updateMock = vi.fn(async (callback: MotionFlipCallback) => {
        await callback()
      })
      const stopMock = vi.fn()
      const onTransitionMock = vi.fn()

      class MockAction extends MotionFlipAction {
        override readonly update = updateMock
        override readonly stop = stopMock
        override readonly onTransition = onTransitionMock
      }

      const props = reactive<MotionFlipProps>({ auto: false })
      const element = ref<HTMLElement | undefined>(document.createElement('div'))

      let flip!: MotionFlip
      scope.run(() => {
        flip = new MotionFlip(
          props,
          element,
          createMockNaming(),
          undefined,
          undefined,
          undefined,
          {
            action: MockAction,
            elementManager: MotionFlipElement,
            items: MotionFlipItems,
            observer: MotionFlipObserver
          }
        )
      })

      const callback = vi.fn()
      await flip.update(callback)

      expect(flip.hasInstance('action')).toBe(true)
      expect(flip.hasInstance('observer')).toBe(false)
      expect(updateMock).toHaveBeenCalledWith(callback)
      expect(callback).toHaveBeenCalledTimes(1)

      const transitionEvent = { propertyName: 'transform' } as TransitionEvent
      flip.onTransition(transitionEvent)
      expect(onTransitionMock).toHaveBeenCalledWith(transitionEvent)

      flip.stop()
      expect(stopMock).toHaveBeenCalledTimes(1)

      scope.stop()
    })
  })

  describe('Lazy instantiation & encapsulation guarantees', () => {
    it('should instantiate all subordinate classes lazily and expose no getter proxies', () => {
      const scope = effectScope()
      const props = reactive<MotionFlipProps>({ auto: false })
      const element = ref<HTMLElement | undefined>(document.createElement('div'))
      let flip!: MotionFlip

      scope.run(() => {
        flip = new MotionFlip(props, element, createMockNaming())
      })

      expect(flip.hasInstance('action')).toBe(false)
      expect(flip.hasInstance('elementManager')).toBe(false)
      expect(flip.hasInstance('items')).toBe(false)
      expect(flip.hasInstance('observer')).toBe(false)

      // No subordinate getter proxies
      expect('action' in flip).toBe(false)
      expect('elementManager' in flip).toBe(false)
      expect('items' in flip).toBe(false)
      expect('observer' in flip).toBe(false)

      // Accessing binds, isActive(), stop(), and onTransition() before action exists keeps all subordinates lazy
      expect(flip.binds).toHaveProperty('onTransitionend', flip.onTransition)
      expect(flip.isActive()).toBe(false)
      flip.stop()
      flip.onTransition({ propertyName: 'transform' } as TransitionEvent)

      expect(flip.hasInstance('action')).toBe(false)
      expect(flip.hasInstance('elementManager')).toBe(false)
      expect(flip.hasInstance('items')).toBe(false)
      expect(flip.hasInstance('observer')).toBe(false)

      scope.stop()
    })

    it('should report isActive from action without eagerly instantiating action on idle checks', async () => {
      const host = mountOrchestrator({ auto: true, disabled: false })

      expect(host.flip.isActive()).toBe(false)
      expect(host.flip.hasInstance('action')).toBe(false)

      await host.flip.update(() => {
        expect(host.flip.isActive()).toBe(true)
      })
      expect(host.flip.hasInstance('action')).toBe(true)
      expect(host.flip.isActive()).toBe(false)

      host.flip.stop()
      expect(host.flip.isActive()).toBe(false)

      host.unmount()
    })

    it('should respect action canCreate guard when disabled or element is undefined inside active scope', async () => {
      const scope = effectScope()
      const props = reactive<MotionFlipProps>({ auto: false, disabled: true })
      const element = ref<HTMLElement | undefined>(document.createElement('div'))
      let flip!: MotionFlip

      scope.run(() => {
        flip = new MotionFlip(props, element, createMockNaming())
      })

      const callback = vi.fn(async () => undefined)

      await flip.update(callback)
      expect(callback).toHaveBeenCalledTimes(1)
      expect(flip.hasInstance('action')).toBe(false)
      expect(flip.hasInstance('elementManager')).toBe(false)
      expect(flip.hasInstance('items')).toBe(false)

      props.disabled = false
      element.value = undefined
      await flip.update(callback)
      expect(callback).toHaveBeenCalledTimes(2)
      expect(flip.hasInstance('action')).toBe(false)
      expect(flip.hasInstance('elementManager')).toBe(false)
      expect(flip.hasInstance('items')).toBe(false)

      scope.stop()
    })

    it('should keep all 4 subordinates unallocated on mount when auto is false or disabled is true', async () => {
      const manualHost = mountOrchestrator({ auto: false, disabled: false })
      expect(manualHost.flip.hasInstance('action')).toBe(false)
      expect(manualHost.flip.hasInstance('elementManager')).toBe(false)
      expect(manualHost.flip.hasInstance('items')).toBe(false)
      expect(manualHost.flip.hasInstance('observer')).toBe(false)
      expect(observeSpy).not.toHaveBeenCalled()
      manualHost.unmount()

      const disabledHost = mountOrchestrator({ auto: true, disabled: true })
      expect(disabledHost.flip.hasInstance('action')).toBe(false)
      expect(disabledHost.flip.hasInstance('elementManager')).toBe(false)
      expect(disabledHost.flip.hasInstance('items')).toBe(false)
      expect(disabledHost.flip.hasInstance('observer')).toBe(false)
      expect(observeSpy).not.toHaveBeenCalled()

      // Enabling disabled -> false activates observer reactively while keeping action lazy until mutation
      disabledHost.props.disabled = false
      await nextTick()
      expect(disabledHost.flip.hasInstance('observer')).toBe(true)
      expect(disabledHost.flip.hasInstance('elementManager')).toBe(true)
      expect(disabledHost.flip.hasInstance('items')).toBe(true)
      expect(disabledHost.flip.hasInstance('action')).toBe(false)
      disabledHost.unmount()
    })

    it('should keep action lazy on mount in auto mode until first DOM mutation even after idle transitionend or stop', () => {
      const host = mountOrchestrator({ auto: true, disabled: false })

      expect(host.flip.hasInstance('observer')).toBe(true)
      expect(host.flip.hasInstance('elementManager')).toBe(true)
      expect(host.flip.hasInstance('items')).toBe(true)
      expect(host.flip.hasInstance('action')).toBe(false)

      // Unrelated transitionend or idle stop must not instantiate action
      host.flip.onTransition({ propertyName: 'transform' } as TransitionEvent)
      host.flip.stop()
      expect(host.flip.hasInstance('action')).toBe(false)

      // First DOM mutation instantiates action lazily
      mutationCallback?.([], {} as MutationObserver)
      expect(host.flip.hasInstance('action')).toBe(true)

      host.unmount()
      expect(disconnectSpy).toHaveBeenCalledTimes(1)
    })
  })

  describe('Boundary conditions, scope safety, and instance isolation', () => {
    it('should safely execute callback without throwing when scope is absent or stopped', async () => {
      // Programmatic instantiation outside an active Vue effectScope
      const standaloneFlip = new MotionFlip(
        reactive<MotionFlipProps>({ auto: false, disabled: false }),
        ref<HTMLElement | undefined>(document.createElement('div')),
        createMockNaming()
      )
      const standaloneCallback = vi.fn(async () => undefined)

      await expect(standaloneFlip.update(standaloneCallback)).resolves.toBeUndefined()
      expect(standaloneCallback).toHaveBeenCalledTimes(1)
      expect(standaloneFlip.hasInstance('action')).toBe(false)

      // Calling update() after effectScope has been stopped while element ref is still set
      const scope = effectScope()
      const element = ref<HTMLElement | undefined>(document.createElement('div'))
      let stoppedFlip!: MotionFlip

      scope.run(() => {
        stoppedFlip = new MotionFlip(
          reactive<MotionFlipProps>({ auto: false, disabled: false }),
          element,
          createMockNaming()
        )
      })
      scope.stop()

      const postStopCallback = vi.fn()
      await expect(stoppedFlip.update(postStopCallback)).resolves.toBeUndefined()
      expect(postStopCallback).toHaveBeenCalledTimes(1)
      expect(stoppedFlip.hasInstance('action')).toBe(false)
    })

    it('should isolate lazy dependency state across independent MotionFlip instances', async () => {
      const hostA = mountOrchestrator({ auto: false, disabled: false })
      const hostB = mountOrchestrator({ auto: false, disabled: false })

      const callback = vi.fn()
      await hostA.flip.update(callback)

      expect(hostA.flip.hasInstance('action')).toBe(true)
      expect(hostB.flip.hasInstance('action')).toBe(false)
      expect(hostB.flip.hasInstance('elementManager')).toBe(false)
      expect(hostB.flip.hasInstance('items')).toBe(false)

      hostA.unmount()
      hostB.unmount()
    })
  })
})

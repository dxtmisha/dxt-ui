// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createApp, defineComponent, effectScope, h, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MotionSticky, type MotionStickyConstructors } from '../MotionSticky'
import { MotionStickyElement } from '../MotionStickyElement'
import { MotionStickyScroll } from '../MotionStickyScroll'
import type { MotionStickyProps } from '../props'

describe('MotionSticky (unit)', () => {
  let activeApp: ReturnType<typeof createApp> | undefined
  let activeHost: HTMLElement | undefined

  afterEach(() => {
    activeApp?.unmount()
    activeApp = undefined
    activeHost?.remove()
    activeHost = undefined
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Orchestration & Lazy instantiation)', () => {
    it('should instantiate scroll during construction and lazily instantiate element on mount', () => {
      const props: MotionStickyProps = {}
      const elementRef = ref<HTMLElement | undefined>()
      const naming = new DesignName('d1.motionSticky')

      let logicInstance: MotionSticky | undefined

      const TestComp = defineComponent({
        setup() {
          logicInstance = new MotionSticky(props, elementRef, naming)
          return () => h('div', { ref: elementRef })
        }
      })

      activeHost = document.createElement('div')
      document.body.appendChild(activeHost)
      activeApp = createApp(TestComp)
      activeApp.mount(activeHost)

      expect(logicInstance).toBeDefined()
      expect(logicInstance?.hasInstance('scroll')).toBe(true)
      expect(logicInstance?.hasInstance('element')).toBe(true)
    })

    it('should keep element uninstantiated before onMounted executes and forward emits to element helper', () => {
      const scope = effectScope()
      const target = document.createElement('div')
      const elementRef = ref<HTMLElement | undefined>(target)
      const emits = vi.fn()
      const naming = new DesignName('d1.motionSticky')

      let logic: MotionSticky | undefined
      scope.run(() => {
        logic = new MotionSticky({ classActivity: 'stuck' }, elementRef, naming, undefined, undefined, emits)
      })

      expect(logic?.hasInstance('scroll')).toBe(true)
      expect(logic?.hasInstance('element')).toBe(false)

      logic?.i('element').setStatus(true)
      expect(logic?.hasInstance('element')).toBe(true)
      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('sticky', true)

      scope.stop()
    })

    it('should not expose subordinate scroll getter proxy on the orchestrator', () => {
      const scope = effectScope()
      const naming = new DesignName('d1.motionSticky')

      scope.run(() => {
        const logic = new MotionSticky({}, ref(), naming)
        expect('scroll' in logic).toBe(false)
      })

      scope.stop()
    })

    it('should preserve exact getter and dependency instance types', () => {
      const scope = effectScope()
      const naming = new DesignName('d1.motionSticky')

      scope.run(() => {
        const logic = new MotionSticky({}, ref(), naming)

        expectTypeOf(logic.tag).toEqualTypeOf<string>()
        expectTypeOf(logic.i('element')).toEqualTypeOf<MotionStickyElement>()
        expectTypeOf(logic.i('scroll')).toEqualTypeOf<MotionStickyScroll>()
      })

      scope.stop()
    })
  })

  describe('Tag resolution and boundary values', () => {
    it('should resolve tag reactively and fall back to div for undefined, empty, or whitespace-only values', () => {
      const scope = effectScope()
      const naming = new DesignName('d1.motionSticky')
      const props = reactive<MotionStickyProps>({})

      scope.run(() => {
        const logic = new MotionSticky(props, ref(), naming)
        expect(logic.tag).toBe('div')

        props.tag = 'header'
        expect(logic.tag).toBe('header')

        props.tag = '  aside  '
        expect(logic.tag).toBe('aside')

        props.tag = ''
        expect(logic.tag).toBe('div')

        props.tag = '   \t\n  '
        expect(logic.tag).toBe('div')

        props.tag = undefined
        expect(logic.tag).toBe('div')
      })

      scope.stop()
    })
  })

  describe('Dependency injection, lifecycle, and instance isolation', () => {
    it('should support dependency injection via constructors parameter and execute mount/unmount hooks', () => {
      const elementSpy = vi.fn()
      const scrollOnMountedSpy = vi.fn()
      const scrollOnUnmountedSpy = vi.fn()

      class MockElement extends MotionStickyElement {
        constructor(...args: ConstructorParameters<typeof MotionStickyElement>) {
          super(...args)
          elementSpy()
        }
      }

      class MockScroll extends MotionStickyScroll {
        override readonly onMounted = (): void => {
          scrollOnMountedSpy()
          this.stickyElement()
        }

        override readonly onUnmounted = (): void => {
          scrollOnUnmountedSpy()
        }
      }

      const customConstructors: Partial<MotionStickyConstructors> = {
        element: MockElement,
        scroll: MockScroll
      }

      const naming = new DesignName('d1.motionSticky')
      let logicInstance: MotionSticky | undefined

      const TestComp = defineComponent({
        setup() {
          const elementRef = ref<HTMLElement | undefined>()
          logicInstance = new MotionSticky(
            {},
            elementRef,
            naming,
            undefined,
            undefined,
            undefined,
            customConstructors
          )
          return () => h('div', { ref: elementRef })
        }
      })

      activeHost = document.createElement('div')
      document.body.appendChild(activeHost)
      activeApp = createApp(TestComp)
      activeApp.mount(activeHost)

      expect(logicInstance?.i('scroll')).toBeInstanceOf(MockScroll)
      expect(scrollOnMountedSpy).toHaveBeenCalledTimes(1)
      expect(elementSpy).toHaveBeenCalledTimes(1)
      expect(logicInstance?.i('element')).toBeInstanceOf(MockElement)

      activeApp.unmount()
      activeApp = undefined
      expect(scrollOnUnmountedSpy).toHaveBeenCalledTimes(1)
    })

    it('should isolate state and subordinate instances between independent MotionSticky orchestrators', () => {
      const scope = effectScope()
      const naming = new DesignName('d1.motionSticky')
      const targetA = document.createElement('div')
      const targetB = document.createElement('div')
      const emitsA = vi.fn()
      const emitsB = vi.fn()

      scope.run(() => {
        const logicA = new MotionSticky({ tag: 'header' }, ref<HTMLElement | undefined>(targetA), naming, undefined, undefined, emitsA)
        const logicB = new MotionSticky({ tag: 'section' }, ref<HTMLElement | undefined>(targetB), naming, undefined, undefined, emitsB)

        expect(logicA.tag).toBe('header')
        expect(logicB.tag).toBe('section')
        expect(logicA.i('scroll')).not.toBe(logicB.i('scroll'))
        expect(logicA.i('element')).not.toBe(logicB.i('element'))

        logicA.i('element').setStatus(true)
        expect(emitsA).toHaveBeenCalledTimes(1)
        expect(emitsB).not.toHaveBeenCalled()
      })

      scope.stop()
    })
  })
})

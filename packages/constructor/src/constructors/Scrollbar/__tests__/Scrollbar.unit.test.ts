// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createApp, defineComponent, effectScope, h, nextTick, reactive, ref } from 'vue'
import { type ConstrClassObject, type ConstrEmit, DesignName, ScrollbarWidthRef } from '@dxtmisha/functional'

import { Scrollbar, type ScrollbarConstructors } from '../Scrollbar'
import { ScrollbarBorder } from '../ScrollbarBorder'
import type { ScrollbarProps } from '../props'
import type { ScrollbarEmits } from '../types'

describe('Scrollbar (unit)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createOrchestrator = (options: {
    props?: ScrollbarProps
    element?: HTMLElement
    emits?: ReturnType<typeof vi.fn>
    constructors?: Partial<ScrollbarConstructors>
  } = {}) => {
    const scope = effectScope()
    const props = reactive<ScrollbarProps>({ ...options.props })
    const element = ref<HTMLElement | undefined>(options.element)
    const naming = new DesignName('d1.scrollbar')
    let orchestrator!: Scrollbar

    scope.run(() => {
      orchestrator = new Scrollbar(
        props,
        element,
        naming,
        undefined,
        undefined,
        options.emits as unknown as ConstrEmit<ScrollbarEmits>,
        options.constructors
      )
    })

    return { scope, props, element, naming, orchestrator }
  }

  describe('Lazy instantiation & dependency injection', () => {
    it('should keep border and width unallocated until explicitly accessed or activated', () => {
      const { scope, orchestrator } = createOrchestrator()

      expect(orchestrator.hasInstance('border')).toBe(false)
      expect(orchestrator.hasInstance('width')).toBe(false)

      // Reading classes before mount must NOT instantiate width (SSR hydration safety)
      expect(orchestrator.classes).toEqual({
        'd1-scrollbar--disabled': false
      })
      expect(orchestrator.hasInstance('width')).toBe(false)
      expect(orchestrator.hasInstance('border')).toBe(false)

      // Accessing via i() creates and caches instances lazily
      const border = orchestrator.i('border')
      const width = orchestrator.i('width')

      expect(border).toBeInstanceOf(ScrollbarBorder)
      expect(width).toBeInstanceOf(ScrollbarWidthRef)
      expectTypeOf(orchestrator.classes).toEqualTypeOf<ConstrClassObject>()
      expectTypeOf(orchestrator.tag).toEqualTypeOf<string>()
      expectTypeOf(border).toEqualTypeOf<ScrollbarBorder>()
      expectTypeOf(width).toEqualTypeOf<ScrollbarWidthRef>()
      expect(orchestrator.hasInstance('border')).toBe(true)
      expect(orchestrator.hasInstance('width')).toBe(true)
      expect(orchestrator.i('border')).toBe(border)
      expect(orchestrator.i('width')).toBe(width)

      scope.stop()
    })

    it('should enforce canCreate lazy guards on callInstance for border and width', () => {
      const { scope, orchestrator } = createOrchestrator({
        props: {
          divider: false,
          dividerTop: false,
          dividerBottom: false
        }
      })

      const borderCallback = vi.fn()
      const widthCallback = vi.fn()

      orchestrator.callInstance('border', borderCallback)
      orchestrator.callInstance('width', widthCallback)

      expect(borderCallback).not.toHaveBeenCalled()
      expect(widthCallback).not.toHaveBeenCalled()
      expect(orchestrator.hasInstance('border')).toBe(false)
      expect(orchestrator.hasInstance('width')).toBe(false)

      scope.stop()
    })

    it('should support dependency overrides for all camelCase constructor keys', () => {
      class CustomBorder extends ScrollbarBorder {
        readonly isCustom = true
      }

      class CustomWidth extends ScrollbarWidthRef {
        override readonly item = ref<boolean>(true)
        readonly isCustom = true
      }

      const { scope, orchestrator } = createOrchestrator({
        constructors: {
          border: CustomBorder,
          width: CustomWidth
        }
      })

      expect(orchestrator.i('border')).toBeInstanceOf(CustomBorder)
      expect((orchestrator.i('border') as CustomBorder).isCustom).toBe(true)
      expect(orchestrator.i('width')).toBeInstanceOf(CustomWidth)
      expect((orchestrator.i('width') as CustomWidth).isCustom).toBe(true)

      scope.stop()
    })
  })

  describe('Public API getters (tag & classes)', () => {
    it('should resolve tag with fallback to div for undefined and empty string', () => {
      const { scope, props, orchestrator } = createOrchestrator()

      expect(orchestrator.tag).toBe('div')

      props.tag = 'section'
      expect(orchestrator.tag).toBe('section')

      props.tag = ''
      expect(orchestrator.tag).toBe('div')

      props.tag = '   '
      expect(orchestrator.tag).toBe('div')

      props.tag = ' nav '
      expect(orchestrator.tag).toBe('nav')

      scope.stop()
    })

    it('should evaluate disabled class reactively only after mount based on ScrollbarWidthRef', async () => {
      const widthItemRef = ref<boolean>(false)

      class ReactiveWidthRef extends ScrollbarWidthRef {
        override readonly item = widthItemRef
      }

      const props = reactive<ScrollbarProps>({})
      const element = ref<HTMLElement | undefined>(document.createElement('div'))
      const naming = new DesignName('d1.scrollbar')
      let scrollbar!: Scrollbar

      const HostComponent = defineComponent({
        setup() {
          scrollbar = new Scrollbar(
            props,
            element,
            naming,
            undefined,
            undefined,
            undefined,
            { width: ReactiveWidthRef }
          )

          // Before mount inside setup: disabled class stays false and width stays lazy
          expect(scrollbar.classes).toEqual({
            'd1-scrollbar--disabled': false
          })
          expect(scrollbar.hasInstance('width')).toBe(false)

          return () => h('div')
        }
      })

      const container = document.createElement('div')
      const app = createApp(HostComponent)
      app.mount(container)

      expect(scrollbar.classes).toEqual({
        'd1-scrollbar--disabled': false
      })
      expect(scrollbar.hasInstance('width')).toBe(true)

      widthItemRef.value = true
      await nextTick()
      expect(scrollbar.classes).toEqual({
        'd1-scrollbar--disabled': true
      })

      widthItemRef.value = false
      await nextTick()
      expect(scrollbar.classes).toEqual({
        'd1-scrollbar--disabled': false
      })

      app.unmount()
    })

    it.each([
      ['standard', { standard: true }],
      ['visible', { visible: true }]
    ] as const)('should keep width lazy while %s is enabled and activate lazily when disabled', async (propKey, initialProps) => {
      /** Mock width ref always reporting thin scrollbar / Мок ширины скроллбара для тонкого скроллбара */
      class ThinWidthRef extends ScrollbarWidthRef {
        override readonly item = ref<boolean>(true)
      }

      const props = reactive<ScrollbarProps>({ ...initialProps })
      const element = ref<HTMLElement | undefined>(document.createElement('div'))
      const naming = new DesignName('d1.scrollbar')
      let scrollbar!: Scrollbar

      const HostComponent = defineComponent({
        setup() {
          scrollbar = new Scrollbar(
            props,
            element,
            naming,
            undefined,
            undefined,
            undefined,
            { width: ThinWidthRef }
          )
          return () => h('div')
        }
      })

      const container = document.createElement('div')
      const app = createApp(HostComponent)

      try {
        app.mount(container)

        expect(scrollbar.classes).toEqual({
          'd1-scrollbar--disabled': false
        })
        expect(scrollbar.hasInstance('width')).toBe(false)

        props[propKey] = false
        await nextTick()

        expect(scrollbar.classes).toEqual({
          'd1-scrollbar--disabled': true
        })
        expect(scrollbar.hasInstance('width')).toBe(true)
      } finally {
        app.unmount()
      }
    })

    it('should not throw when reading classes with an inactive or missing effect scope', () => {
      const props = reactive<ScrollbarProps>({})
      const element = ref<HTMLElement | undefined>(document.createElement('div'))
      const naming = new DesignName('d1.scrollbar')
      let mountedScrollbar!: Scrollbar

      const HostComponent = defineComponent({
        setup() {
          mountedScrollbar = new Scrollbar(props, element, naming)
          return () => h('div')
        }
      })

      const container = document.createElement('div')
      const app = createApp(HostComponent)
      app.mount(container)
      // Unmount before classes has ever instantiated width -> isMounted stays true while scope.active becomes false
      app.unmount()

      expect(() => mountedScrollbar.classes).not.toThrow()
      expect(mountedScrollbar.classes).toEqual({
        'd1-scrollbar--disabled': false
      })
      expect(mountedScrollbar.hasInstance('width')).toBe(false)

      // Outside any effectScope
      const detachedScrollbar = new Scrollbar(props, element, naming)
      detachedScrollbar.isMounted.value = true
      expect(() => detachedScrollbar.classes).not.toThrow()
      expect(detachedScrollbar.classes).toEqual({
        'd1-scrollbar--disabled': false
      })
    })
  })

  describe('Conditional lifecycle activation & instance isolation', () => {
    it.each([
      ['divider', { divider: true }],
      ['dividerTop', { dividerTop: true }],
      ['dividerBottom', { dividerBottom: true }]
    ] as const)('should lazily activate ScrollbarBorder on mount when %s becomes enabled and clean up on unmount', async (_label, nextProps) => {
      const props = reactive<ScrollbarProps>({})
      const scrollElement = document.createElement('div')
      Object.defineProperty(scrollElement, 'scrollTop', { value: 20, writable: true, configurable: true })
      Object.defineProperty(scrollElement, 'scrollHeight', { value: 200, writable: true, configurable: true })
      Object.defineProperty(scrollElement, 'clientHeight', { value: 50, writable: true, configurable: true })

      const element = ref<HTMLElement | undefined>(scrollElement)
      const naming = new DesignName('d1.scrollbar')
      const emits = vi.fn()
      let scrollbar!: Scrollbar

      const HostComponent = defineComponent({
        setup() {
          scrollbar = new Scrollbar(
            props,
            element,
            naming,
            undefined,
            undefined,
            emits as unknown as ConstrEmit<ScrollbarEmits>
          )
          return () => h('div')
        }
      })

      const container = document.createElement('div')
      const app = createApp(HostComponent)
      app.mount(container)

      // Initially no divider props -> border stays lazy
      expect(scrollbar.hasInstance('border')).toBe(false)

      // Activating divider prop triggers condition watcher and mounts ScrollbarBorder
      Object.assign(props, nextProps)
      await nextTick()

      expect(scrollbar.hasInstance('border')).toBe(true)
      expect(scrollElement.dataset.top).toBe('top')
      expect(scrollElement.dataset.bottom).toBe('bottom')
      expect(scrollElement.dataset.scrollbarDivider).toBe('divider')
      expect(emits).toHaveBeenCalledWith('top', false)
      expect(emits).toHaveBeenCalledWith('bottom', false)

      // Unmount triggers ScrollbarBorder.onUnmounted -> resets dataset
      app.unmount()
      expect(scrollElement.dataset.top).toBe('none')
      expect(scrollElement.dataset.bottom).toBe('none')
      expect(scrollElement.dataset.scrollbarDivider).toBe('none')
    })

    it('should maintain independent state across separate Scrollbar instances', () => {
      const first = createOrchestrator({ props: { tag: 'section' } })
      const second = createOrchestrator({ props: { tag: 'aside' } })

      first.orchestrator.i('border')

      expect(first.orchestrator.tag).toBe('section')
      expect(second.orchestrator.tag).toBe('aside')
      expect(first.orchestrator.hasInstance('border')).toBe(true)
      expect(second.orchestrator.hasInstance('border')).toBe(false)

      first.scope.stop()
      second.scope.stop()
    })
  })
})

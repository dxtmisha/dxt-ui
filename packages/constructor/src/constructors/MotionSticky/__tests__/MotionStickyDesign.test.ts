// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  computed,
  createApp,
  defineComponent,
  h,
  nextTick,
  ref,
  type ComputedRef,
  type Ref,
  type VNode
} from 'vue'
import type {
  ConstrClasses,
  ConstrEmit,
  ConstrOptions,
  ConstrStyles,
  DesignName
} from '@dxtmisha/functional'

import { MotionSticky } from '../MotionSticky'
import { MotionStickyDesign } from '../MotionStickyDesign'
import type { MotionStickyPropsBasic } from '../props'
import type {
  MotionStickyClasses,
  MotionStickyComponents,
  MotionStickyEmits,
  MotionStickyExpose
} from '../types'

type MotionStickyDesignInstance = MotionStickyDesign<
  MotionStickyComponents,
  MotionStickyExpose,
  MotionStickyClasses,
  MotionStickyPropsBasic
>

describe('MotionStickyDesign', () => {
  const mountedCleanups: Array<() => void> = []
  const containers: HTMLElement[] = []

  afterEach(() => {
    while (mountedCleanups.length > 0) {
      mountedCleanups.pop()?.()
    }
    while (containers.length > 0) {
      containers.pop()?.remove()
    }
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  const createContainer = (): HTMLElement => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    containers.push(container)
    return container
  }

  const createDesignHost = (
    name: string = 'd1.motionSticky',
    optionsFactory?: (
      emit: ConstrEmit<MotionStickyEmits>
    ) => ConstrOptions<MotionStickyComponents, MotionStickyEmits, MotionStickyPropsBasic> | undefined,
    ItemConstructor: typeof MotionSticky = MotionSticky,
    onCreated?: (design: MotionStickyDesignInstance) => void
  ) => defineComponent({
    name: 'TestMotionStickyDesign',
    inheritAttrs: false,
    props: {
      elementScroll: [String, Object] as unknown as () => MotionStickyPropsBasic['elementScroll'],
      classActivity: String,
      tag: String
    },
    emits: ['sticky'],
    setup(props, context) {
      const typedEmit = context.emit as ConstrEmit<MotionStickyEmits>
      const design = new MotionStickyDesign<
        MotionStickyComponents,
        MotionStickyExpose,
        MotionStickyClasses,
        MotionStickyPropsBasic
      >(
        name,
        props,
        optionsFactory?.(typedEmit),
        ItemConstructor
      )

      onCreated?.(design)
      context.expose(design.expose())
      return design.render()
    }
  })

  describe('Standard functional requirements (Rendering, slots, classes, styles, and attrs)', () => {
    it('should render root div with default slot, merged classes, styles, external attrs, and listeners', () => {
      const classesToken = computed<ConstrClasses>(() => ({
        main: {
          'd1-motionSticky': true
        }
      }))
      const stylesToken = computed<ConstrStyles>(() => ({
        '--d1-motionSticky-offset': '12px'
      }))
      const clickHandler = vi.fn()

      const Component = createDesignHost(
        'd1.motionSticky',
        emit => ({
          emits: emit,
          classes: classesToken,
          styles: stylesToken
        })
      )

      const container = createContainer()
      const app = createApp({
        render: () => h(
          Component,
          {
            'id': 'sticky-root-1',
            'role': 'region',
            'aria-label': 'Sticky header',
            'class': 'external-sticky-class',
            'style': { top: '8px' },
            'data-testid': 'motion-sticky-root',
            'onClick': clickHandler
          },
          {
            default: () => h('span', { class: 'slot-child' }, 'Sticky content')
          }
        )
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="motion-sticky-root"]') as HTMLElement
      expect(rootElement).not.toBeNull()
      expect(rootElement.tagName).toBe('DIV')
      expect(rootElement.id).toBe('sticky-root-1')
      expect(rootElement.getAttribute('role')).toBe('region')
      expect(rootElement.getAttribute('aria-label')).toBe('Sticky header')
      expect(rootElement.classList.contains('d1-motionSticky')).toBe(true)
      expect(rootElement.classList.contains('external-sticky-class')).toBe(true)
      expect(rootElement.style.top).toBe('8px')
      expect(rootElement.style.getPropertyValue('--d1-motionSticky-offset')).toBe('12px')
      expect(rootElement.querySelector('.slot-child')?.textContent).toBe('Sticky content')

      rootElement.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      expect(clickHandler).toHaveBeenCalledTimes(1)
    })

    it('should render empty root element safely when default slot is omitted or undefined', () => {
      const Component = createDesignHost()
      const container = createContainer()

      const app = createApp({
        render: () => h('div', [
          h(Component, { 'data-testid': 'sticky-omitted-slot' }),
          h(Component, { 'data-testid': 'sticky-undefined-slot' }, { default: undefined })
        ])
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const omittedRoot = container.querySelector('[data-testid="sticky-omitted-slot"]') as HTMLElement
      const undefinedRoot = container.querySelector('[data-testid="sticky-undefined-slot"]') as HTMLElement

      expect(omittedRoot).not.toBeNull()
      expect(omittedRoot.tagName).toBe('DIV')
      expect(omittedRoot.childNodes.length).toBe(0)

      expect(undefinedRoot).not.toBeNull()
      expect(undefinedRoot.tagName).toBe('DIV')
      expect(undefinedRoot.childNodes.length).toBe(0)
    })

    it('should update rendered output when default slot content changes dynamically', async () => {
      const Component = createDesignHost()
      const container = createContainer()
      const showUpdated = ref(false)

      const app = createApp({
        render: () => h(
          Component,
          { 'data-testid': 'dynamic-slot-sticky' },
          {
            default: () => showUpdated.value
              ? h('span', { class: 'slot-node' }, 'Updated')
              : h('span', { class: 'slot-node' }, 'Initial')
          }
        )
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="dynamic-slot-sticky"]') as HTMLElement
      expect(rootElement.querySelector('.slot-node')?.textContent).toBe('Initial')

      showUpdated.value = true
      await nextTick()

      expect(rootElement.querySelector('.slot-node')?.textContent).toBe('Updated')
    })

    it('should render custom tag prop and update root element and elementHtml reactively when tag changes', async () => {
      const Component = createDesignHost()
      const container = createContainer()
      const currentTag = ref<string | undefined>('header')
      const stickyReference = ref<{ elementHtml?: HTMLElement } | undefined>(undefined)

      const app = createApp({
        render: () => h(
          Component,
          {
            'tag': currentTag.value,
            'ref': stickyReference,
            'data-testid': 'reactive-tag-sticky'
          },
          {
            default: () => 'Navigation'
          }
        )
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      let rootElement = container.querySelector('[data-testid="reactive-tag-sticky"]') as HTMLElement
      expect(rootElement.tagName).toBe('HEADER')
      expect(stickyReference.value?.elementHtml).toBe(rootElement)

      currentTag.value = 'section'
      await nextTick()

      rootElement = container.querySelector('[data-testid="reactive-tag-sticky"]') as HTMLElement
      expect(rootElement.tagName).toBe('SECTION')
      expect(stickyReference.value?.elementHtml).toBe(rootElement)

      currentTag.value = 'aside'
      await nextTick()

      rootElement = container.querySelector('[data-testid="reactive-tag-sticky"]') as HTMLElement
      expect(rootElement.tagName).toBe('ASIDE')
      expect(stickyReference.value?.elementHtml).toBe(rootElement)
    })
  })

  describe('Naming, classes, styles, and DesignConstructorAbstract contract', () => {
    it('should initialize naming, default initClasses/initStyles/initExpose, and filter class/style from getAttrs', () => {
      let capturedDesign: MotionStickyDesignInstance | undefined
      const classesToken = computed<ConstrClasses>(() => ({
        main: { 'd1-motionSticky': true }
      }))

      const Component = createDesignHost(
        'd1.motion-sticky',
        () => ({ classes: classesToken }),
        MotionSticky,
        (design) => {
          capturedDesign = design
        }
      )
      const container = createContainer()

      const app = createApp({
        render: () => h(Component, {
          'class': 'attr-class',
          'style': { opacity: '0.8' },
          'data-role': 'sticky-bar'
        })
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      expect(capturedDesign).toBeDefined()
      expect(capturedDesign!.getNaming().getName()).toBe('d1-motionSticky')
      expect(capturedDesign!.getKeyClass('main')).toEqual({
        key: 'main',
        class: 'd1-motionSticky attr-class'
      })
      expect(capturedDesign!.getAttrs()).toEqual({ 'data-role': 'sticky-bar' })

      const designInternals = capturedDesign as unknown as {
        initClasses: () => Partial<MotionStickyClasses>
        initExpose: () => MotionStickyExpose
        initStyles: () => ConstrStyles
      }
      expect(designInternals.initClasses()).toEqual({ main: {} })
      expect(designInternals.initExpose()).toEqual({})
      expect(designInternals.initStyles()).toEqual({})
    })

    it('should reactively update root classes and styles when options computed tokens change', async () => {
      const isPinned = ref(false)
      const stickyOffset = ref('4px')
      const classesToken = computed<ConstrClasses>(() => ({
        main: {
          'd1-motionSticky': true,
          'd1-motionSticky--pinned': isPinned.value
        }
      }))
      const stylesToken = computed<ConstrStyles>(() => ({
        '--d1-motionSticky-top': stickyOffset.value
      }))

      const Component = createDesignHost(
        'd1.motionSticky',
        () => ({
          classes: classesToken,
          styles: stylesToken
        })
      )
      const container = createContainer()

      const app = createApp({
        render: () => h(Component, { 'data-testid': 'reactive-tokens-sticky' })
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="reactive-tokens-sticky"]') as HTMLElement
      expect(rootElement.classList.contains('d1-motionSticky--pinned')).toBe(false)
      expect(rootElement.style.getPropertyValue('--d1-motionSticky-top')).toBe('4px')

      isPinned.value = true
      stickyOffset.value = '24px'
      await nextTick()

      expect(rootElement.classList.contains('d1-motionSticky--pinned')).toBe(true)
      expect(rootElement.style.getPropertyValue('--d1-motionSticky-top')).toBe('24px')
    })

    it('should handle omitted options cleanly while preserving fallthrough class and style attrs', () => {
      const Component = createDesignHost('d1.motionSticky')
      const container = createContainer()

      const app = createApp({
        render: () => h(Component, {
          'class': 'standalone-class',
          'style': 'z-index: 5;',
          'data-testid': 'no-options-sticky'
        })
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="no-options-sticky"]') as HTMLElement
      expect(rootElement.classList.contains('standalone-class')).toBe(true)
      expect(rootElement.style.zIndex).toBe('5')
    })
  })

  describe('Exposed API, Dependency Injection, and boundary values', () => {
    it('should forward props, element ref, naming, components, slots, and emits to ItemConstructor', () => {
      const constructorArgumentsSpy = vi.fn()
      const emitsSpy = vi.fn() as ConstrEmit<MotionStickyEmits>

      class SpyMotionSticky extends MotionSticky {
        constructor(...argumentsList: ConstructorParameters<typeof MotionSticky>) {
          super(...argumentsList)
          constructorArgumentsSpy(...argumentsList)
        }
      }

      const Component = createDesignHost(
        'd1.motionSticky',
        () => ({ emits: emitsSpy }),
        SpyMotionSticky
      )
      const container = createContainer()

      const app = createApp({
        render: () => h(
          Component,
          { tag: 'nav', classActivity: 'is-pinned', elementScroll: '#main' },
          { default: () => h('span', 'Menu') }
        )
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      expect(constructorArgumentsSpy).toHaveBeenCalledTimes(1)
      const [
        receivedProps,
        receivedElement,
        receivedNaming,
        receivedComponents,
        receivedSlots,
        receivedEmits
      ] = constructorArgumentsSpy.mock.calls[0]!

      expect(receivedProps).toMatchObject({
        tag: 'nav',
        classActivity: 'is-pinned',
        elementScroll: '#main'
      })
      expect(receivedElement.value).toBe(container.firstElementChild)
      expect(receivedNaming.getName()).toBe('d1-motionSticky')
      expect(receivedComponents).toBeUndefined()
      expect(typeof receivedSlots.default).toBe('function')
      expect(receivedEmits).toBe(emitsSpy)
    })

    it.each([
      ['empty string', ''],
      ['whitespace-only spaces', '   '],
      ['tabs and newlines', '\t \n\r'],
      ['undefined', undefined]
    ])('should fall back to div tag when tag prop is %s', (_label, tagValue) => {
      const Component = createDesignHost()
      const container = createContainer()

      const app = createApp({
        render: () => h(Component, {
          'tag': tagValue,
          'data-testid': 'fallback-tag-sticky'
        })
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="fallback-tag-sticky"]') as HTMLElement
      expect(rootElement.tagName).toBe('DIV')
    })

    it('should expose elementHtml, clear it on unmount, and preserve exact public API types', () => {
      let capturedDesign: MotionStickyDesignInstance | undefined
      const Component = createDesignHost(
        'd1.motionSticky',
        undefined,
        MotionSticky,
        (design) => {
          capturedDesign = design
        }
      )
      const container = createContainer()
      const stickyReference = ref<(MotionStickyExpose & { elementHtml: Ref<HTMLDivElement | undefined> }) | undefined>(undefined)

      const app = createApp({
        render: () => h(Component, {
          'ref': stickyReference,
          'data-testid': 'exposed-sticky'
        })
      })

      app.mount(container)

      const rootElement = container.querySelector('[data-testid="exposed-sticky"]') as HTMLDivElement
      expect(stickyReference.value?.elementHtml).toBe(rootElement)
      expect(capturedDesign).toBeDefined()

      const exposed = capturedDesign!.expose()
      expectTypeOf(exposed.elementHtml).toEqualTypeOf<ComputedRef<HTMLDivElement | undefined> | undefined>()
      expectTypeOf(capturedDesign!.render()).toEqualTypeOf<() => VNode | VNode[] | undefined>()
      expectTypeOf(capturedDesign!.getNaming()).toEqualTypeOf<DesignName>()
      expectTypeOf(capturedDesign!.getKeyClass('main').key).toEqualTypeOf<'main'>()

      app.unmount()
      expect(stickyReference.value?.elementHtml).toBeUndefined()
    })
  })

  describe('Multilingual / Unicode content and instance isolation', () => {
    it('should render Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji slot content accurately', () => {
      const Component = createDesignHost()
      const container = createContainer()
      const unicodeText = 'Привет Мир · Học tiếng Việt · Nguyễn · 你好 世界 · 🚀 👨‍👩‍👧‍👦'

      const app = createApp({
        render: () => h(
          Component,
          { 'data-testid': 'unicode-sticky' },
          { default: () => unicodeText }
        )
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="unicode-sticky"]') as HTMLElement
      expect(rootElement.textContent).toBe(unicodeText)
    })

    it('should isolate state across multiple concurrently mounted MotionStickyDesign instances', () => {
      const Component = createDesignHost('d1.motionSticky')
      const container = createContainer()

      const firstReference = ref<{ elementHtml?: HTMLElement } | undefined>(undefined)
      const secondReference = ref<{ elementHtml?: HTMLElement } | undefined>(undefined)

      const app = createApp({
        render: () => h('div', [
          h(
            Component,
            { 'ref': firstReference, 'tag': 'header', 'data-testid': 'sticky-a' },
            { default: () => 'First' }
          ),
          h(
            Component,
            { 'ref': secondReference, 'tag': 'footer', 'data-testid': 'sticky-b' },
            { default: () => 'Second' }
          )
        ])
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const firstElement = container.querySelector('[data-testid="sticky-a"]') as HTMLElement
      const secondElement = container.querySelector('[data-testid="sticky-b"]') as HTMLElement

      expect(firstElement.tagName).toBe('HEADER')
      expect(secondElement.tagName).toBe('FOOTER')
      expect(firstReference.value?.elementHtml).toBe(firstElement)
      expect(secondReference.value?.elementHtml).toBe(secondElement)
      expect(firstReference.value?.elementHtml).not.toBe(secondReference.value?.elementHtml)
      expect(firstElement.textContent).toBe('First')
      expect(secondElement.textContent).toBe('Second')
    })
  })

  describe('Lifecycle cleanup and lazy subordinate instantiation', () => {
    it('should keep MotionStickyElement uninstantiated during setup before mount', () => {
      let hasScrollInSetup = false
      let hasElementInSetup = true

      class TrackedMotionSticky extends MotionSticky {
        constructor(...argumentsList: ConstructorParameters<typeof MotionSticky>) {
          super(...argumentsList)
          hasScrollInSetup = this.hasInstance('scroll')
          hasElementInSetup = this.hasInstance('element')
        }
      }

      const Component = createDesignHost('d1.motionSticky', undefined, TrackedMotionSticky)
      const container = createContainer()

      const app = createApp({
        render: () => h(Component, { elementScroll: '#scroll-box' }, { default: () => 'Lazy' })
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      expect(hasScrollInSetup).toBe(true)
      expect(hasElementInSetup).toBe(false)
    })

    it('should remove passive scroll listeners and cancel animation frames on unmount', () => {
      const scrollContainer = createContainer()
      const removeEventListenerSpy = vi.spyOn(scrollContainer, 'removeEventListener')
      const cancelAnimationFrameSpy = vi.spyOn(window, 'cancelAnimationFrame')

      const Component = createDesignHost('d1.motionSticky')
      const hostContainer = createContainer()

      const app = createApp({
        render: () => h(Component, { elementScroll: scrollContainer }, { default: () => 'Cleanup' })
      })

      app.mount(hostContainer)
      app.unmount()

      expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })
      expect(cancelAnimationFrameSpy).toHaveBeenCalled()
    })
  })
})

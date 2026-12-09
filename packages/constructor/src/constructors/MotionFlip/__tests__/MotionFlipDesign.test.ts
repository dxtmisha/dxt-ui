// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, afterEach, vi } from 'vitest'
import { computed, type ComputedRef, createApp, defineComponent, h, nextTick, ref, type Ref } from 'vue'
import type { ConstrClasses, ConstrOptions, ConstrStyles } from '@dxtmisha/functional'

import { MotionFlip } from '../MotionFlip'
import { MotionFlipDesign } from '../MotionFlipDesign'
import type { MotionFlipPropsBasic } from '../props'
import type {
  MotionFlipClasses,
  MotionFlipComponents,
  MotionFlipEmits,
  MotionFlipExpose
} from '../types'

describe('MotionFlipDesign', () => {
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
    name: string = 'd1.motion-flip',
    optionsFactory?: () => ConstrOptions<MotionFlipComponents, MotionFlipEmits, MotionFlipPropsBasic>,
    ItemConstructor: typeof MotionFlip = MotionFlip,
    onCreated?: (design: MotionFlipDesign<MotionFlipComponents, MotionFlipExpose, MotionFlipClasses, MotionFlipPropsBasic>) => void
  ) => defineComponent({
    name: 'TestMotionFlipDesign',
    props: {
      auto: {
        type: Boolean,
        default: false
      },
      disabled: {
        type: Boolean,
        default: false
      }
    },
    setup(props, context) {
      const design = new MotionFlipDesign<
        MotionFlipComponents,
        MotionFlipExpose,
        MotionFlipClasses,
        MotionFlipPropsBasic
      >(
        name,
        props,
        optionsFactory?.(),
        ItemConstructor
      )

      onCreated?.(design)
      context.expose(design.expose())
      return design.render()
    }
  })

  describe('Standard functional requirements (Rendering, slots, classes, styles, and attrs)', () => {
    it('should render root div with default slot, merged classes, styles, and external attrs', () => {
      const classesToken = computed<ConstrClasses>(() => ({
        main: {
          'd1-motionFlip': true
        }
      }))
      const stylesToken = computed<ConstrStyles>(() => ({
        '--d1-motionFlip-custom': '12px'
      }))

      const Component = createDesignHost(
        'd1.motionFlip',
        () => ({
          classes: classesToken,
          styles: stylesToken
        })
      )

      const container = createContainer()
      const app = createApp({
        render: () => h(
          Component,
          {
            'id': 'flip-root-1',
            'role': 'region',
            'aria-label': 'Animated list',
            'class': 'external-flip-class',
            'style': { marginTop: '8px' },
            'data-testid': 'motion-flip-root'
          },
          {
            default: () => h('div', { class: 'child-item' }, 'Item')
          }
        )
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="motion-flip-root"]') as HTMLElement
      expect(rootElement).not.toBeNull()
      expect(rootElement.tagName).toBe('DIV')
      expect(rootElement.id).toBe('flip-root-1')
      expect(rootElement.getAttribute('role')).toBe('region')
      expect(rootElement.getAttribute('aria-label')).toBe('Animated list')
      expect(rootElement.classList.contains('d1-motionFlip')).toBe(true)
      expect(rootElement.classList.contains('external-flip-class')).toBe(true)
      expect(rootElement.style.marginTop).toBe('8px')
      expect(rootElement.style.getPropertyValue('--d1-motionFlip-custom')).toBe('12px')
      expect(rootElement.querySelector('.child-item')?.textContent).toBe('Item')
    })

    it('should render empty root div safely when default slot is omitted', () => {
      const Component = createDesignHost()
      const container = createContainer()

      const app = createApp({
        render: () => h(Component, { 'data-testid': 'empty-flip' })
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="empty-flip"]') as HTMLElement
      expect(rootElement).not.toBeNull()
      expect(rootElement.tagName).toBe('DIV')
      expect(rootElement.childNodes.length).toBe(0)
    })

    it('should update rendered output when default slot content changes dynamically', async () => {
      const Component = createDesignHost()
      const container = createContainer()
      const showSecond = ref(false)

      const app = createApp({
        render: () => h(
          Component,
          { 'data-testid': 'dynamic-slot-flip' },
          {
            default: () => showSecond.value
              ? h('span', { class: 'slot-node' }, 'Second')
              : h('span', { class: 'slot-node' }, 'First')
          }
        )
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="dynamic-slot-flip"]') as HTMLElement
      expect(rootElement.querySelector('.slot-node')?.textContent).toBe('First')

      showSecond.value = true
      await nextTick()

      expect(rootElement.querySelector('.slot-node')?.textContent).toBe('Second')
    })

    it('should merge external onTransitionend with internal MotionFlip.onTransition handler', () => {
      const internalTransitionSpy = vi.fn()
      const externalTransitionHandler = vi.fn()

      class TrackedMotionFlip extends MotionFlip {
        override readonly onTransition = internalTransitionSpy
      }

      const Component = createDesignHost('d1.motion-flip', undefined, TrackedMotionFlip)
      const container = createContainer()

      const app = createApp({
        render: () => h(Component, {
          'data-testid': 'transition-flip',
          'onTransitionend': externalTransitionHandler
        })
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="transition-flip"]') as HTMLElement
      const transitionEvent = new Event('transitionend', { bubbles: true })
      rootElement.dispatchEvent(transitionEvent)

      expect(externalTransitionHandler).toHaveBeenCalledTimes(1)
      expect(externalTransitionHandler).toHaveBeenCalledWith(transitionEvent)
      expect(internalTransitionSpy).toHaveBeenCalledTimes(1)
      expect(internalTransitionSpy).toHaveBeenCalledWith(transitionEvent)
    })
  })

  describe('Naming, subclasses, and DesignConstructorAbstract contract', () => {
    it('should initialize naming and item subclass key', () => {
      let capturedDesign:
        | MotionFlipDesign<MotionFlipComponents, MotionFlipExpose, MotionFlipClasses, MotionFlipPropsBasic>
        | undefined

      const Component = createDesignHost('d1.motion-flip', undefined, MotionFlip, (design) => {
        capturedDesign = design
      })
      const container = createContainer()

      const app = createApp({
        render: () => h(Component)
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      expect(capturedDesign).toBeDefined()
      expect(capturedDesign!.getNaming().getName()).toBe('d1-motionFlip')
      expect(capturedDesign!.getKeyClass('item')).toEqual({
        key: 'item',
        class: 'd1-motionFlip__item'
      })
    })

    it('should allow options.classes to override subclass entry while normalizing main class', () => {
      let capturedDesign:
        | MotionFlipDesign<MotionFlipComponents, MotionFlipExpose, MotionFlipClasses, MotionFlipPropsBasic>
        | undefined

      const classesToken = computed<ConstrClasses>(() => ({
        main: { 'custom-main': true },
        item: 'custom-item-class'
      }))

      const Component = createDesignHost(
        'd1.motion-flip',
        () => ({ classes: classesToken }),
        MotionFlip,
        (design) => {
          capturedDesign = design
        }
      )
      const container = createContainer()

      const app = createApp({
        render: () => h(Component, { class: 'attr-class' })
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      expect(capturedDesign!.getKeyClass('item')).toEqual({
        key: 'item',
        class: 'custom-item-class'
      })
      expect(capturedDesign!.getKeyClass('main')).toEqual({
        key: 'main',
        class: 'custom-main attr-class'
      })
    })

    it('should reactively update root classes and styles when options computed tokens change', async () => {
      const isHighlighted = ref(false)
      const customGap = ref('8px')
      const classesToken = computed<ConstrClasses>(() => ({
        main: {
          'd1-motionFlip': true,
          'd1-motionFlip--highlighted': isHighlighted.value
        }
      }))
      const stylesToken = computed<ConstrStyles>(() => ({
        '--d1-motionFlip-gap': customGap.value
      }))

      const Component = createDesignHost(
        'd1.motionFlip',
        () => ({
          classes: classesToken,
          styles: stylesToken
        })
      )
      const container = createContainer()

      const app = createApp({
        render: () => h(Component, { 'data-testid': 'reactive-tokens-flip' })
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const rootElement = container.querySelector('[data-testid="reactive-tokens-flip"]') as HTMLElement
      expect(rootElement.classList.contains('d1-motionFlip--highlighted')).toBe(false)
      expect(rootElement.style.getPropertyValue('--d1-motionFlip-gap')).toBe('8px')

      isHighlighted.value = true
      customGap.value = '16px'
      await nextTick()

      expect(rootElement.classList.contains('d1-motionFlip--highlighted')).toBe(true)
      expect(rootElement.style.getPropertyValue('--d1-motionFlip-gap')).toBe('16px')
    })
  })

  describe('Exposed API, Dependency Injection, and falsy prop boundaries', () => {
    it('should expose elementHtml ref, stop, and update delegated to the MotionFlip orchestrator', async () => {
      const stopSpy = vi.fn()
      const updateSpy = vi.fn(async (callback: () => Promise<void> | void) => {
        await callback()
      })

      class CustomMotionFlip extends MotionFlip {
        override readonly stop = stopSpy
        override readonly update = updateSpy
      }

      const Component = createDesignHost('d1.motion-flip', undefined, CustomMotionFlip)
      const container = createContainer()

      const flipRef = ref<(MotionFlipExpose & { elementHtml: Ref<HTMLDivElement | undefined> }) | undefined>(undefined)
      const app = createApp({
        render: () => h(Component, {
          'ref': flipRef,
          'data-testid': 'exposed-flip'
        })
      })

      app.mount(container)

      const rootElement = container.querySelector('[data-testid="exposed-flip"]') as HTMLDivElement
      expect(flipRef.value?.elementHtml).toBe(rootElement)

      const callback = vi.fn()
      await flipRef.value!.update(callback)
      expect(updateSpy).toHaveBeenCalledTimes(1)
      expect(updateSpy).toHaveBeenCalledWith(callback)
      expect(callback).toHaveBeenCalledTimes(1)

      flipRef.value!.stop()
      expect(stopSpy).toHaveBeenCalledTimes(1)

      app.unmount()
      expect(flipRef.value?.elementHtml).toBeUndefined()
    })

    it('should forward props, element ref, naming, components, slots, and emits to ItemConstructor', () => {
      const constructorArgsSpy = vi.fn()
      const emitsSpy = vi.fn()

      class SpyMotionFlip extends MotionFlip {
        constructor(...args: ConstructorParameters<typeof MotionFlip>) {
          super(...args)
          constructorArgsSpy(...args)
        }
      }

      const Component = createDesignHost(
        'd1.motionFlip',
        () => ({ emits: emitsSpy }),
        SpyMotionFlip
      )
      const container = createContainer()

      const app = createApp({
        render: () => h(
          Component,
          { auto: false, disabled: false },
          { default: () => h('div', 'Child') }
        )
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      expect(constructorArgsSpy).toHaveBeenCalledTimes(1)
      const [receivedProps, receivedElement, receivedNaming, receivedComponents, receivedSlots, receivedEmits]
        = constructorArgsSpy.mock.calls[0]!

      expect(receivedProps).toMatchObject({ auto: false, disabled: false })
      expect(receivedElement.value).toBe(container.firstElementChild)
      expect(receivedNaming.getName()).toBe('d1-motionFlip')
      expect(receivedComponents).toBeUndefined()
      expect(typeof receivedSlots.default).toBe('function')
      expect(receivedEmits).toBe(emitsSpy)
    })

    it('should isolate state across multiple concurrently mounted MotionFlipDesign instances', () => {
      const Component = createDesignHost('d1.motionFlip')
      const container = createContainer()

      const firstRef = ref<(MotionFlipExpose & { elementHtml: Ref<HTMLDivElement | undefined> }) | undefined>(undefined)
      const secondRef = ref<(MotionFlipExpose & { elementHtml: Ref<HTMLDivElement | undefined> }) | undefined>(undefined)

      const app = createApp({
        render: () => h('div', [
          h(Component, { 'ref': firstRef, 'data-testid': 'flip-a' }, { default: () => 'A' }),
          h(Component, { 'ref': secondRef, 'data-testid': 'flip-b' }, { default: () => 'B' })
        ])
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      const firstElement = container.querySelector('[data-testid="flip-a"]') as HTMLDivElement
      const secondElement = container.querySelector('[data-testid="flip-b"]') as HTMLDivElement

      expect(firstRef.value?.elementHtml).toBe(firstElement)
      expect(secondRef.value?.elementHtml).toBe(secondElement)
      expect(firstRef.value?.elementHtml).not.toBe(secondRef.value?.elementHtml)
      expect(firstElement.textContent).toBe('A')
      expect(secondElement.textContent).toBe('B')
    })

    it('should expose exact public API types and preserve lazy subordinate instantiation during render and expose', () => {
      let capturedLogic: MotionFlip | undefined
      const registerLogic = (instance: MotionFlip) => {
        capturedLogic = instance
      }
      let capturedDesign:
        | MotionFlipDesign<MotionFlipComponents, MotionFlipExpose, MotionFlipClasses, MotionFlipPropsBasic>
        | undefined

      class TrackedMotionFlip extends MotionFlip {
        constructor(...args: ConstructorParameters<typeof MotionFlip>) {
          super(...args)
          registerLogic(this)
        }
      }

      const Component = createDesignHost(
        'd1.motionFlip',
        undefined,
        TrackedMotionFlip,
        (design) => {
          capturedDesign = design
        }
      )
      const container = createContainer()

      const app = createApp({
        render: () => h(Component, { auto: false, disabled: false }, { default: () => h('div', 'Item') })
      })

      app.mount(container)
      mountedCleanups.push(() => app.unmount())

      expect(capturedDesign).toBeDefined()
      expect(capturedLogic).toBeDefined()

      const exposed = capturedDesign!.expose()
      expectTypeOf(exposed.stop).returns.toEqualTypeOf<void>()
      expectTypeOf(exposed.update).returns.toEqualTypeOf<Promise<void>>()
      expectTypeOf(exposed.elementHtml).toEqualTypeOf<ComputedRef<HTMLDivElement | undefined> | undefined>()
      expectTypeOf(capturedDesign!.getKeyClass('item').class).toEqualTypeOf<string | undefined>()

      // Mounting, rendering, and exposing in manual mode must not eagerly allocate any MotionFlip subordinate
      expect(capturedLogic!.hasInstance('action')).toBe(false)
      expect(capturedLogic!.hasInstance('elementManager')).toBe(false)
      expect(capturedLogic!.hasInstance('items')).toBe(false)
      expect(capturedLogic!.hasInstance('observer')).toBe(false)
    })
  })
})

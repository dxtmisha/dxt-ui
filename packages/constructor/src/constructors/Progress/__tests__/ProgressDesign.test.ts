// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  computed,
  createApp,
  defineComponent,
  h,
  nextTick,
  reactive,
  ref,
  type ComputedRef,
  type Ref,
  type VNode
} from 'vue'
import type { ConstrClasses, ConstrStyles, DesignName } from '@dxtmisha/functional'

import { Progress } from '../Progress'
import { ProgressDesign } from '../ProgressDesign'
import { defaultsProgress, type ProgressProps } from '../props'
import type { ProgressClasses, ProgressComponents, ProgressExpose } from '../types'

type ProgressDesignInstance = ProgressDesign<
  ProgressComponents,
  ProgressExpose,
  ProgressClasses,
  ProgressProps
>

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
  vi.restoreAllMocks()
})

describe('ProgressDesign', () => {
  describe('Standard functional requirements (Linear, circular, point, and attrs)', () => {
    it('should render linear progress in DOM, merge styles/attrs, and bind/clear elementHtml', async () => {
      const container = document.createElement('div')
      document.body.appendChild(container)
      cleanups.push(() => container.remove())

      let capturedDesign: ProgressDesignInstance | undefined
      const progressReference = ref<(ProgressExpose & { elementHtml: Ref<HTMLDivElement | undefined> }) | undefined>(undefined)

      const Component = defineComponent({
        inheritAttrs: false,
        setup(_, context) {
          const props = reactive<ProgressProps>({
            ...(defaultsProgress as ProgressProps),
            value: 60,
            linear: true,
            point: true
          })

          const classesToken = computed<ConstrClasses>(() => ({
            main: {
              'd1-progress': true
            }
          }))
          const stylesToken = computed<ConstrStyles>(() => ({
            '--d1-progress-custom': '6px'
          }))

          const design = new ProgressDesign<
            ProgressComponents,
            ProgressExpose,
            ProgressClasses,
            ProgressProps
          >('d1.progress', props, {
            classes: classesToken,
            styles: stylesToken
          })

          capturedDesign = design
          context.expose(design.expose())
          return design.render()
        }
      })

      const app = createApp({
        render: () => h(Component, {
          'ref': progressReference,
          'data-testid': 'linear-progress',
          'class': 'external-progress',
          'style': { opacity: '0.95' }
        })
      })
      app.mount(container)
      await nextTick()

      const rootElement = container.querySelector('[data-testid="linear-progress"]') as HTMLDivElement
      expect(rootElement).not.toBeNull()
      expect(rootElement.tagName.toLowerCase()).toBe('div')
      expect(rootElement.getAttribute('role')).toBe('progressbar')
      expect(rootElement.getAttribute('aria-valuenow')).toBe('60')
      expect(rootElement.classList.contains('d1-progress')).toBe(true)
      expect(rootElement.classList.contains('external-progress')).toBe(true)
      expect(rootElement.style.opacity).toBe('0.95')
      expect(rootElement.style.getPropertyValue('--d1-progress-custom')).toBe('6px')
      expect(rootElement.style.getPropertyValue('--d1-progress-sys-value')).toBe('40%')
      expect(progressReference.value?.elementHtml).toBe(rootElement)

      const point = rootElement.querySelector('.d1-progress__point')
      expect(point).not.toBeNull()
      expect(point?.getAttribute('aria-hidden')).toBe('true')

      expect(capturedDesign).toBeDefined()
      expectTypeOf(capturedDesign!.expose().elementHtml).toEqualTypeOf<ComputedRef<HTMLDivElement | undefined> | undefined>()
      expectTypeOf(capturedDesign!.render()).toEqualTypeOf<() => VNode | VNode[] | undefined>()
      expectTypeOf(capturedDesign!.renderCircle()).toEqualTypeOf<VNode[]>()
      expectTypeOf(capturedDesign!.renderPoint()).toEqualTypeOf<VNode[]>()
      expectTypeOf(capturedDesign!.getNaming()).toEqualTypeOf<DesignName>()
      expectTypeOf(capturedDesign!.getKeyClass('point').key).toEqualTypeOf<'point'>()

      app.unmount()
      expect(progressReference.value?.elementHtml).toBeUndefined()
    })

    it('should render circular progress with decorative hidden circles and viewBox in DOM', async () => {
      const container = document.createElement('div')
      document.body.appendChild(container)
      cleanups.push(() => container.remove())

      const Component = defineComponent({
        setup() {
          const props = reactive<ProgressProps>({
            ...(defaultsProgress as ProgressProps),
            circular: true,
            value: 50
          })

          const classesToken = computed<ConstrClasses>(() => ({
            main: {
              'd1-progress': true
            }
          }))

          const design = new ProgressDesign<
            ProgressComponents,
            ProgressExpose,
            ProgressClasses,
            ProgressProps
          >('d1.progress', props, {
            classes: classesToken
          })

          return design.render()
        }
      })

      const app = createApp(Component)
      app.mount(container)
      cleanups.push(() => app.unmount())
      await nextTick()

      const svgElement = container.querySelector('svg')
      expect(svgElement).not.toBeNull()
      expect(svgElement?.getAttribute('viewBox')).toBe('0 0 48 48')
      expect(svgElement?.style.getPropertyValue('--d1-progress-sys-value')).toBe('50')

      const circle = svgElement?.querySelector('.d1-progress__circle')
      const circleSub = svgElement?.querySelector('.d1-progress__circleSub')
      expect(circle).not.toBeNull()
      expect(circleSub).not.toBeNull()
      expect(circle?.getAttribute('aria-hidden')).toBe('true')
      expect(circleSub?.getAttribute('aria-hidden')).toBe('true')
    })

    it('should render decorative point only for determinate linear or indeterminate type1, and hide in type2/type3/circular', async () => {
      const container = document.createElement('div')
      document.body.appendChild(container)
      cleanups.push(() => container.remove())

      const props = reactive<ProgressProps>({
        ...(defaultsProgress as ProgressProps),
        clientOnly: false,
        linear: true,
        point: true,
        indeterminate: 'type1'
      })

      const Component = defineComponent({
        inheritAttrs: false,
        setup() {
          const classesToken = computed<ConstrClasses>(() => ({
            main: {
              'd1-progress': true
            }
          }))

          const design = new ProgressDesign<
            ProgressComponents,
            ProgressExpose,
            ProgressClasses,
            ProgressProps
          >('d1.progress', props, {
            classes: classesToken
          })

          return design.render()
        }
      })

      const app = createApp(defineComponent({
        render: () => h(Component, { 'data-testid': 'progress-root', 'class': 'custom-host' })
      }))
      app.mount(container)
      cleanups.push(() => app.unmount())
      await nextTick()

      const root = container.querySelector('[data-testid="progress-root"]')
      expect(root).not.toBeNull()
      expect(root?.classList.contains('d1-progress')).toBe(true)
      expect(root?.classList.contains('custom-host')).toBe(true)

      const point = root?.querySelector('.d1-progress__point')
      expect(point).not.toBeNull()
      expect(point?.getAttribute('aria-hidden')).toBe('true')

      props.indeterminate = 'type2'
      await nextTick()
      expect(root?.querySelector('.d1-progress__point')).toBeNull()

      props.indeterminate = 'type3'
      await nextTick()
      expect(root?.querySelector('.d1-progress__point')).toBeNull()

      // Determinate value re-enables point in linear mode, circular disables it
      props.value = 30
      await nextTick()
      expect(root?.querySelector('.d1-progress__point')).not.toBeNull()

      props.circular = true
      await nextTick()
      const svgRoot = container.querySelector('[data-testid="progress-root"]')
      expect(svgRoot?.tagName.toLowerCase()).toBe('svg')
      expect(svgRoot?.querySelector('.d1-progress__point')).toBeNull()
      expect(svgRoot?.querySelectorAll('circle')).toHaveLength(2)
    })

    it('should render the point only in linear mode with a determinate value via direct render helpers', () => {
      const properties = reactive<ProgressProps>({ linear: true, point: true })
      const isValue = vi.spyOn(Progress.prototype, 'isValue').mockReturnValue(true)
      let design: ProgressDesignInstance | undefined
      const component = defineComponent({
        setup() {
          design = new ProgressDesign('d1.progress', properties)
          return () => h('div')
        }
      })
      const container = document.createElement('div')
      const app = createApp(component)
      app.mount(container)
      cleanups.push(() => app.unmount())

      expect(design?.renderPoint()).toHaveLength(1)
      expect(design?.renderCircle()).toEqual([])
      expect(isValue).toHaveBeenCalled()

      properties.circular = true
      expect(design?.renderPoint()).toEqual([])
      expect(design?.renderCircle()).toHaveLength(2)
    })
  })

  describe('DesignConstructorAbstract contract, DI, animation merging, and boundary states', () => {
    it('should initialize subclasses (circle, circleSub, point) and forward all constructor arguments to ItemConstructor', () => {
      const constructorArgumentsSpy = vi.fn()
      let capturedDesign: ProgressDesignInstance | undefined

      class SpyProgress extends Progress {
        constructor(...argumentsList: ConstructorParameters<typeof Progress>) {
          super(...argumentsList)
          constructorArgumentsSpy(...argumentsList)
        }
      }

      const Component = defineComponent({
        setup() {
          const props = reactive<ProgressProps>({
            ...(defaultsProgress as ProgressProps),
            value: 25
          })

          capturedDesign = new ProgressDesign<
            ProgressComponents,
            ProgressExpose,
            ProgressClasses,
            ProgressProps
          >('d1.progress', props, undefined, SpyProgress)

          return capturedDesign.render()
        }
      })

      const container = document.createElement('div')
      const app = createApp(Component)
      app.mount(container)
      cleanups.push(() => app.unmount())

      expect(constructorArgumentsSpy).toHaveBeenCalledTimes(1)
      const [receivedProps, receivedElement, receivedNaming] = constructorArgumentsSpy.mock.calls[0]!
      expect(receivedProps).toMatchObject({ value: 25 })
      expect(receivedElement.value).toBe(container.firstElementChild)
      expect(receivedNaming.getName()).toBe('d1-progress')

      expect(capturedDesign?.getKeyClass('circle')).toEqual({
        key: 'circle',
        class: 'd1-progress__circle'
      })
      expect(capturedDesign?.getKeyClass('circleSub')).toEqual({
        key: 'circleSub',
        class: 'd1-progress__circleSub'
      })
      expect(capturedDesign?.getKeyClass('point')).toEqual({
        key: 'point',
        class: 'd1-progress__point'
      })
    })

    it('should return undefined from initRender when item.isRender() is false', () => {
      class UnreadyProgress extends Progress {
        override isRender(): boolean {
          return false
        }
      }

      const Component = defineComponent({
        setup() {
          const design = new ProgressDesign<
            ProgressComponents,
            ProgressExpose,
            ProgressClasses,
            ProgressProps
          >('d1.progress', { clientOnly: true, visible: true }, undefined, UnreadyProgress)

          return design.render()
        }
      })

      const container = document.createElement('div')
      const app = createApp(Component)
      app.mount(container)
      cleanups.push(() => app.unmount())

      expect(container.firstElementChild).toBeNull()
    })

    it('should merge external onAnimationend with internal Progress.onAnimation while hiding', async () => {
      const container = document.createElement('div')
      document.body.appendChild(container)
      cleanups.push(() => container.remove())

      const externalAnimationEnd = vi.fn()
      let capturedLogic: Progress | undefined
      const registerLogic = (instance: Progress) => {
        capturedLogic = instance
      }

      class TrackedProgress extends Progress {
        constructor(...argumentsList: ConstructorParameters<typeof Progress>) {
          super(...argumentsList)
          registerLogic(this)
        }
      }

      const Component = defineComponent({
        inheritAttrs: false,
        setup() {
          const props = reactive<ProgressProps>({
            ...(defaultsProgress as ProgressProps),
            clientOnly: false,
            visible: true
          })

          const design = new ProgressDesign<
            ProgressComponents,
            ProgressExpose,
            ProgressClasses,
            ProgressProps
          >('d1.progress', props, undefined, TrackedProgress)

          return design.render()
        }
      })

      const app = createApp({
        render: () => h(Component, {
          'data-testid': 'animated-progress',
          'onAnimationend': externalAnimationEnd
        })
      })
      app.mount(container)
      cleanups.push(() => app.unmount())
      await nextTick()

      capturedLogic!.hide.value = true
      await nextTick()

      const rootElement = container.querySelector('[data-testid="animated-progress"]') as HTMLElement
      const hiddenEvent = new Event('animationend') as AnimationEvent
      Object.defineProperty(hiddenEvent, 'animationName', { value: 'd1-progress-linear-hidden' })
      rootElement.dispatchEvent(hiddenEvent)
      await nextTick()

      expect(externalAnimationEnd).toHaveBeenCalledTimes(1)
      expect(capturedLogic!.hide.value).toBe(false)
    })

    it('should isolate state across concurrently mounted linear and circular ProgressDesign instances', async () => {
      const container = document.createElement('div')
      document.body.appendChild(container)
      cleanups.push(() => container.remove())

      const createHost = (initialProps: ProgressProps) => defineComponent({
        inheritAttrs: false,
        setup() {
          const design = new ProgressDesign<
            ProgressComponents,
            ProgressExpose,
            ProgressClasses,
            ProgressProps
          >('d1.progress', reactive(initialProps))

          return design.render()
        }
      })

      const LinearHost = createHost({ ...(defaultsProgress as ProgressProps), value: 20, point: true })
      const CircularHost = createHost({ ...(defaultsProgress as ProgressProps), value: 80, circular: true })

      const app = createApp({
        render: () => h('div', [
          h(LinearHost, { 'data-testid': 'progress-linear' }),
          h(CircularHost, { 'data-testid': 'progress-circular' })
        ])
      })
      app.mount(container)
      cleanups.push(() => app.unmount())
      await nextTick()

      const linearElement = container.querySelector('[data-testid="progress-linear"]') as HTMLElement
      const circularElement = container.querySelector('[data-testid="progress-circular"]') as HTMLElement

      expect(linearElement.tagName.toLowerCase()).toBe('div')
      expect(linearElement.getAttribute('aria-valuenow')).toBe('20')
      expect(linearElement.querySelector('.d1-progress__point')).not.toBeNull()

      expect(circularElement.tagName.toLowerCase()).toBe('svg')
      expect(circularElement.getAttribute('aria-valuenow')).toBe('80')
      expect(circularElement.querySelectorAll('circle')).toHaveLength(2)
    })
  })
})

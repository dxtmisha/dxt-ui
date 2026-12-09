// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  computed,
  createApp,
  defineComponent,
  h,
  nextTick,
  reactive,
  type Ref,
  type VNode
} from 'vue'
import type { ConstrClasses, ConstrExpose, ConstrStyles } from '@dxtmisha/functional'

import { MotionAxis } from '../MotionAxis'
import { MotionAxisDesign } from '../MotionAxisDesign'
import type { MotionAxisProps, MotionAxisPropsBasic } from '../props'
import type { MotionAxisClasses, MotionAxisComponents, MotionAxisEmits, MotionAxisExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
  vi.useRealTimers()
  vi.restoreAllMocks()
})

interface MountOptions {
  initialProps?: MotionAxisProps
  initialSlots?: Record<string, unknown>
  rootAttrs?: Record<string, unknown>
  extraClasses?: Record<string, unknown>
  extraStyles?: ConstrStyles
  ItemConstructor?: typeof MotionAxis
}

async function mountMotionAxisDesign(options: MountOptions = {}) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  cleanups.push(() => container.remove())

  const props = reactive<MotionAxisProps>({
    axis: 'x',
    direction: 'auto',
    ...options.initialProps
  })
  const slotsRef = reactive<Record<string, unknown>>(
    options.initialSlots ?? {
      'slide-1': () => h('span', 'First slide'),
      'slide-2': () => h('span', 'Second slide')
    }
  )
  const emitted: Array<{ event: keyof MotionAxisEmits, args: unknown[] }> = []
  let exposedResult!: ConstrExpose<HTMLDivElement, MotionAxisExpose>
  let designInstance!: MotionAxisDesign<
    MotionAxisComponents,
    MotionAxisExpose,
    MotionAxisClasses,
    MotionAxisPropsBasic
  >

  const Host = defineComponent({
    inheritAttrs: false,
    setup() {
      const classesToken = computed<ConstrClasses>(() => ({
        main: {
          'd1-motionAxis': true
        },
        ...options.extraClasses
      }))
      const stylesToken = computed<ConstrStyles>(() => options.extraStyles ?? {})

      designInstance = new MotionAxisDesign<
        MotionAxisComponents,
        MotionAxisExpose,
        MotionAxisClasses,
        MotionAxisPropsBasic
      >(
        'd1.motionAxis',
        props,
        {
          classes: classesToken,
          styles: stylesToken,
          emits: ((event: keyof MotionAxisEmits, ...args: unknown[]) => {
            emitted.push({ event, args })
          }) as never
        },
        options.ItemConstructor
      )

      exposedResult = designInstance.expose()
      return designInstance.render()
    }
  })

  const app = createApp({
    render() {
      return h(Host, options.rootAttrs ?? null, { ...slotsRef } as Record<string, () => VNode>)
    }
  })
  app.mount(container)
  cleanups.push(() => app.unmount())
  await nextTick()

  return {
    container,
    props,
    slotsRef,
    emitted,
    exposedResult,
    elementHtmlRef: exposedResult.elementHtml as Ref<HTMLDivElement | undefined>,
    designInstance
  }
}

describe('MotionAxisDesign', () => {
  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should render root container, bind ref to elementHtml, and expose all 9 navigation methods', async () => {
      const { container, elementHtmlRef, exposedResult } = await mountMotionAxisDesign({
        initialProps: {
          selected: 'slide-1'
        }
      })

      const rootElement = container.querySelector('.d1-motionAxis')
      expect(rootElement).not.toBeNull()
      expect(rootElement?.tagName.toLowerCase()).toBe('div')
      expect(elementHtmlRef.value).toBe(rootElement)

      // Only selected slide is rendered initially
      const slides = rootElement?.querySelectorAll('[data-key]')
      expect(slides?.length).toBe(1)
      expect(slides?.[0]?.getAttribute('data-key')).toBe('slide-1')
      expect(slides?.[0]?.classList.contains('d1-motionAxis__slide')).toBe(true)
      expect(slides?.[0]?.classList.contains('d1-motionAxis__slide--active')).toBe(true)
      expect(slides?.[0]?.textContent).toBe('First slide')

      // All 9 expose methods are present
      expect(typeof exposedResult.next).toBe('function')
      expect(typeof exposedResult.back).toBe('function')
      expect(typeof exposedResult.to).toBe('function')
      expect(typeof exposedResult.top).toBe('function')
      expect(typeof exposedResult.right).toBe('function')
      expect(typeof exposedResult.bottom).toBe('function')
      expect(typeof exposedResult.left).toBe('function')
      expect(typeof exposedResult.down).toBe('function')
      expect(typeof exposedResult.up).toBe('function')
    })

    it('should keep all subordinate helpers uninstantiated on static mount until navigation occurs', async () => {
      vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation(() => 1)
      vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {})

      const { designInstance, exposedResult } = await mountMotionAxisDesign({
        initialProps: {
          selected: 'slide-1',
          animationHeight: true
        }
      })

      const item = (designInstance as unknown as { item: MotionAxis }).item

      expect(item.hasInstance('element')).toBe(false)
      expect(item.hasInstance('go')).toBe(false)
      expect(item.hasInstance('model')).toBe(false)
      expect(item.hasInstance('previous')).toBe(false)
      expect(item.hasInstance('selected')).toBe(false)
      expect(item.hasInstance('slides')).toBe(false)
      expect(item.hasInstance('status')).toBe(false)
      expect(item.hasInstance('styles')).toBe(false)

      exposedResult.next()
      await nextTick()

      expect(item.hasInstance('go')).toBe(true)
      expect(item.hasInstance('slides')).toBe(true)
      expect(item.hasInstance('status')).toBe(true)
      expect(item.hasInstance('selected')).toBe(true)
      expect(item.hasInstance('model')).toBe(true)
      expect(item.hasInstance('element')).toBe(true)
      expect(item.hasInstance('previous')).toBe(true)
    })

    it('should provide design classes, empty initStyles, and merge external attrs, class, and style', async () => {
      const onRootClick = vi.fn()
      const { container, designInstance } = await mountMotionAxisDesign({
        initialProps: {
          selected: 'slide-1'
        },
        extraStyles: {
          '--custom-axis-gap': '8px'
        },
        rootAttrs: {
          'class': 'custom-extra-class',
          'style': { opacity: '0.9' },
          'data-testid': 'axis-root',
          'aria-label': 'Slide switcher',
          'onClick': onRootClick
        }
      })

      const designInternals = designInstance as unknown as {
        initClasses: () => Partial<MotionAxisClasses>
        initStyles: () => ConstrStyles
      }
      const designClasses = designInternals.initClasses()
      expect(designClasses.slide).toBe('d1-motionAxis__slide')
      expect(designInternals.initStyles()).toEqual({})

      const rootElement = container.querySelector('[data-testid="axis-root"]') as HTMLElement
      expect(rootElement).not.toBeNull()
      expect(rootElement.classList.contains('d1-motionAxis')).toBe(true)
      expect(rootElement.classList.contains('custom-extra-class')).toBe(true)
      expect(rootElement.style.opacity).toBe('0.9')
      expect(rootElement.style.getPropertyValue('--custom-axis-gap')).toBe('8px')
      expect(rootElement.getAttribute('aria-label')).toBe('Slide switcher')

      rootElement.click()
      expect(onRootClick).toHaveBeenCalledTimes(1)
    })

    it('should render slides according to inDom and inDomSlide props', async () => {
      const { container, props } = await mountMotionAxisDesign({
        initialProps: {
          selected: 'slide-1',
          inDomSlide: ['slide-3']
        },
        initialSlots: {
          'slide-1': () => h('span', 'Slide 1'),
          'slide-2': () => h('span', 'Slide 2'),
          'slide-3': () => h('span', 'Slide 3')
        }
      })

      const getKeys = () => Array.from(container.querySelectorAll('[data-key]'))
        .map(element => element.getAttribute('data-key'))

      expect(getKeys()).toEqual(['slide-1', 'slide-3'])

      props.inDom = true
      await nextTick()
      expect(getKeys()).toEqual(['slide-1', 'slide-2', 'slide-3'])
    })

    it('should reactively update root axis/direction classes and slide status classes via exposed navigation', async () => {
      vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation(() => 1)
      vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {})

      const { container, exposedResult } = await mountMotionAxisDesign({
        initialProps: {
          selected: 'slide-1'
        },
        initialSlots: {
          'slide-1': () => h('span', 'Slide 1'),
          'slide-2': () => h('span', 'Slide 2'),
          'slide-3': () => h('span', 'Slide 3')
        }
      })

      const rootElement = container.querySelector('.d1-motionAxis') as HTMLElement

      exposedResult.up('slide-3')
      await nextTick()

      expect(rootElement.classList.contains('d1-motionAxis--axis--z')).toBe(true)
      expect(rootElement.classList.contains('d1-motionAxis--direction--next')).toBe(true)

      const previousSlide = container.querySelector('[data-key="slide-1"]')
      const preparationSlide = container.querySelector('[data-key="slide-3"]')
      expect(previousSlide?.classList.contains('d1-motionAxis__slide--previous')).toBe(true)
      expect(preparationSlide?.classList.contains('d1-motionAxis__slide--preparation')).toBe(true)

      exposedResult.left('slide-2')
      await nextTick()
      expect(rootElement.classList.contains('d1-motionAxis--axis--x')).toBe(true)
      expect(rootElement.classList.contains('d1-motionAxis--direction--back')).toBe(true)

      exposedResult.bottom('slide-1')
      await nextTick()
      expect(rootElement.classList.contains('d1-motionAxis--axis--y')).toBe(true)
      expect(rootElement.classList.contains('d1-motionAxis--direction--next')).toBe(true)
    })

    it('should support ItemConstructor dependency injection override', async () => {
      class CustomMotionAxis extends MotionAxis {
        override get classes() {
          return {
            'custom-axis-marker': true
          }
        }

        override isInDom(key: string): boolean {
          return key === 'slide-2'
        }
      }

      const { container } = await mountMotionAxisDesign({
        initialProps: {
          selected: 'slide-1'
        },
        ItemConstructor: CustomMotionAxis
      })

      const rootElement = container.querySelector('.d1-motionAxis') as HTMLElement
      expect(rootElement.classList.contains('custom-axis-marker')).toBe(true)
      const slides = Array.from(rootElement.querySelectorAll('[data-key]'))
      expect(slides).toHaveLength(1)
      expect(slides[0]?.getAttribute('data-key')).toBe('slide-2')
    })
  })

  describe('Empty slots, non-function entries, and prototype-safe boundaries', () => {
    it('should render an empty container and return empty VNode array when no slots are provided', async () => {
      const { container, designInstance } = await mountMotionAxisDesign({
        initialProps: {
          selected: 'slide-1',
          inDom: true
        },
        initialSlots: {}
      })

      expect(designInstance.renderSlides()).toEqual([])
      expect(container.querySelectorAll('[data-key]')).toHaveLength(0)
    })

    it('should ignore undefined and non-function slot entries without crashing when inDom is true', async () => {
      const { container, designInstance } = await mountMotionAxisDesign({
        initialProps: {
          selected: 'slide-empty',
          inDom: true
        },
        initialSlots: {
          'slide-1': () => h('span', 'Valid slide'),
          'slide-empty': undefined
        }
      })

      const keys = Array.from(container.querySelectorAll('[data-key]'))
        .map(element => element.getAttribute('data-key'))

      expect(keys).toEqual(['slide-1'])

      // Verify renderSlides() safely skips non-function properties on slots object
      const internal = designInstance as unknown as { slots: Record<string, unknown> }
      internal.slots['slide-non-fn'] = 'not-a-function'

      const renderedNodes = designInstance.renderSlides()
      expect(renderedNodes).toHaveLength(1)
      expect(renderedNodes[0]?.key).toBe('slide-1')
    })

    it('should ignore prototype pollution keys in slots object', async () => {
      const slotsWithProtoKeys = Object.create(null) as Record<string, unknown>
      slotsWithProtoKeys['slide-1'] = () => h('span', 'Safe slide')
      slotsWithProtoKeys['__proto__'] = () => h('span', 'Polluted proto')
      slotsWithProtoKeys['constructor'] = () => h('span', 'Polluted constructor')
      slotsWithProtoKeys['prototype'] = () => h('span', 'Polluted prototype')

      const { container } = await mountMotionAxisDesign({
        initialProps: {
          inDom: true
        },
        initialSlots: slotsWithProtoKeys
      })

      const keys = Array.from(container.querySelectorAll('[data-key]'))
        .map(element => element.getAttribute('data-key'))

      expect(keys).toEqual(['slide-1'])
    })
  })

  describe('Dynamic slot updates and Multilingual / Unicode slide keys', () => {
    it('should update rendered slides when slots are dynamically added or removed', async () => {
      const { container, slotsRef } = await mountMotionAxisDesign({
        initialProps: {
          inDom: true
        },
        initialSlots: {
          'slide-1': () => h('span', 'One')
        }
      })

      const getKeys = () => Array.from(container.querySelectorAll('[data-key]'))
        .map(element => element.getAttribute('data-key'))

      expect(getKeys()).toEqual(['slide-1'])

      slotsRef['slide-2'] = () => h('span', 'Two')
      await nextTick()
      expect(getKeys()).toEqual(['slide-1', 'slide-2'])

      delete slotsRef['slide-1']
      await nextTick()
      expect(getKeys()).toEqual(['slide-2'])
    })

    it('should handle Cyrillic, Vietnamese, and Emoji slide keys accurately', async () => {
      const { container, props } = await mountMotionAxisDesign({
        initialProps: {
          selected: 'tiếng-Việt'
        },
        initialSlots: {
          'слайд-1': () => h('span', 'Привет'),
          'tiếng-Việt': () => h('span', 'Xin chào'),
          'slide-🚀': () => h('span', 'Launch')
        }
      })

      const activeSlide = container.querySelector('[data-key="tiếng-Việt"]')
      expect(activeSlide).not.toBeNull()
      expect(activeSlide?.classList.contains('d1-motionAxis__slide--active')).toBe(true)
      expect(activeSlide?.textContent).toBe('Xin chào')

      props.inDom = true
      await nextTick()
      const keys = Array.from(container.querySelectorAll('[data-key]'))
        .map(element => element.getAttribute('data-key'))
      expect(keys).toEqual(['слайд-1', 'tiếng-Việt', 'slide-🚀'])
    })
  })
})

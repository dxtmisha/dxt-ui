// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, createApp, createSSRApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { ConstrClasses, ConstrExpose, ConstrStyles } from '@dxtmisha/functional'

import { Scrollbar } from '../Scrollbar'
import { ScrollbarDesign } from '../ScrollbarDesign'
import type { ScrollbarProps } from '../props'
import type { ScrollbarClasses, ScrollbarComponents, ScrollbarExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

describe('ScrollbarDesign', () => {
  describe('Standard functional requirements (Happy path)', () => {
    it('should render root element with default div tag, classes, styles, attrs, and default slot', () => {
      const props = reactive<ScrollbarProps>({})
      const styles = computed<ConstrStyles>(() => ({ '--d1-scrollbar-size': '6px' }))
      const classes = computed<ConstrClasses>(() => ({
        main: { 'd1-scrollbar': true }
      }))

      let exposedValue!: ConstrExpose<HTMLDivElement, ScrollbarExpose>

      const InnerComponent = defineComponent({
        inheritAttrs: false,
        setup(_componentProps, { expose }) {
          const design = new ScrollbarDesign<
            ScrollbarComponents,
            ScrollbarExpose,
            ScrollbarClasses,
            ScrollbarProps
          >(
            'd1.scrollbar',
            props,
            {
              classes,
              styles
            }
          )

          exposedValue = design.expose()
          expectTypeOf(exposedValue).toEqualTypeOf<ConstrExpose<HTMLDivElement, ScrollbarExpose>>()
          expose(exposedValue)
          return design.render()
        }
      })

      const RootComponent = defineComponent({
        setup() {
          return () => h(
            InnerComponent,
            {
              'data-testid': 'scrollbar-root',
              'class': 'external-scrollbar',
              'style': { maxHeight: '300px' }
            },
            {
              default: () => h('p', { class: 'inner-paragraph' }, 'Scrollable text')
            }
          )
        }
      })

      const container = document.createElement('div')
      document.body.appendChild(container)
      const app = createApp(RootComponent)
      app.mount(container)
      cleanups.push(() => container.remove())

      const rootElement = container.firstElementChild as HTMLElement
      expect(rootElement).not.toBeNull()
      expect(rootElement.tagName.toLowerCase()).toBe('div')
      expect(rootElement.getAttribute('data-testid')).toBe('scrollbar-root')
      expect(rootElement.classList.contains('d1-scrollbar')).toBe(true)
      expect(rootElement.classList.contains('external-scrollbar')).toBe(true)
      expect(rootElement.style.getPropertyValue('--d1-scrollbar-size')).toBe('6px')
      expect(rootElement.style.maxHeight).toBe('300px')
      expect(rootElement.querySelector('.inner-paragraph')?.textContent).toBe('Scrollable text')
      expect(exposedValue.elementHtml?.value).toBe(rootElement)

      app.unmount()
      expect(exposedValue.elementHtml?.value).toBeNull()
    })

    it('should reactively update root HTML tag and fall back to div on whitespace-only tags', async () => {
      const props = reactive<ScrollbarProps>({ tag: 'article' })
      const size = ref('8px')
      const isActive = ref(false)

      const HostComponent = defineComponent({
        inheritAttrs: false,
        setup() {
          const design = new ScrollbarDesign<
            ScrollbarComponents,
            ScrollbarExpose,
            ScrollbarClasses,
            ScrollbarProps
          >(
            'd1.scrollbar',
            props,
            {
              classes: computed<ConstrClasses>(() => ({
                main: {
                  'd1-scrollbar': true,
                  'd1-scrollbar--active': isActive.value
                }
              })),
              styles: computed<ConstrStyles>(() => ({
                '--d1-scrollbar-size': size.value
              }))
            }
          )

          return design.render()
        }
      })

      const container = document.createElement('div')
      document.body.appendChild(container)
      const app = createApp(HostComponent)
      app.mount(container)
      cleanups.push(() => {
        app.unmount()
        container.remove()
      })

      expect(container.firstElementChild?.tagName.toLowerCase()).toBe('article')
      expect((container.firstElementChild as HTMLElement).style.getPropertyValue('--d1-scrollbar-size')).toBe('8px')

      props.tag = '   '
      isActive.value = true
      size.value = '12px'
      await nextTick()

      const updatedRoot = container.firstElementChild as HTMLElement
      expect(updatedRoot.tagName.toLowerCase()).toBe('div')
      expect(updatedRoot.classList.contains('d1-scrollbar--active')).toBe(true)
      expect(updatedRoot.style.getPropertyValue('--d1-scrollbar-size')).toBe('12px')
    })

    it('should render custom HTML tag and support custom ItemConstructor override', () => {
      const props = reactive<ScrollbarProps>({ tag: 'article' })

      /**
       * Custom Scrollbar logic class for testing ItemConstructor injection.
       *
       * Пользовательский класс логики Scrollbar для тестирования внедрения ItemConstructor.
       */
      class CustomScrollbar extends Scrollbar {
        override get tag(): string {
          return 'section'
        }
      }

      const HostComponent = defineComponent({
        setup() {
          const design = new ScrollbarDesign<
            ScrollbarComponents,
            ScrollbarExpose,
            ScrollbarClasses,
            ScrollbarProps
          >(
            'd1.scrollbar',
            props,
            undefined,
            CustomScrollbar
          )

          return design.render()
        }
      })

      const container = document.createElement('div')
      document.body.appendChild(container)
      const app = createApp(HostComponent)
      app.mount(container)
      cleanups.push(() => {
        app.unmount()
        container.remove()
      })

      const rootElement = container.firstElementChild as HTMLElement
      expect(rootElement.tagName.toLowerCase()).toBe('section')
    })
  })

  describe('SSR hydration and instance isolation', () => {
    it('should hydrate server-rendered markup cleanly without DOM mismatch', async () => {
      const createScrollbarComponent = () => defineComponent({
        inheritAttrs: false,
        setup() {
          const design = new ScrollbarDesign<
            ScrollbarComponents,
            ScrollbarExpose,
            ScrollbarClasses,
            ScrollbarProps
          >(
            'd1.scrollbar',
            { tag: 'section', divider: true },
            {
              classes: computed<ConstrClasses>(() => ({
                main: {
                  'd1-scrollbar': true,
                  'd1-scrollbar--divider': true
                }
              }))
            }
          )

          return design.render()
        }
      })

      const Root = defineComponent({
        setup: () => () => h(
          createScrollbarComponent(),
          { 'data-testid': 'hydrate-scrollbar' },
          { default: () => h('span', { class: 'content' }, 'Hydrated Content') }
        )
      })

      const html = await renderToString(createSSRApp(Root))
      const host = document.createElement('div')
      host.innerHTML = html
      document.body.appendChild(host)
      const existingRoot = host.firstElementChild
      const app = createSSRApp(Root)

      try {
        app.mount(host)
        await nextTick()

        expect(host.firstElementChild).toBe(existingRoot)
        expect(host.firstElementChild?.tagName.toLowerCase()).toBe('section')
        expect(host.firstElementChild?.classList.contains('d1-scrollbar--divider')).toBe(true)
        expect(host.querySelector('.content')?.textContent).toBe('Hydrated Content')
      } finally {
        app.unmount()
        host.remove()
      }
    })

    it('should isolate rendered elements, tags, and exposed refs across multiple instances', () => {
      let firstExposed!: ConstrExpose<HTMLDivElement, ScrollbarExpose>
      let secondExposed!: ConstrExpose<HTMLDivElement, ScrollbarExpose>

      const FirstComponent = defineComponent({
        setup() {
          const design = new ScrollbarDesign<
            ScrollbarComponents,
            ScrollbarExpose,
            ScrollbarClasses,
            ScrollbarProps
          >(
            'd1.scrollbar',
            { tag: 'section' },
            { classes: computed<ConstrClasses>(() => ({ main: { 'd1-scrollbar': true } })) }
          )
          firstExposed = design.expose()
          return design.render()
        }
      })

      const SecondComponent = defineComponent({
        setup() {
          const design = new ScrollbarDesign<
            ScrollbarComponents,
            ScrollbarExpose,
            ScrollbarClasses,
            ScrollbarProps
          >(
            'd2.scrollbar',
            { tag: 'nav' },
            { classes: computed<ConstrClasses>(() => ({ main: { 'd2-scrollbar': true } })) }
          )
          secondExposed = design.expose()
          return design.render()
        }
      })

      const container = document.createElement('div')
      document.body.appendChild(container)
      const app = createApp(defineComponent({
        setup: () => () => h('div', [h(FirstComponent), h(SecondComponent)])
      }))
      app.mount(container)
      cleanups.push(() => {
        app.unmount()
        container.remove()
      })

      expect(firstExposed.elementHtml?.value?.tagName.toLowerCase()).toBe('section')
      expect(secondExposed.elementHtml?.value?.tagName.toLowerCase()).toBe('nav')
      expect(firstExposed.elementHtml?.value?.classList.contains('d1-scrollbar')).toBe(true)
      expect(secondExposed.elementHtml?.value?.classList.contains('d2-scrollbar')).toBe(true)
      expect(firstExposed.elementHtml?.value).not.toBe(secondExposed.elementHtml?.value)
    })
  })
})

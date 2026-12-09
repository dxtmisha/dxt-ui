// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { computed, createSSRApp, defineComponent, h, reactive, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { ScrollbarDesign } from '../ScrollbarDesign'
import type { ScrollbarProps } from '../props'
import type { ScrollbarClasses } from '../types'

describe('Scrollbar SSR', () => {
  it('should render default ScrollbarDesign to string in Node SSR without browser globals or warnings', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    try {
      const props = reactive<ScrollbarProps>({})
      const styles = ref({ '--d1-scrollbar-size': '6px' })
      const classes = computed<ScrollbarClasses>(() => ({
        main: { 'd1-scrollbar': true }
      }))

      const InnerComponent = defineComponent({
        inheritAttrs: false,
        setup() {
          const design = new ScrollbarDesign(
            'd1.scrollbar',
            props,
            {
              classes,
              styles
            }
          )

          return design.render()
        }
      })

      const RootComponent = defineComponent({
        setup() {
          return () => h(
            InnerComponent,
            { 'data-testid': 'scrollbar-ssr', 'class': 'ssr-extra' },
            {
              default: () => h('p', { class: 'ssr-paragraph' }, 'SSR Scrollable content')
            }
          )
        }
      })

      const app = createSSRApp(RootComponent)
      const html = await renderToString(app)

      expect(html).toContain('<div')
      expect(html).toContain('data-testid="scrollbar-ssr"')
      expect(html).toContain('d1-scrollbar')
      expect(html).toContain('ssr-extra')
      expect(html).not.toContain('d1-scrollbar--disabled')
      expect(html).toContain('--d1-scrollbar-size:6px')
      expect(html).toContain('SSR Scrollable content')
      expect(warnSpy).not.toHaveBeenCalled()
    } finally {
      warnSpy.mockRestore()
    }
  })

  it('should render custom tag, divider, visible, and whitespace tag fallback in SSR', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const props = reactive<ScrollbarProps>({
      tag: 'section',
      divider: true,
      visible: true
    })
    const classes = computed<ScrollbarClasses>(() => ({
      main: {
        'd1-scrollbar': true,
        'd1-scrollbar--divider': true,
        'd1-scrollbar--visible': true
      }
    }))

    const InnerComponent = defineComponent({
      inheritAttrs: false,
      setup() {
        const design = new ScrollbarDesign(
          'd1.scrollbar',
          props,
          {
            classes
          }
        )

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup: () => () => h(InnerComponent, {}, {
        default: () => h('span', 'Content')
      })
    })))

    expect(html).toContain('<section')
    expect(html).toContain('</section>')
    expect(html).toContain('d1-scrollbar--divider')
    expect(html).toContain('d1-scrollbar--visible')
    expect(html).toContain('<span>Content</span>')

    props.tag = '   '
    const fallbackHtml = await renderToString(createSSRApp(defineComponent({
      setup: () => () => h(InnerComponent, {}, {
        default: () => h('span', 'Fallback Tag')
      })
    })))

    expect(fallbackHtml).toContain('<div')
    expect(fallbackHtml).toContain('<span>Fallback Tag</span>')
  })

  it('should isolate concurrent SSR renders cleanly', async () => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)

    const createAppFor = (name: string, tag: string, text: string) => {
      const InnerComponent = defineComponent({
        inheritAttrs: false,
        setup() {
          const design = new ScrollbarDesign(
            name,
            { tag },
            {
              classes: computed<ScrollbarClasses>(() => ({
                main: { [name.replace('.', '-')]: true }
              }))
            }
          )
          return design.render()
        }
      })

      return createSSRApp(defineComponent({
        setup: () => () => h(InnerComponent, {}, { default: () => h('span', text) })
      }))
    }

    const [firstHtml, secondHtml] = await Promise.all([
      renderToString(createAppFor('d1.scrollbar', 'article', 'First')),
      renderToString(createAppFor('d2.scrollbar', 'aside', 'Second'))
    ])

    expect(firstHtml).toContain('<article')
    expect(firstHtml).toContain('d1-scrollbar')
    expect(secondHtml).toContain('<aside')
    expect(secondHtml).toContain('d2-scrollbar')
  })
})

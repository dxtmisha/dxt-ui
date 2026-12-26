// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import type { ConstrClasses, ConstrStyles } from '@dxtmisha/functional'

import { ScrollStickyDesign } from '../ScrollStickyDesign'
import type { ScrollStickyBindItem } from '../basicTypes'
import { defaultsScrollSticky, type ScrollStickyProps, type ScrollStickyPropsBasic } from '../props'
import type { ScrollStickyClasses, ScrollStickyComponents, ScrollStickyExpose, ScrollStickySlots } from '../types'

/**
 * Creates a server-side Vue app wrapping ScrollStickyDesign for Node SSR verification.
 *
 * Создаёт серверное приложение Vue с ScrollStickyDesign для проверки рендеринга в Node SSR.
 * @param props component properties / свойства компонента
 * @param slots component slots / слоты компонента
 * @param extraAttrs fallthrough HTML attributes / пробрасываемые HTML-атрибуты
 * @param name design component namespace / пространство имён компонента дизайна
 * @returns SSR Vue application instance / экземпляр SSR-приложения Vue
 */
function createSsrScrollStickyApp(
  props: ScrollStickyProps,
  slots?: ScrollStickySlots,
  extraAttrs: Record<string, unknown> = {},
  name: string = 'd1.scrollSticky'
) {
  const SsrScrollSticky = defineComponent({
    inheritAttrs: false,
    setup() {
      const classes = computed<ConstrClasses>(() => ({ main: { [name.replace('.', '-')]: true } }))
      const styles = computed<ConstrStyles>(() => ({ '--ss-ssr': '1' }))
      const design = new ScrollStickyDesign<
        ScrollStickyComponents,
        ScrollStickyExpose,
        ScrollStickyClasses,
        ScrollStickyPropsBasic
      >(name, { ...defaultsScrollSticky, ...props }, { classes, styles })
      return design.render()
    }
  })

  return createSSRApp({
    render: () => h(SsrScrollSticky, extraAttrs, slots as Record<string, () => unknown>)
  })
}

describe('ScrollSticky (SSR)', () => {
  it('renders context and scroll containers cleanly in Node SSR without browser APIs or warnings', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      const html = await renderToString(createSsrScrollStickyApp(
        { visible: true },
        {
          default: () => [h('div', { style: 'width: 1200px;' }, 'Wide SSR Content')]
        },
        {
          'class': 'ssr-extra-class',
          'data-testid': 'ssr-scroll-sticky'
        }
      ))

      expect(html).toContain('class="d1-scrollSticky ssr-extra-class"')
      expect(html).toContain('data-testid="ssr-scroll-sticky"')
      expect(html).toContain('--ss-ssr:1;')
      expect(html).toContain('class="d1-scrollSticky__context"')
      expect(html).toContain('tabindex="0"')
      expect(html).toContain('class="d1-scrollSticky__scroll"')
      expect(html).toContain('Wide SSR Content')
      expect(warnSpy).not.toHaveBeenCalled()
    } finally {
      warnSpy.mockRestore()
    }
  })

  it('omits scroll element when visible=false in Node SSR', async () => {
    const html = await renderToString(createSsrScrollStickyApp(
      { visible: false },
      {
        default: () => [h('div', 'Hidden Scrollbar Content')]
      }
    ))

    expect(html).toContain('class="d1-scrollSticky__context"')
    expect(html).toContain('Hidden Scrollbar Content')
    expect(html).not.toContain('d1-scrollSticky__scroll')
  })

  it('renders custom #context and #scroll replacement slots in Node SSR and skips #scroll when visible=false', async () => {
    const visibleHtml = await renderToString(createSsrScrollStickyApp(
      { visible: true },
      {
        context: (slotProps: ScrollStickyBindItem) => [
          h('section', { 'class': slotProps.bindsContext.class, 'data-slot': 'context' }, 'SSR Custom Context')
        ],
        scroll: (slotProps: ScrollStickyBindItem) => [
          h('aside', { 'class': slotProps.bindsScroll.class, 'data-slot': 'scroll' }, 'SSR Custom Scroll')
        ]
      }
    ))

    expect(visibleHtml).toContain('data-slot="context"')
    expect(visibleHtml).toContain('SSR Custom Context')
    expect(visibleHtml).toContain('data-slot="scroll"')
    expect(visibleHtml).toContain('SSR Custom Scroll')

    const hiddenHtml = await renderToString(createSsrScrollStickyApp(
      { visible: false },
      {
        context: (slotProps: ScrollStickyBindItem) => [
          h('section', { 'class': slotProps.bindsContext.class, 'data-slot': 'context' }, 'SSR Custom Context')
        ],
        scroll: (slotProps: ScrollStickyBindItem) => [
          h('aside', { 'class': slotProps.bindsScroll.class, 'data-slot': 'scroll' }, 'SSR Custom Scroll')
        ]
      }
    ))

    expect(hiddenHtml).toContain('data-slot="context"')
    expect(hiddenHtml).not.toContain('data-slot="scroll"')
  })

  it('produces deterministic, isolated HTML across concurrent SSR renders', async () => {
    const [firstHtml, secondHtml] = await Promise.all([
      renderToString(createSsrScrollStickyApp({ visible: true }, { default: () => [h('span', 'First')] }, {}, 'd1.scrollSticky')),
      renderToString(createSsrScrollStickyApp({ visible: false }, { default: () => [h('span', 'Second')] }, {}, 'd2.scrollSticky'))
    ])

    expect(firstHtml).toContain('d1-scrollSticky__scroll')
    expect(firstHtml).toContain('First')
    expect(firstHtml).not.toContain('Second')

    expect(secondHtml).toContain('d2-scrollSticky__context')
    expect(secondHtml).not.toContain('d2-scrollSticky__scroll')
    expect(secondHtml).toContain('Second')
    expect(secondHtml).not.toContain('First')
  })
})

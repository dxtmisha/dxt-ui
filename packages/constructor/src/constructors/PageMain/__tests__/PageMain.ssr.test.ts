// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, type ConstrStyles, ServerStorage } from '@dxtmisha/functional'

import { getAreaValue } from '../../../functions/getAreaValue'
import { PageMainDesign } from '../PageMainDesign'
import { defaultsPageMain, type PageMainProps } from '../props'
import type { PageMainClasses, PageMainComponents, PageMainExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

const TestPageMainSsr = defineComponent({
  name: 'TestPageMainSsr',
  props: {
    area: {
      type: String,
      default: defaultsPageMain.area
    },
    tag: {
      type: String,
      default: defaultsPageMain.tag
    }
  },
  setup(props) {
    const classesToken = computed<ConstrClasses>(() => ({
      main: {
        'd1-pageMain': true
      }
    }))
    const stylesToken = computed<ConstrStyles>(() => ({
      '--d1-pageMain-paddingX': '24px'
    }))

    const design = new PageMainDesign<
      PageMainComponents,
      PageMainExpose,
      PageMainClasses,
      PageMainProps
    >(
      'd1.pageMain',
      props,
      {
        classes: classesToken,
        styles: stylesToken
      }
    )

    return design.render()
  }
})

describe('PageMain (SSR)', () => {
  it('should render valid main HTML with classes, styles, attrs, slot content, and provided area in Node SSR', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const AreaReader = defineComponent({
      setup() {
        return () => h('span', { class: 'ssr-area' }, getAreaValue() ?? 'none')
      }
    })

    const app = createSSRApp(defineComponent({
      setup() {
        return () => h(
          TestPageMainSsr,
          {
            id: 'ssr-main',
            class: 'extra-ssr'
          },
          {
            default: () => [
              h('p', 'SSR Body'),
              h(AreaReader)
            ]
          }
        )
      }
    }))

    const html = await renderToString(app)

    expect(html).toContain('<main')
    expect(html).toContain('id="ssr-main"')
    expect(html).toContain('d1-pageMain')
    expect(html).toContain('extra-ssr')
    expect(html).toContain('--d1-pageMain-paddingX:24px')
    expect(html).toContain('<p>SSR Body</p>')
    expect(html).toContain('<span class="ssr-area">page</span>')
    expect(html).toContain('</main>')
  })

  it('should isolate provided area state across concurrent SSR requests', async () => {
    const AreaReader = defineComponent({
      setup() {
        return () => h('span', getAreaValue() ?? 'none')
      }
    })

    const createAppForArea = (areaName: string) => createSSRApp(defineComponent({
      setup() {
        return () => h(
          TestPageMainSsr,
          { area: areaName },
          {
            default: () => h(AreaReader)
          }
        )
      }
    }))

    const [htmlAlpha, htmlBeta] = await Promise.all([
      renderToString(createAppForArea('alpha')),
      renderToString(createAppForArea('beta'))
    ])

    expect(htmlAlpha).toContain('<span>alpha</span>')
    expect(htmlAlpha).not.toContain('beta')
    expect(htmlBeta).toContain('<span>beta</span>')
    expect(htmlBeta).not.toContain('alpha')
  })
})

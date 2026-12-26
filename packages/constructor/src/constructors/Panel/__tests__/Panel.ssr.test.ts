// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import './testWarnings'
import { PanelDesign } from '../PanelDesign'
import type { PanelPropsBasic } from '../props'
import type { PanelClasses, PanelComponents, PanelExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

const TestPanelSsr = defineComponent({
  name: 'TestPanelSsr',
  props: {
    tag: {
      type: String,
      default: undefined
    }
  },
  setup(props) {
    const design = new PanelDesign<PanelComponents, PanelExpose, PanelClasses, PanelPropsBasic>(
      'd1.panel',
      props
    )

    return design.render()
  }
})

describe('Panel (SSR)', () => {
  it.each([
    ['omitted', undefined, 'div'],
    ['blank', '   ', 'div'],
    ['custom', 'header', 'header']
  ])('should render slot content without browser globals when tag is %s', async (_name, tag, expected) => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSSRApp(defineComponent({
      setup: () => () => h(TestPanelSsr, { tag, class: 'ssr-panel' }, {
        default: () => h('span', 'content')
      })
    })))

    expect(html).toContain(`<${expected} class="ssr-panel"`)
    expect(html).toContain('<span>content</span>')
  })
})

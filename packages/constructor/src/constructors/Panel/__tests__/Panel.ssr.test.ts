// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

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
  setup() {
    const design = new PanelDesign<PanelComponents, PanelExpose, PanelClasses, PanelPropsBasic>(
      'd1.panel',
      {}
    )

    return design.render()
  }
})

describe('Panel (SSR)', () => {
  it('should render slot content without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderToString(createSSRApp(defineComponent({
      setup: () => () => h(TestPanelSsr, { class: 'ssr-panel' }, {
        default: () => h('span', 'content')
      })
    })))

    expect(html).toContain('<div class="ssr-panel"')
    expect(html).toContain('<span>content</span>')
  })
})

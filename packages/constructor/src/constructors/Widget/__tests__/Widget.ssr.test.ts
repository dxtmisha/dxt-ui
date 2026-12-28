// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { WidgetDesign } from '../WidgetDesign'
import { defaultsWidget, type WidgetProps } from '../props'

describe('Widget (SSR)', () => {
  const render = async (props: WidgetProps) => {
    const storage: Record<string, unknown> = {}

    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const App = defineComponent({
      setup() {
        const design = new WidgetDesign('test.widget', { ...defaultsWidget, ...props })
        return design.render()
      }
    })

    try {
      return await renderToString(createSSRApp(App))
    } finally {
      ServerStorage.reset()
    }
  }

  it('renders the place and size on the server without DOM globals', async () => {
    expect(typeof window).toBe('undefined')

    const html = await render({ value: 'sales', width: 2, adaptive: { md: { width: 4 } } })

    expect(html).toContain('data-value="sales"')
    expect(html).toContain('--test-widget-sys-width:2')
    expect(html).toContain('--test-widget-sys-width-md:4')
    expect(html).not.toContain('<button')
    expect(await render({ value: 'sales', width: 2, adaptive: { md: { width: 4 } } })).toBe(html)
  })
})

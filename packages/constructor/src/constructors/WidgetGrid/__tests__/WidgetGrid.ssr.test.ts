// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { WidgetGridDesign } from '../WidgetGridDesign'
import { defaultsWidgetGrid, type WidgetGridProps } from '../props'
import { TestWidget } from './mount'

describe('WidgetGrid (SSR)', () => {
  const render = async (props: WidgetGridProps) => {
    const storage: Record<string, unknown> = {}

    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const App = defineComponent({
      setup() {
        const design = new WidgetGridDesign('test.widgetGrid', { ...defaultsWidgetGrid, ...props }, {
          components: { widget: TestWidget }
        })

        return design.render()
      }
    })

    try {
      return await renderToString(createSSRApp(App))
    } finally {
      ServerStorage.reset()
    }
  }

  const props: WidgetGridProps = {
    editable: true,
    mode: 'free',
    columns: 4,
    list: [{ value: 'a', width: 2 }, { value: 'b', width: 2 }],
    adaptive: { md: { columns: 2 } }
  }

  it('renders the arranged layout of every breakpoint without DOM globals', async () => {
    expect(typeof window).toBe('undefined')

    const html = await render(props)

    expect(html).toContain('--test-widgetGrid-sys-columns:4')
    expect(html).toContain('--test-widgetGrid-sys-columns-md:2')
    expect(html).toContain('--test-widget-sys-x:2')
    expect(html).toContain('--test-widget-sys-y-md:1')
    expect(html).toContain('role="status"')
    expect((await render(props)).replace(/id="[^"]*"|aria-describedby="[^"]*"/g, ''))
      .toBe(html.replace(/id="[^"]*"|aria-describedby="[^"]*"/g, ''))
  })

  it('renders automatic columns before they can be measured', async () => {
    const html = await render({ columns: 'auto', list: [{ value: 'a' }] })

    expect(html).toContain('--test-widgetGrid-sys-repeat:auto-fill')
    expect(html).toContain('data-value="a"')
  })
})

// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { SidebarDesign } from '../SidebarDesign'
import { defaultsSidebar, type SidebarProps } from '../props'

const render = async (values: SidebarProps) => {
  const storage: Record<string, unknown> = {}
  ServerStorage.reset()
  ServerStorage.init(() => storage)

  const Panel = defineComponent({
    setup() {
      const design = new SidebarDesign(
        'd1.sidebar',
        { ...defaultsSidebar, ...values } as SidebarProps,
        { classes: computed<ConstrClasses>(() => ({ main: { 'd1-sidebar': true } })) }
      )

      return design.render()
    }
  })

  return renderToString(createSSRApp({
    render: () => h(Panel, null, { default: () => h('p', 'Menu') })
  }))
}

describe('Sidebar (SSR)', () => {
  it('renders the slot without DOM globals', async () => {
    expect(typeof window).toBe('undefined')

    const closed = await render({})
    const open = await render({ open: true, adaptive: 'staticAlways' })

    expect(closed).toContain('<aside')
    expect(closed).toContain('<p>Menu</p>')
    expect(closed).not.toContain('d1-sidebar--open')
    expect(open).toContain('d1-sidebar--open')
    // Whether the panel covers the page is known only in the browser
    expect(open).not.toContain('aria-modal')
  })
})

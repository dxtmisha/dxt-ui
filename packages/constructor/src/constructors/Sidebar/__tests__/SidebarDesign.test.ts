// @vitest-environment jsdom
import './testWarnings'
import { computed, createApp, defineComponent } from 'vue'
import { describe, expect, it } from 'vitest'
import type { ConstrClasses } from '@dxtmisha/functional'

import { SidebarDesign } from '../SidebarDesign'
import { defaultsSidebar, type SidebarProps } from '../props'

describe('SidebarDesign', () => {
  it('renders the decorative backdrop before the panel and keeps the attributes on the root', () => {
    const host = document.body.appendChild(document.createElement('div'))
    const app = createApp(defineComponent({
      inheritAttrs: false,
      setup() {
        return new SidebarDesign(
          'd1.sidebar',
          { ...defaultsSidebar } as SidebarProps,
          { classes: computed<ConstrClasses>(() => ({ main: { 'd1-sidebar': true } })) }
        ).render()
      }
    }), { 'data-testid': 'menu' })

    app.mount(host)

    const root = host.firstElementChild as HTMLElement

    expect(root.getAttribute('data-testid')).toBe('menu')
    expect(Array.from(root.children, child => [child.tagName, child.className])).toEqual([
      ['DIV', 'd1-sidebar__backdrop'],
      ['ASIDE', 'd1-sidebar__panel']
    ])
    expect(root.firstElementChild?.getAttribute('aria-hidden')).toBe('true')
    app.unmount()
    host.remove()
  })
})

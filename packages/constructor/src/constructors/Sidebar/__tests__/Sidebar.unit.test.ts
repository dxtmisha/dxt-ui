// @vitest-environment jsdom
import './testWarnings'
import { effectScope, ref } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import type { DesignName } from '@dxtmisha/functional'

import { Sidebar } from '../Sidebar'
import type { SidebarProps } from '../props'

const create = (props: SidebarProps) => {
  const scope = effectScope()
  const emits = vi.fn()
  const naming = { getStatusClass: (name: string) => `d1-sidebar--${name}` } as unknown as DesignName
  const item = scope.run(() => new Sidebar(props, ref(), naming, undefined, undefined, emits))!

  return { item, emits, scope }
}

describe('Sidebar (class)', () => {
  it('describes the closed panel', () => {
    const view = create({})

    expect(view.item.tag).toBe('aside')
    expect(view.item.classes).toEqual({ 'd1-sidebar--open': false, 'd1-sidebar--animated': false })
    expect(view.item.aria).toEqual({ 'role': undefined, 'aria-modal': undefined, 'aria-label': undefined })
    expect(view.item.binds.tabindex).toBeUndefined()
    view.scope.stop()
  })

  it('takes the tag and the label and exposes the state', () => {
    const view = create({ tag: 'nav', ariaLabel: 'Menu', open: true })

    expect(view.item.tag).toBe('nav')
    expect(view.item.ariaPanel['aria-label']).toBe('Menu')
    expect(view.item.expose.getOpen()).toBe(true)
    view.item.expose.toClose()
    expect(view.emits).toHaveBeenCalledWith('update:open', false)
    view.scope.stop()
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'

import { SidebarInert } from '../SidebarInert'

const create = () => {
  document.body.innerHTML = `
    <header></header>
    <div data-window-teleport="menu"></div>
    <div id="app"><main></main><aside></aside><nav inert></nav><section></section></div>
  `

  const get = (selector: string) => document.querySelector<HTMLElement>(selector)!
  const inert = () => ['header', '[data-window-teleport]', '#app', 'main', 'aside', 'nav', 'section']
    .filter(selector => get(selector).hasAttribute('inert'))

  return { get, inert }
}

describe('SidebarInert', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('blocks the siblings of the panel and of its ancestors and returns them', () => {
    const view = create()

    SidebarInert.add(view.get('aside'))
    expect(view.inert()).toEqual(['header', 'main', 'nav', 'section'])

    SidebarInert.remove(view.get('aside'))
    // The element which was inert before stays inert
    expect(view.inert()).toEqual(['nav'])
  })

  it('leaves only the upper panel available', () => {
    const view = create()

    SidebarInert.add(view.get('aside'))
    SidebarInert.add(view.get('section'))
    expect(view.inert()).toEqual(['header', 'main', 'aside', 'nav'])

    SidebarInert.remove(view.get('section'))
    expect(view.inert()).toEqual(['header', 'main', 'nav', 'section'])
    SidebarInert.remove(view.get('aside'))
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { NavigationPanelFocus } from '../NavigationPanelFocus'
import type { NavigationPanelState } from '../NavigationPanelState'

const list = (position: string, items: string) => `
  <div class="d1-navigationPanel__${position}" tabindex="0">${items}</div>
`

const item = (value: string, selected = false) => `
  <a data-value="${value}" aria-selected="${selected}" tabindex="-1">${value}</a>
`

const LISTS = list('top', item('users') + item('roles', true)) + list('bottom', item('help'))

let focus: NavigationPanelFocus | undefined

const make = (compact = false) => {
  const root = document.body.appendChild(document.createElement('div'))
  const outside = document.body.appendChild(document.createElement('button'))
  const values = reactive<{ menu?: string }>({})

  root.innerHTML = `
    <div class="d1-navigationPanel__view">
      ${LISTS}
      <div class="d1-navigationPanel__menuBody" tabindex="-1"><button class="back">Back</button></div>
      <footer><button class="settings">Settings</button></footer>
    </div>
  `
  focus = new NavigationPanelFocus(
    ref(root),
    new DesignName('d1.navigationPanel'),
    () => ({ getMenu: () => values.menu, isCompact: () => compact }) as unknown as NavigationPanelState
  )
  focus.onMounted()

  const find = (selector: string) => root.querySelector<HTMLElement>(selector)!
  const open = async (menu = 'settings') => {
    values.menu = menu
    await nextTick()
    await nextTick()
  }
  // The focus is returned in the next animation frame
  const close = async () => {
    values.menu = undefined
    await nextTick()
    await nextTick()
    await new Promise(resolve => requestAnimationFrame(resolve))
  }

  return { root, outside, values, find, open, close }
}

describe('NavigationPanelFocus', () => {
  afterEach(() => {
    focus?.onUnmounted()
    focus = undefined
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('returns the focus from the closing menu to the last focused element', async () => {
    const { find, open, close } = make()

    find('[data-value="users"]').focus()
    await open()
    find('.back').focus()
    await close()

    expect(document.activeElement).toBe(find('[data-value="users"]'))
  })

  it('returns the focus to the list of the same position which was rendered again', async () => {
    const { root, find, open, close } = make()

    find('.d1-navigationPanel__bottom').focus()
    await open()
    root.innerHTML = LISTS
    await close()

    expect(document.activeElement).toBe(find('.d1-navigationPanel__bottom'))
  })

  it('returns the focus to the item with the same value which was rendered again', async () => {
    const { root, find, open, close } = make()

    find('[data-value="help"]').focus()
    await open()
    root.innerHTML = LISTS
    await close()

    expect(document.activeElement).toBe(find('[data-value="help"]'))
  })

  it('takes the selected item when nothing was focused', async () => {
    const { find, open, close } = make()

    await open()
    await close()

    expect(document.activeElement).toBe(find('[data-value="roles"]'))
  })

  it('takes the first item when the saved element is gone and nothing is selected', async () => {
    const { root, outside, find, open, close } = make()

    outside.focus()
    await open()
    outside.remove()
    root.innerHTML = list('top', item('users') + item('roles'))
    await close()

    expect(document.activeElement).toBe(find('[data-value="users"]'))
  })

  it('returns the focus to the element which opened the menu from outside of the panel', async () => {
    const { outside, find, open, close } = make()

    outside.focus()
    await open()
    find('.back').focus()
    await close()

    expect(document.activeElement).toBe(outside)
  })

  it('does not take away the focus moved by the user', async () => {
    const { outside, find, open, close } = make()

    find('[data-value="users"]').focus()
    await open()
    outside.focus()
    await close()

    expect(document.activeElement).toBe(outside)
  })

  it('keeps the first saved element while the menus are switched', async () => {
    const { find, open, close } = make()

    find('[data-value="users"]').focus()
    await open('settings')
    find('.back').focus()
    await open('help')
    await close()

    expect(document.activeElement).toBe(find('[data-value="users"]'))
  })

  it('does not move the focus when the menu is opened again at once', async () => {
    const { values, find, open } = make()

    find('[data-value="users"]').focus()
    await open()
    find('.back').focus()
    values.menu = undefined
    await nextTick()
    values.menu = 'help'
    await nextTick()
    await new Promise(resolve => requestAnimationFrame(resolve))

    expect(document.activeElement).toBe(find('.back'))
  })

  it('does not watch after unmounting', async () => {
    const { open, close } = make()

    focus?.onUnmounted()
    await open()
    await close()

    expect(document.activeElement).toBe(document.body)
  })

  it('moves the focus into the menu which replaces the lists of the full view', async () => {
    const { find, open } = make()

    find('[data-value="users"]').focus()
    await open()

    expect(document.activeElement).toBe(find('.back'))
  })

  it('moves the focus to the menu itself when nothing inside it can be focused', async () => {
    const { find, open } = make()

    find('.back').remove()
    find('[data-value="users"]').focus()
    await open()

    expect(document.activeElement).toBe(find('.d1-navigationPanel__menuBody'))
  })

  it.each([
    ['the lists stay in the compact view', true, '[data-value="users"]'],
    ['the focused element stays in the full view', false, '.settings']
  ])('keeps the focus on opening when %s', async (_, compact, selector) => {
    const { find, open } = make(compact)

    find(selector).focus()
    await open()

    expect(document.activeElement).toBe(find(selector))
  })
})

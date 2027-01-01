// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick, shallowRef } from 'vue'

import { ListFocusInclude } from '../ListFocusInclude'

afterEach(() => document.body.replaceChildren())

function createList(): { root: HTMLElement, focus: ListFocusInclude } {
  const root = document.createElement('div')

  root.innerHTML = '<ul class="list" tabindex="-1">'
    + '<li class="row"><button id="open-1">open</button><button id="close-1">close</button></li>'
    + '<li class="row"><button id="open-2">open</button><button id="close-2">close</button></li>'
    + '</ul>'
  document.body.append(root)

  return {
    root,
    focus: new ListFocusInclude(shallowRef(root), () => 'row', () => ['list'])
  }
}

const button = (id: string) => document.getElementById(id) as HTMLButtonElement

describe('ListFocusInclude', () => {
  it('moves the focus to the same control of the next row', async () => {
    const { focus } = createList()

    button('close-1').focus()
    const restore = focus.capture(true)
    button('close-1').closest('li')?.remove()
    restore()
    await nextTick()

    expect(document.activeElement).toBe(button('close-2'))
  })

  it('leaves the focus alone when the row stays or the focus was elsewhere', async () => {
    const { focus } = createList()

    button('close-1').focus()
    focus.capture()()
    await nextTick()

    expect(document.activeElement).toBe(button('close-1'))

    button('close-1').blur()
    const restore = focus.capture()
    button('close-1').closest('li')?.remove()
    restore()
    await nextTick()

    expect(document.activeElement).toBe(document.body)
  })

  it('takes the fallback element when no row has an enabled control', () => {
    const { root, focus } = createList()

    root.querySelectorAll('button').forEach(item => item.setAttribute('disabled', ''))
    focus.focus(0)

    expect(document.activeElement).toBe(root.querySelector('.list'))
  })
})

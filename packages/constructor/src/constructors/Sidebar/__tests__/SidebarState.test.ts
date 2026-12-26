// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'

import { createState } from './mocks'

describe('SidebarState', () => {
  it.each([
    ['nothing', {}, false],
    ['open', { open: true }, true],
    ['modelOpen', { modelOpen: true }, true]
  ])('reads the open state from %s', (_, props, expected) => {
    expect(createState(props).state.isOpen()).toBe(expected)
  })

  it('covers the page only when it is mounted, open and not static', () => {
    const view = createState({ open: true }, false)

    expect(view.state.isModal()).toBe(false)
    view.isMounted.value = true
    expect(view.state.isModal()).toBe(true)
    view.screen.value = true
    expect(view.state.isModal()).toBe(false)
  })

  it.each([
    ['toOpen', false, true],
    ['close', true, false],
    ['toggle', false, true],
    ['toggle', true, false]
  ] as const)('%s of the panel with open=%s requests %s', (method, open, expected) => {
    const view = createState({ open })

    view.state[method]()

    expect(view.emit).toHaveBeenCalledExactlyOnceWith(expected)
  })

  it('requests the given state and passes the current one to the slot', () => {
    const view = createState({ open: true })

    view.state.setOpen(false)

    expect(view.emit).toHaveBeenCalledExactlyOnceWith(false)
    expect(view.state.getSlotProps()).toMatchObject({ open: true, static: false })
  })
})

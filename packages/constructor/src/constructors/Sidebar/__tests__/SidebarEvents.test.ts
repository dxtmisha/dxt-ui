// @vitest-environment jsdom
import './testWarnings'
import { effectScope, nextTick, reactive } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'

import type { TabIndexInclude } from '../../../classes/TabIndexInclude'
import { SidebarEvents } from '../SidebarEvents'
import type { SidebarProps } from '../props'
import { createState } from './mocks'

const create = (values: SidebarProps) => {
  const props = reactive<SidebarProps>(values)
  const view = createState(props)
  const tabIndex = { updateOldElement: vi.fn(), goTo: vi.fn(), reset: vi.fn() }
  const scope = effectScope()
  const outside = document.body.appendChild(document.createElement('main'))
  const element = document.body.appendChild(document.createElement('div'))
  const events = new SidebarEvents(() => view.state, () => tabIndex as unknown as TabIndexInclude, () => element)

  events.setScope(scope)
  events.onMounted()

  return { ...view, props, tabIndex, events, scope, outside }
}

const key = (values: KeyboardEventInit) => new KeyboardEvent('keydown', { cancelable: true, ...values })

describe('SidebarEvents', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('traps the focus and returns it after closing', async () => {
    const view = create({ open: false })

    view.props.open = true
    await nextTick()
    expect(view.tabIndex.goTo).toHaveBeenCalledOnce()

    view.props.open = false
    await nextTick()
    expect(view.tabIndex.reset).toHaveBeenCalledExactlyOnceWith(true)
    view.scope.stop()
  })

  it('keeps the focus in the open panel which became static', async () => {
    const view = create({ open: true })

    view.screen.value = true
    await nextTick()

    expect(view.tabIndex.reset).toHaveBeenCalledExactlyOnceWith(false)
    view.scope.stop()
  })

  it('makes the page around inert only while the panel covers it', async () => {
    const view = create({ open: false })

    view.props.open = true
    await nextTick()
    expect(view.outside.hasAttribute('inert')).toBe(true)

    view.events.onUnmounted()
    expect(view.outside.hasAttribute('inert')).toBe(false)
    view.scope.stop()
  })

  it('asks to close the open panel which stops being static and does not animate it', async () => {
    const view = create({ open: true })
    view.screen.value = true
    await nextTick()

    view.screen.value = false
    await nextTick()

    expect(view.emit).toHaveBeenCalledExactlyOnceWith(false)
    expect(view.state.isAnimated()).toBe(false)
    view.scope.stop()
  })

  it('animates opening and closing', () => {
    const view = create({ open: false })

    expect(view.state.isAnimated()).toBe(false)
    view.props.open = true
    expect(view.state.isAnimated()).toBe(true)
    view.scope.stop()
  })

  it('does not animate changes of the always visible panel', async () => {
    const view = create({ open: false })
    view.screen.value = true
    await nextTick()

    view.props.open = true
    view.props.open = false

    expect(view.state.isAnimated()).toBe(false)
    view.scope.stop()
  })

  it('holds the page under a finger unless the touched place can scroll', () => {
    const view = create({ open: true })
    const root = document.body.appendChild(document.createElement('div'))
    const list = root.appendChild(document.createElement('div'))
    list.style.overflowY = 'auto'
    Object.defineProperty(list, 'scrollHeight', { value: 500 })

    const touch = (target: Element) => {
      const preventDefault = vi.fn()
      view.events.holdPage({ target, currentTarget: root, cancelable: true, touches: [{}], preventDefault } as unknown as TouchEvent)
      return preventDefault.mock.calls.length
    }

    expect(touch(root)).toBe(1)
    expect(touch(list)).toBe(0)
    expect(touch(root.appendChild(document.createElement('input')))).toBe(0)
    view.scope.stop()
  })

  it('closes the panel over the page by Escape and stops the key', () => {
    const view = create({ open: true })
    const event = key({ key: 'Escape' })
    const stop = vi.spyOn(event, 'stopPropagation')

    view.events.closeByKey(event)

    expect(view.emit).toHaveBeenCalledExactlyOnceWith(false)
    expect(event.defaultPrevented).toBe(true)
    expect(stop).toHaveBeenCalledOnce()
    view.scope.stop()
  })

  it.each([
    ['another key', true, key({ key: 'Enter' })],
    ['IME composition', true, key({ key: 'Escape', isComposing: true })],
    ['the closed panel', false, key({ key: 'Escape' })]
  ])('leaves %s alone', (_, open, event) => {
    const view = create({ open })

    view.events.closeByKey(event)

    expect(view.emit).not.toHaveBeenCalled()
    view.scope.stop()
  })

  it('stops tracking after unmounting', async () => {
    const view = create({ open: false })

    view.events.onUnmounted()
    view.props.open = true
    await nextTick()

    expect(view.tabIndex.goTo).not.toHaveBeenCalled()
    view.scope.stop()
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'

import { ModelInclude } from '../../../classes/ModelInclude'
import { NavigationPanelAdaptive } from '../NavigationPanelAdaptive'
import { NavigationPanelState } from '../NavigationPanelState'
import type { NavigationPanelProps } from '../props'

const make = (values: NavigationPanelProps = {}) => {
  const props = reactive<NavigationPanelProps>({ ...values }) as NavigationPanelProps
  const emit = vi.fn()
  const adaptive = new NavigationPanelAdaptive(props, () => undefined)
  const compactModel = new ModelInclude<boolean>('compact', emit)
  const menuModel = new ModelInclude<string | undefined>('menu', emit)
  const slot = () => 'content'
  const state = new NavigationPanelState(
    props,
    () => adaptive,
    () => compactModel,
    () => menuModel,
    { header: slot, footer: slot, main: slot, settings: slot }
  )

  return { state, props, emit, adaptive }
}

describe('NavigationPanelState', () => {
  it('takes the view from either compact property', () => {
    const { state, props } = make()

    expect(state.isCompact()).toBe(false)

    props.compact = true
    expect(state.isCompact()).toBe(true)

    props.compact = false
    props.modelCompact = true
    expect(state.isCompact()).toBe(true)
  })

  it('names the slide of the current view', () => {
    const { state, props } = make()

    expect(state.getView()).toBe('full')

    props.compact = true
    expect(state.getView()).toBe('compact')
  })

  it.each(['header', 'footer', 'main', 'unknown', ''])('does not open a menu for "%s"', (name) => {
    const { state } = make({ menu: name })

    expect(state.getMenu()).toBeUndefined()
  })

  it('opens a menu from either menu property, menu wins', () => {
    const { state, props } = make({ modelMenu: 'settings' })

    expect(state.getMenu()).toBe('settings')

    props.menu = 'unknown'
    expect(state.getMenu()).toBeUndefined()
  })

  const press = (values: KeyboardEventInit = {}) => {
    const event = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true, ...values })
    const stop = vi.spyOn(event, 'stopPropagation')

    return { event, stop }
  }

  it('closes the open menu by Escape and keeps the key for itself', () => {
    const { state, emit } = make({ menu: 'settings' })
    const { event, stop } = press()

    state.closeMenuByKey(event)

    expect(emit).toHaveBeenCalledWith('update:menu', undefined)
    expect(event.defaultPrevented).toBe(true)
    expect(stop).toHaveBeenCalledOnce()
  })

  it.each([
    ['there is no open menu', {}, {}],
    ['the key is another one', { menu: 'settings' }, { key: 'Enter' }],
    ['the text is being composed', { menu: 'settings' }, { isComposing: true }]
  ])('leaves the key alone when %s', (_, values, init) => {
    const { state, emit } = make(values)
    const { event, stop } = press(init)

    state.closeMenuByKey(event)

    expect(emit).not.toHaveBeenCalled()
    expect(event.defaultPrevented).toBe(false)
    expect(stop).not.toHaveBeenCalled()
  })

  it('leaves Escape which an inner element has already handled', () => {
    const { state, emit } = make({ menu: 'settings' })
    const { event } = press()

    event.preventDefault()
    state.closeMenuByKey(event)

    expect(emit).not.toHaveBeenCalled()
  })

  it('emits both model events for the menu and the view', () => {
    const { state, emit } = make({ compact: true })

    state.openMenu('settings')
    state.closeMenu()
    state.toggle()

    expect(emit.mock.calls).toEqual([
      ['update:menu', 'settings'],
      ['update:modelMenu', 'settings'],
      ['update:menu', undefined],
      ['update:modelMenu', undefined],
      ['update:compact', false],
      ['update:modelCompact', false]
    ])
  })

  it('passes the current view, the menu and the actions to the slots', () => {
    const { state, adaptive } = make({ menu: 'settings' })
    const set = vi.spyOn(adaptive, 'set')
    const slot = state.getSlotProps()

    slot.setCompact(true)

    expect(slot).toMatchObject({ compact: false, menu: 'settings' })
    expect(set).toHaveBeenCalledWith(true)
  })
})

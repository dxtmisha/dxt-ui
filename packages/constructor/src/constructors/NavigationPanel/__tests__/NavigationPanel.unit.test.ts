// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref, type EffectScope } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { NavigationPanel, type NavigationPanelConstructors } from '../NavigationPanel'
import { NavigationPanelState } from '../NavigationPanelState'
import { defaultsNavigationPanel, type NavigationPanelProps } from '../props'

const scopes: EffectScope[] = []

const make = (values: NavigationPanelProps = {}, constructors?: Partial<NavigationPanelConstructors>) => {
  const scope = effectScope()
  const props = reactive<NavigationPanelProps>({ ...defaultsNavigationPanel, ...values }) as NavigationPanelProps

  scopes.push(scope)

  const panel = scope.run(() => new NavigationPanel(
    props,
    ref(),
    new DesignName('d1.navigationPanel'),
    undefined,
    undefined,
    undefined,
    constructors
  )) as NavigationPanel

  return { panel, props }
}

describe('NavigationPanel (Unit)', () => {
  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
  })

  it('creates only the adaptive view and the focus return at once', () => {
    const { panel } = make()

    expect(panel.hasInstance('adaptive')).toBe(true)
    expect(panel.hasInstance('focus')).toBe(true)
    expect(panel.hasInstance('list')).toBe(false)
    expect(panel.hasInstance('motionAxis')).toBe(false)
    expect(panel.hasInstance('navigationRailTop')).toBe(false)
  })

  it('labels the root element and takes its tag from the property', () => {
    const { panel, props } = make({ textNavigation: 'Workspace' })

    expect(panel.tag).toBe('nav')
    expect(panel.binds).toEqual({ 'aria-label': 'Workspace', 'onKeydown': expect.any(Function) })

    props.tag = 'aside'
    expect(panel.tag).toBe('aside')
  })

  it('adds the state classes of the view and the menu', () => {
    const { panel, props } = make()

    expect(panel.classes).toEqual({
      'd1-navigationPanel--compact': false,
      'd1-navigationPanel--instant': false,
      'd1-navigationPanel--menu': false
    })

    props.modelCompact = true
    expect(panel.classes['d1-navigationPanel--compact']).toBe(true)
  })

  it.each([undefined, [], {}])('treats %j as an empty list', (list) => {
    expect(make().panel.isList(list)).toBe(false)
  })

  it('takes the dependencies passed from the outside', () => {
    class AlwaysCompact extends NavigationPanelState {
      override isCompact(): boolean {
        return true
      }
    }
    const spy = vi.spyOn(AlwaysCompact.prototype, 'isCompact')
    const { panel } = make({}, { state: AlwaysCompact })

    expect(panel.classes['d1-navigationPanel--compact']).toBe(true)
    expect(spy).toHaveBeenCalled()
  })

  it('exposes the actions of the state', () => {
    expect(Object.keys(make().panel.expose)).toEqual(['openMenu', 'closeMenu', 'toggle', 'setCompact'])
  })
})

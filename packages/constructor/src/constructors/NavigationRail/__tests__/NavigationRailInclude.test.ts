// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { DesignName } from '@dxtmisha/functional'

import { NavigationRailInclude } from '../NavigationRailInclude'

const make = (props = {}) => new NavigationRailInclude(props, new DesignName('d1.parent'))

describe('NavigationRailInclude', () => {
  it('passes the attributes of the parent property and its own subclass', () => {
    const include = make({ navigationRailAttrs: { 'data-test': 'value' } })

    expect(include.binds.value).toMatchObject({
      'data-test': 'value',
      'class': 'd1-parent__navigationRail'
    })
  })

  it('renders nothing without the components of the parent', () => {
    const show = vi.fn(() => true)

    expect(make().render(undefined, undefined, show)).toEqual([])
    expect(show).not.toHaveBeenCalled()
  })
})

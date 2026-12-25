// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { DesignName } from '@dxtmisha/functional'

import { NavigationListInclude } from '../NavigationListInclude'

const make = (props = {}) => new NavigationListInclude(props, new DesignName('d1.parent'))

describe('NavigationListInclude', () => {
  it('passes the attributes of the parent property and its own subclass', () => {
    const include = make({ navigationListAttrs: { 'data-test': 'value' } })

    expect(include.binds.value).toMatchObject({
      'data-test': 'value',
      'class': 'd1-parent__navigationList'
    })
  })

  it('renders nothing without the components of the parent', () => {
    const show = vi.fn(() => true)

    expect(make().render(undefined, undefined, show)).toEqual([])
    expect(show).not.toHaveBeenCalled()
  })
})

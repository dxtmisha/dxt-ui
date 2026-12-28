// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { effectScope, ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ImageZoom } from '../ImageZoom'
import type { ImageZoomProps } from '../props'

describe('ImageZoom (orchestrator)', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
  })

  const createItem = (props: ImageZoomProps = {}) => {
    const scope = effectScope()
    let item!: ImageZoom

    scopes.push(scope)
    scope.run(() => {
      item = new ImageZoom(
        props,
        ref(),
        new DesignName('test.imageZoom'),
        new DesignComponents()
      )
    })

    return item
  }

  it('describes a focusable labelled viewport', () => {
    const item = createItem()

    expect(item.viewportBinds).toMatchObject({
      'id': item.viewportId,
      'tabindex': 0,
      'role': 'group',
      'aria-label': 'Zoomable image'
    })
    expect(createItem({ disabled: true, ariaLabel: 'Photo' }).viewportBinds).toMatchObject({
      'tabindex': -1,
      'aria-label': 'Photo'
    })
  })

  it('adds zoom styles and the status class only while zoomed', () => {
    const item = createItem()

    expect(item.styles).toEqual({})
    expect(item.classes['test-imageZoom--zoomed']).toBe(false)

    item.i('state').zoomIn()

    expect(Object.values(item.styles)).toEqual(['1.5', '0px', '0px'])
    expect(item.classes['test-imageZoom--zoomed']).toBe(true)
  })

  it('applies a minimum scale other than 1', () => {
    const item = createItem({ minZoom: 1.5 })

    expect(Object.values(item.styles)).toEqual(['1.5', '0px', '0px'])
    expect(item.classes['test-imageZoom--zoomed']).toBe(false)
    expect(item.classes['test-imageZoom--pannable']).toBe(true)
  })

  it('passes the state and actions to the slots', () => {
    const item = createItem()

    item.slotData.zoomIn()

    expect(item.slotData).toMatchObject({ zoom: 1.5, minZoom: 1, maxZoom: 4, zoomed: true })
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { effectScope, ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { Gallery } from '../Gallery'
import type { GalleryProps } from '../props'
import { list } from './mocks'

describe('Gallery (orchestrator)', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
  })

  const createItem = (custom: GalleryProps = {}) => {
    const scope = effectScope()
    let item!: Gallery

    scopes.push(scope)
    scope.run(() => {
      item = new Gallery(
        { list, ...custom },
        ref(),
        new DesignName('test.gallery'),
        new DesignComponents()
      )
    })

    return item
  }

  it('renders images only around the selected slide', () => {
    expect(createItem().getSlides().map(slide => slide.near)).toEqual([true, true, false, false])
    expect(createItem({ loop: true }).getSlides().map(slide => slide.near)).toEqual([true, true, false, true])
  })

  it('makes other slides inert', () => {
    const item = createItem()
    const [first, second] = item.getSlides()

    expect(item.getSlideBinds(first!)).toMatchObject({ 'inert': undefined, 'role': 'group', 'aria-label': 'Slide 1' })
    expect(item.getSlideBinds(second!)).toMatchObject({ inert: true })
  })

  it('describes the position and announces it', () => {
    const item = createItem({ selected: 3 })

    expect(item.getCounter()).toBe('3 / 4')
    expect(item.getCounterBinds()).toMatchObject({ 'aria-live': 'polite' })
    expect(item.getItem()).toBe(list[2])
  })

  it('hides the counter for an empty list', () => {
    expect(createItem({ list: [] }).getCounter()).toBeUndefined()
  })

  it('shows thumbnails only for several images', () => {
    expect(createItem().isThumbnails()).toBe(true)
    expect(createItem({ showThumbnails: false }).isThumbnails()).toBe(false)
    expect(createItem({ list: list.slice(0, 1) }).isThumbnails()).toBe(false)
  })
})

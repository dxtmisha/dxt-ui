// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { effectScope, ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { GalleryThumbnails } from '../GalleryThumbnails'
import type { GalleryThumbnailsProps } from '../props'
import { list } from './mocks'

describe('GalleryThumbnails (orchestrator)', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
  })

  const createItem = (custom: GalleryThumbnailsProps = {}) => {
    const scope = effectScope()
    let item!: GalleryThumbnails

    scopes.push(scope)
    scope.run(() => {
      item = new GalleryThumbnails(
        { list, ...custom },
        ref(),
        new DesignName('test.galleryThumbnails'),
        new DesignComponents()
      )
    })

    return item
  }

  it('labels the group', () => {
    expect(createItem().binds).toMatchObject({ 'role': 'group', 'aria-label': 'Thumbnails' })
    expect(createItem({ ariaLabel: 'Photos' }).binds).toMatchObject({ 'aria-label': 'Photos' })
  })

  it('describes the selected thumbnail', () => {
    const item = createItem({ selected: 2 })
    const [first, second] = item.getList()

    expect(item.getItemBinds(second!)).toMatchObject({
      'data-index': 2,
      'tabindex': 0,
      'aria-current': 'true',
      'aria-label': 'Slide 2'
    })
    expect(item.getItemBinds(first!)).toMatchObject({ 'tabindex': -1, 'aria-label': 'First' })
    expect(item.getItemBinds(first!)).toMatchObject({ 'aria-current': 'false' })
  })

  it('keeps every thumbnail focusable without keyboard control', () => {
    const item = createItem({ control: false })

    expect(item.getList().map(data => item.getItemBinds(data).tabindex)).toEqual([0, 0, 0])
  })

  it('builds stable keys', () => {
    const item = createItem()

    expect(item.getList().map(data => item.getKey(data.item, data.index))).toEqual([
      'first.jpg-1',
      'second.jpg-2',
      'third'
    ])
  })

  it('returns an empty list without images', () => {
    expect(createItem({ list: undefined }).getList()).toEqual([])
  })
})

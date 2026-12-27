import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { GalleryThumbnailsInclude } from '../GalleryThumbnailsInclude'

describe('GalleryThumbnailsInclude', () => {
  it('renders the registered component with extra and passed attributes', () => {
    const include = new GalleryThumbnailsInclude(
      { galleryThumbnailsAttrs: { ariaLabel: 'Photos' } },
      new DesignName('test.gallery'),
      new DesignComponents({ galleryThumbnails: defineComponent({ render: () => null }) }),
      () => ({ selected: 2 })
    )
    const [node] = include.render()

    expect(node?.props).toMatchObject({
      ariaLabel: 'Photos',
      selected: 2,
      class: 'test-gallery__galleryThumbnails'
    })
  })
})

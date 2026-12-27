import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ImageZoomInclude } from '../ImageZoomInclude'

describe('ImageZoomInclude', () => {
  const component = defineComponent({ props: ['showControls', 'maxZoom'], render: () => null })

  it('renders one node per key with merged attributes and no shared ref', () => {
    const include = new ImageZoomInclude(
      { imageZoomAttrs: { maxZoom: 6 } },
      new DesignName('test.gallery'),
      new DesignComponents({ imageZoom: component }),
      () => ({ showControls: false })
    )
    const [node] = include.render(undefined, { alt: 'Photo' }, undefined, 'imageZoom-1')

    expect(node?.key).toContain('imageZoom-1')
    expect(node?.props).toMatchObject({ showControls: false, maxZoom: 6, alt: 'Photo', class: 'test-gallery__imageZoom' })
    expect(node?.ref).toBeNull()
  })

  it('renders nothing without a registered component', () => {
    const include = new ImageZoomInclude({}, new DesignName('test.gallery'), new DesignComponents())

    expect(include.render()).toEqual([])
  })
})

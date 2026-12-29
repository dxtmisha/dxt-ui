import { describe, expect, it } from 'vitest'
import { GalleryZoom } from '../GalleryZoom'

describe('GalleryZoom with zooming turned off', () => {
  it('does not scale', () => {
    const zoom = new GalleryZoom({ showZoomControls: false }, () => false)

    zoom.zoomIn()
    zoom.set(3)
    expect(zoom.get()).toBe(1)
  })
})

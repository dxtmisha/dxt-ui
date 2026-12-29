import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import type { ConstrEmit } from '@dxtmisha/functional'

import { GalleryZoom } from '../GalleryZoom'
import type { GalleryProps } from '../props'
import type { GalleryEmits } from '../types'

describe('GalleryZoom', () => {
  const createZoom = (props: GalleryProps = {}) => {
    const emits = vi.fn()

    return {
      emits,
      zoom: new GalleryZoom(props, () => false, emits as unknown as ConstrEmit<GalleryEmits>)
    }
  }

  it('steps within the limits and reports the state', () => {
    const { zoom, emits } = createZoom({ maxZoom: 2, zoomStep: 0.75 })

    zoom.zoomIn()
    expect(zoom.get()).toBe(1.75)
    expect(zoom.isZoomed()).toBe(true)
    expect(zoom.isMax()).toBe(false)

    zoom.zoomIn()
    expect(zoom.get()).toBe(2)
    expect(zoom.isMax()).toBe(true)

    zoom.zoomIn()
    expect(emits).toHaveBeenCalledTimes(2)
  })

  it('never goes below the fitted scale', () => {
    const { zoom, emits } = createZoom()

    zoom.zoomOut()

    expect(zoom.get()).toBe(1)
    expect(emits).not.toHaveBeenCalled()
  })

  it('resets to the fitted scale', () => {
    const { zoom, emits } = createZoom()

    zoom.set(3)
    zoom.reset()

    expect(zoom.isZoomed()).toBe(false)
    expect(emits).toHaveBeenLastCalledWith('zoom', 1)
  })

  it('takes the limit and the step of the image attributes first', () => {
    const { zoom } = createZoom({ maxZoom: 4, zoomStep: 0.5, imageZoomAttrs: { maxZoom: 3, zoomStep: 1.5 } })

    zoom.zoomIn()
    expect(zoom.get()).toBe(2.5)

    zoom.zoomIn()
    expect(zoom.get()).toBe(3)
    expect(zoom.isMax()).toBe(true)
  })
})

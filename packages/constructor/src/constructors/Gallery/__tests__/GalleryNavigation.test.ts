import './testWarnings'
import { describe, expect, it, vi } from 'vitest'

import type { TextInclude } from '../../../classes/TextInclude'
import { GalleryNavigation } from '../GalleryNavigation'
import type { GalleryZoom } from '../GalleryZoom'
import type { GalleryProps } from '../props'

describe('GalleryNavigation', () => {
  const createNavigation = (props: GalleryProps = {}, zoomed = false) => {
    const zoom = {
      isZoomed: () => zoomed,
      isMax: () => false,
      zoomIn: vi.fn(),
      zoomOut: vi.fn(),
      reset: vi.fn()
    }
    const text = { close: 'Close', zoomIn: 'In', zoomOut: 'Out', zoomReset: 'Reset' }

    return {
      zoom,
      navigation: new GalleryNavigation(
        props,
        () => text as unknown as TextInclude,
        () => zoom as unknown as GalleryZoom
      )
    }
  }

  it('builds the close button with the close class of the window', () => {
    const { navigation } = createNavigation({ iconClose: 'x' })

    expect(navigation.getCloseBinds('window-close')).toMatchObject({
      'icon': 'x',
      'aria-label': 'Close',
      'class': 'window-close',
      'data-gallery-close': true
    })
  })

  it('keeps unavailable zoom buttons focusable', () => {
    const { navigation, zoom } = createNavigation()

    expect(navigation.getZoomOutBinds()).toMatchObject({ 'aria-disabled': 'true' })
    expect(navigation.getZoomResetBinds()).not.toHaveProperty('disabled')
    expect(navigation.getZoomInBinds()).toMatchObject({ onClick: zoom.zoomIn })
    expect(createNavigation({}, true).navigation.getZoomOutBinds()).not.toHaveProperty('aria-disabled')
  })
})

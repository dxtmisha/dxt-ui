// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'

import type { TextInclude } from '../../../classes/TextInclude'
import { GalleryNavigation } from '../GalleryNavigation'
import type { GalleryInterface } from '../GalleryInterface'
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
    const text = { close: 'Close', download: 'Download', zoomIn: 'In', zoomOut: 'Out', zoomReset: 'Reset' }

    return {
      zoom,
      navigation: new GalleryNavigation(
        props,
        () => ({ hide: () => {} }) as unknown as GalleryInterface,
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

  it('builds the download button as a link that saves the file', () => {
    const { navigation } = createNavigation({ iconDownload: 'save' })

    expect(navigation.getDownloadBinds('/photo.png')).toMatchObject({
      'icon': 'save',
      'aria-label': 'Download',
      'href': '/photo.png',
      'download': '',
      'target': '_blank'
    })
  })

  it('moves the focus to the close button when the focused download button is removed', () => {
    const { navigation } = createNavigation()
    document.body.innerHTML = '<div data-gallery-body><a href="/file">file</a><button data-gallery-close>close</button></div>'
    const link = document.querySelector('a')!
    const close = document.querySelector('button')!
    const remove = (navigation.getDownloadBinds('/file') as Record<string, (vnode: unknown) => void>).onVnodeBeforeUnmount!

    remove({ el: link })
    expect(document.activeElement).toBe(document.body)

    link.focus()
    remove({ el: link })
    expect(document.activeElement).toBe(close)

    document.body.innerHTML = ''
  })

  it('keeps unavailable zoom buttons focusable', () => {
    const { navigation, zoom } = createNavigation()

    expect(navigation.getZoomOutBinds()).toMatchObject({ 'aria-disabled': 'true' })
    expect(navigation.getZoomResetBinds()).not.toHaveProperty('disabled')
    expect(navigation.getZoomInBinds()).toMatchObject({ onClick: zoom.zoomIn })
    expect(createNavigation({}, true).navigation.getZoomOutBinds()).not.toHaveProperty('aria-disabled')
  })
})

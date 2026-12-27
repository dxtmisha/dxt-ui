// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick } from 'vue'

import { GalleryDesign } from '../GalleryDesign'
import { defaultsGallery, type GalleryProps } from '../props'
import { components, list } from './mocks'

describe('GalleryDesign', () => {
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    app = undefined
    document.body.innerHTML = ''
  })

  const mount = async (props: GalleryProps, slots: Record<string, unknown> = {}) => {
    const host = document.body.appendChild(document.createElement('div'))
    const Root = defineComponent({
      setup() {
        return new GalleryDesign('test.gallery', { ...defaultsGallery, list, ...props }, {
          components
        }).render()
      }
    })

    app = createApp({ render: () => h(Root, null, slots as Record<string, () => unknown>) })
    app.mount(host)
    await nextTick()

    return host
  }

  it('renders nothing but the control slot while closed', async () => {
    const host = await mount({}, { control: () => h('a', 'Show') })

    expect(host.querySelector('a')?.textContent).toBe('Show')
    expect(host.querySelector('[role="dialog"]')).toBeNull()
  })

  it('renders the toolbar, slides, caption, and thumbnails when open', async () => {
    const host = await mount({ open: true })

    expect(host.querySelector('[role="dialog"]')?.getAttribute('aria-label')).toBe('Image gallery')
    expect(host.querySelector('.test-gallery__counter')?.textContent).toBe('1 / 4')
    expect(host.querySelectorAll('.test-gallery__slide')).toHaveLength(4)
    expect(host.querySelectorAll('.test-gallery__slide img')).toHaveLength(2)
    expect(host.querySelector('.test-gallery__caption')?.textContent).toBe('First caption')
    expect(host.querySelector('.test-gallery__galleryThumbnails')).not.toBeNull()
  })

  it('omits optional parts when they are switched off', async () => {
    const host = await mount({
      open: true,
      showCounter: false,
      showThumbnails: false,
      showZoomControls: false,
      selected: 2
    })

    expect(host.querySelector('.test-gallery__counter')?.textContent).toBe('')
    expect(host.querySelector('.test-gallery__galleryThumbnails')).toBeNull()
    expect(host.querySelector('.test-gallery__zoomIn')).toBeNull()
    expect(host.querySelector('.test-gallery__caption')).toBeNull()
    expect(host.querySelector('.test-gallery__close')).not.toBeNull()
  })

  it('renders the caption slot', async () => {
    const host = await mount({ open: true }, {
      caption: (data: { index: number }) => h('em', `Image ${data.index}`)
    })

    expect(host.querySelector('.test-gallery__caption em')?.textContent).toBe('Image 1')
  })
})

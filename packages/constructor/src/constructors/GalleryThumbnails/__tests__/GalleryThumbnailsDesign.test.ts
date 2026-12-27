// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h } from 'vue'

import { GalleryThumbnailsDesign } from '../GalleryThumbnailsDesign'
import type { GalleryThumbnailsProps } from '../props'
import { list, MockImage } from './mocks'

describe('GalleryThumbnailsDesign', () => {
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    app = undefined
    document.body.innerHTML = ''
  })

  const mount = (props: GalleryThumbnailsProps, slots: Record<string, unknown> = {}) => {
    const host = document.body.appendChild(document.createElement('div'))
    const Root = defineComponent({
      setup() {
        return new GalleryThumbnailsDesign('test.galleryThumbnails', props, {
          components: { image: MockImage }
        }).render()
      }
    })

    app = createApp({ render: () => h(Root, null, slots as Record<string, () => unknown>) })
    app.mount(host)

    return host
  }

  it('renders one native button with a preview per image', () => {
    const host = mount({ list })

    expect(host.querySelectorAll('button[type="button"]')).toHaveLength(3)
    expect([...host.querySelectorAll('img')].map(image => image.getAttribute('src'))).toEqual([
      'first-small.jpg',
      'second.jpg',
      'third.jpg'
    ])
  })

  it('renders the item slot instead of the preview', () => {
    const host = mount({ list }, {
      item: (data: { index: number }) => h('b', String(data.index))
    })

    expect(host.querySelector('img')).toBeNull()
    expect([...host.querySelectorAll('b')].map(node => node.textContent)).toEqual(['1', '2', '3'])
  })
})

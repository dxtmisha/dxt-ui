// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { GalleryThumbnailsDesign } from '../GalleryThumbnailsDesign'
import { list, MockImage } from './mocks'

describe('GalleryThumbnails (SSR)', () => {
  it('renders the strip without DOM globals', async () => {
    expect(typeof window).toBe('undefined')

    const storage: Record<string, unknown> = {}

    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        return new GalleryThumbnailsDesign('test.galleryThumbnails', { list, selected: 2 }, {
          components: { image: MockImage }
        }).render()
      }
    })))

    ServerStorage.reset()

    expect(html).toContain('role="group"')
    expect(html).toContain('aria-current="true"')
    expect(html.match(/<button/g)).toHaveLength(3)
  })
})

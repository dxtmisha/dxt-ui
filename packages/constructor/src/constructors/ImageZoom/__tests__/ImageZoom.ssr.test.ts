// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { ImageZoomDesign } from '../ImageZoomDesign'
import type { ImageZoomProps } from '../props'

describe('ImageZoom (SSR)', () => {
  const render = async (props: ImageZoomProps) => {
    const storage: Record<string, unknown> = {}

    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const App = defineComponent({
      setup() {
        const design = new ImageZoomDesign('test.imageZoom', props)
        return design.render()
      }
    })

    try {
      return await renderToString(createSSRApp(App))
    } finally {
      ServerStorage.reset()
    }
  }

  it('renders the accessible viewport without DOM globals', async () => {
    expect(typeof window).toBe('undefined')

    const html = await render({ image: 'photo.jpg' })

    expect(html).toContain('test-imageZoom__viewport')
    expect(html).toContain('role="group"')
    expect(html).toContain('aria-label="Zoomable image"')
    expect(html).not.toContain('test-imageZoom--zoomed')
  })

  it('renders the initial zoom deterministically', async () => {
    const first = await render({ zoom: 2 })
    const second = await render({ zoom: 2 })

    expect(first).toContain('test-imageZoom--zoomed')
    expect(first).toBe(second)
  })
})

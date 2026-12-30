// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { VideoDesign } from '../VideoDesign'
import type { VideoPropsBasic } from '../props'

describe('Video (SSR)', () => {
  const render = async (props: VideoPropsBasic) => {
    const storage: Record<string, unknown> = {}

    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const App = defineComponent({
      setup() {
        const design = new VideoDesign('test.video', props)
        return design.render()
      }
    })

    try {
      return await renderToString(createSSRApp(App))
    } finally {
      ServerStorage.reset()
    }
  }

  it('renders direct controllable video region deterministically without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const first = await render({
      src: 'https://example.com/movie.mp4',
      title: 'SSR movie',
      controlsMode: 'custom'
    })
    const second = await render({
      src: 'https://example.com/movie.mp4',
      title: 'SSR movie',
      controlsMode: 'custom'
    })

    expect(first).toContain('role="region"')
    expect(first).toContain('aria-label="SSR movie"')
    expect(first).toContain('test-video__stage')
    expect(first).toBe(second)
  })

  it('renders safe SSR iframe embed fallback for embed-only providers', async () => {
    const html = await render({
      src: 'https://www.bilibili.com/video/BV1GJ411x7h7',
      title: 'Bilibili SSR'
    })

    expect(html).toContain('test-video__embed')
    expect(html).toContain('<iframe')
    expect(html).toContain('title="Bilibili SSR"')
  })

  it('renders empty state cleanly on the server', async () => {
    const html = await render({ src: '' })
    expect(html).toContain('test-video__empty')
    expect(html).toContain('No video source')
  })
})

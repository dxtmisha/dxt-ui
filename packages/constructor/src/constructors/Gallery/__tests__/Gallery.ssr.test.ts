// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { GalleryDesign } from '../GalleryDesign'
import { defaultsGallery, type GalleryProps } from '../props'
import { components, list } from './mocks'

describe('Gallery (SSR)', () => {
  const render = async (props: GalleryProps) => {
    const storage: Record<string, unknown> = {}

    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const Root = defineComponent({
      setup() {
        return new GalleryDesign('test.gallery', { ...defaultsGallery, list, ...props }, { components }).render()
      }
    })

    try {
      return await renderToString(createSSRApp({
        render: () => h(Root, null, { control: () => h('a', 'Show') })
      }))
    } finally {
      ServerStorage.reset()
    }
  }

  it('renders only the control while closed, without DOM globals', async () => {
    expect(typeof window).toBe('undefined')

    const html = await render({})

    expect(html).toContain('<a>Show</a>')
    expect(html).not.toContain('role="dialog"')
  })

  it('renders an open gallery', async () => {
    const html = await render({ open: true, selected: 2 })

    expect(html).toContain('role="dialog"')
    expect(html).toContain('2 / 4')
    expect(html).toContain('src="second.jpg"')
    expect(html).not.toContain('src="fourth.jpg" alt="Fourth"')
  })
})

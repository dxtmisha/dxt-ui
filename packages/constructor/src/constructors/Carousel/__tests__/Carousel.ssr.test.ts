// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CarouselDesign } from '../CarouselDesign'
import type { CarouselProps } from '../props'

describe('Carousel (SSR)', () => {
  it('renders cleanly in Node without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)
    const variants: CarouselProps[] = [
      { list: [{ value: '1' }, { value: '2' }] },
      { vertical: true, autoplay: true, drag: true, list: [{ value: '1' }, { value: '2' }, { value: '3' }] },
      { arrowsPosition: 'top', paginationPosition: 'inside' }
    ]

    const outputs: string[] = []
    for (const props of variants) {
      const App = defineComponent({
        setup() {
          const design = new CarouselDesign('test.carousel', props)
          return design.render()
        }
      })
      outputs.push(await renderToString(createSSRApp(App)))
    }
    const html = outputs.join('\n')
    ServerStorage.reset()

    expect(html).toContain('role="region"')
    expect(html).toContain('aria-roledescription="carousel"')
    expect(html).toContain('test-carousel__track')
  })
})

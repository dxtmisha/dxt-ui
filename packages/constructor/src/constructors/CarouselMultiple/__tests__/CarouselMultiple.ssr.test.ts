// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CarouselMultipleDesign } from '../CarouselMultipleDesign'
import type { CarouselMultipleProps } from '../props'

describe('CarouselMultiple (SSR)', () => {
  it('renders cleanly in Node without DOM globals across key variants', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)
    const variants: CarouselMultipleProps[] = [
      { columns: 4, peek: true, gap: 16, list: [{ value: 1 }, { value: 2 }, { value: 3 }, { value: 4 }, { value: 5 }] },
      { columns: 3, step: 'overlap', vertical: true, list: [{ value: 1 }, { value: 2 }, { value: 3 }] },
      { itemAuto: true, peek: true, list: [{ value: 1 }, { value: 2 }, { value: 3 }] }
    ]

    const outputs: string[] = []
    for (const props of variants) {
      const App = defineComponent({
        setup() {
          const design = new CarouselMultipleDesign('test.carouselMultiple', props)
          return design.render()
        }
      })
      outputs.push(await renderToString(createSSRApp(App)))
    }
    const html = outputs.join('\n')
    ServerStorage.reset()

    expect(html).toContain('role="region"')
    expect(html).toContain('test-carouselMultiple--peek')
    expect(html).toContain('--test-carouselMultiple-sys-columns:4')
    expect(html).toContain('--test-carouselMultiple-sys-gap:16px')
    expect(outputs[2]).not.toContain('--test-carouselMultiple-sys-columns')
    expect(outputs[2]).not.toContain('test-carouselMultiple--peek')
  })
})

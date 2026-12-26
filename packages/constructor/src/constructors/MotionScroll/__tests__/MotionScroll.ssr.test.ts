// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'

import { MotionScrollDesign } from '../MotionScrollDesign'

describe('MotionScroll SSR', () => {
  it('should render deterministically in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const ScrollComponent = defineComponent({
      props: {
        page: { type: Number, default: 2 }
      },
      setup(props) {
        const design = new MotionScrollDesign('d.motionScroll', props)

        return design.render()
      }
    })

    const app = createSSRApp(defineComponent({
      setup() {
        return () => h(
          ScrollComponent,
          null,
          {
            default: ({ page }: { page: number }) => h('span', `Month ${page}`)
          }
        )
      }
    }))

    const html = await renderToString(app)

    expect(html).toContain('d-motionScroll__sentinelTop')
    expect(html).toContain('d-motionScroll__content')
    expect(html).toContain('d-motionScroll__sentinelBottom')
    expect(html).toContain('Month 2')
  })
})

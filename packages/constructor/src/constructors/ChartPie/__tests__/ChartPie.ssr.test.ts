// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartPieDesign } from '../ChartPieDesign'
import type { ChartPieProps } from '../props'
import type {
  ChartPieClasses,
  ChartPieComponents,
  ChartPieExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartPie (SSR)', () => {
  it('renders donut slices, legend, and empty skeleton cleanly in Node', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartPieProps>({
      ariaLabel: 'SSR Pie',
      donut: true,
      centerLabel: 'Total',
      data: [
        { label: 'Desktop', value: 65, palette: 'blue' },
        { label: 'Mobile', value: 35, palette: 'emerald' }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartPieDesign<
          ChartPieComponents,
          ChartPieExpose,
          ChartPieClasses,
          ChartPieProps
        >('d1.chartPie', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartPie': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartPie__slice')
    expect(html).toContain('Desktop')
    expect(html).toContain('Total')

    props.data = []
    props.isSkeleton = true
    const emptyHtml = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartPieDesign<
          ChartPieComponents,
          ChartPieExpose,
          ChartPieClasses,
          ChartPieProps
        >('d1.chartPie', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartPie': true } }))
        })

        return design.render()
      }
    })))

    expect(emptyHtml).toContain('d1-chartPie--empty')
    expect(emptyHtml).toContain('d1-skeleton__background')
    expect(emptyHtml).toContain('d1-skeleton__none')
  })
})

// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesBoxplotDesign } from '../ChartSeriesBoxplotDesign'
import type { ChartSeriesBoxplotProps } from '../props'
import type {
  ChartSeriesBoxplotClasses,
  ChartSeriesBoxplotComponents,
  ChartSeriesBoxplotExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartSeriesBoxplot (SSR)', () => {
  it('renders boxplot elements cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartSeriesBoxplotProps>({
      name: 'ssr-boxplot',
      width: 300,
      height: 160,
      data: [
        { x: 0, min: 10, q1: 20, median: 35, q3: 55, max: 75, outliers: [95] }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSeriesBoxplotDesign<
          ChartSeriesBoxplotComponents,
          ChartSeriesBoxplotExpose,
          ChartSeriesBoxplotClasses,
          ChartSeriesBoxplotProps
        >('d1.chartSeriesBoxplot', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesBoxplot': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartSeriesBoxplot__box')
    expect(html).toContain('d1-chartSeriesBoxplot__median')
    expect(html).toContain('d1-chartSeriesBoxplot__outlier')
    expect(html).toContain('aria-hidden="true"')
  })
})

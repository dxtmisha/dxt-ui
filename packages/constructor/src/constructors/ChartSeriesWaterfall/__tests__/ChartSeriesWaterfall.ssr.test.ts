// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesWaterfallDesign } from '../ChartSeriesWaterfallDesign'
import type { ChartSeriesWaterfallProps } from '../props'
import type {
  ChartSeriesWaterfallClasses,
  ChartSeriesWaterfallComponents,
  ChartSeriesWaterfallExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartSeriesWaterfall (SSR)', () => {
  it('renders waterfall bars, connectors, and labels cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartSeriesWaterfallProps>({
      name: 'ssr-waterfall',
      width: 360,
      height: 180,
      data: [
        { x: 0, y: 100 },
        { x: 1, y: -30 },
        { x: 2, isTotal: true }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSeriesWaterfallDesign<
          ChartSeriesWaterfallComponents,
          ChartSeriesWaterfallExpose,
          ChartSeriesWaterfallClasses,
          ChartSeriesWaterfallProps
        >('d1.chartSeriesWaterfall', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesWaterfall': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartSeriesWaterfall__bar')
    expect(html).toContain('d1-chartSeriesWaterfall__connector')
    expect(html).toContain('d1-chartSeriesWaterfall__label')
    expect(html).toContain('aria-hidden="true"')
  })
})

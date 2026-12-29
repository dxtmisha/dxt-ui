// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesHeatmapDesign } from '../ChartSeriesHeatmapDesign'
import type { ChartSeriesHeatmapProps } from '../props'
import type {
  ChartSeriesHeatmapClasses,
  ChartSeriesHeatmapComponents,
  ChartSeriesHeatmapExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartSeriesHeatmap (SSR)', () => {
  it('renders heatmap cells and labels cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartSeriesHeatmapProps>({
      name: 'ssr-heatmap',
      width: 300,
      height: 180,
      data: [
        { x: 0, y: 0, value: 12 },
        { x: 1, y: 1, value: 48 }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSeriesHeatmapDesign<
          ChartSeriesHeatmapComponents,
          ChartSeriesHeatmapExpose,
          ChartSeriesHeatmapClasses,
          ChartSeriesHeatmapProps
        >('d1.chartSeriesHeatmap', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesHeatmap': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartSeriesHeatmap__cell')
    expect(html).toContain('d1-chartSeriesHeatmap__label')
    expect(html).toContain('aria-hidden="true"')
  })
})

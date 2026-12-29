// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesRangeDesign } from '../ChartSeriesRangeDesign'
import type { ChartSeriesRangeProps } from '../props'
import type {
  ChartSeriesRangeClasses,
  ChartSeriesRangeComponents,
  ChartSeriesRangeExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartSeriesRange (SSR)', () => {
  it('renders range band SVG cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartSeriesRangeProps>({
      name: 'ssr-range',
      width: 300,
      height: 150,
      showBoundaries: true,
      data: [
        { x: 0, y: [10, 30] },
        { x: 1, y: [20, 50] }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSeriesRangeDesign<
          ChartSeriesRangeComponents,
          ChartSeriesRangeExpose,
          ChartSeriesRangeClasses,
          ChartSeriesRangeProps
        >('d1.chartSeriesRange', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesRange': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartSeriesRange__area')
    expect(html).toContain('d1-chartSeriesRange__boundary')
    expect(html).toContain('aria-hidden="true"')
  })
})

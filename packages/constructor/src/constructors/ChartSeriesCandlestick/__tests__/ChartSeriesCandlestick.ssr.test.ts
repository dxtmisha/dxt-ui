// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesCandlestickDesign } from '../ChartSeriesCandlestickDesign'
import type { ChartSeriesCandlestickProps } from '../props'
import type {
  ChartSeriesCandlestickClasses,
  ChartSeriesCandlestickComponents,
  ChartSeriesCandlestickExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartSeriesCandlestick (SSR)', () => {
  it('renders OHLC candlesticks cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartSeriesCandlestickProps>({
      name: 'ssr-candle',
      width: 300,
      height: 160,
      data: [
        { x: 0, open: 90, high: 110, low: 85, close: 105 },
        { x: 1, open: 105, high: 108, low: 92, close: 96 }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSeriesCandlestickDesign<
          ChartSeriesCandlestickComponents,
          ChartSeriesCandlestickExpose,
          ChartSeriesCandlestickClasses,
          ChartSeriesCandlestickProps
        >('d1.chartSeriesCandlestick', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesCandlestick': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartSeriesCandlestick__wick')
    expect(html).toContain('d1-chartSeriesCandlestick__body')
    expect(html).toContain('aria-hidden="true"')
  })
})

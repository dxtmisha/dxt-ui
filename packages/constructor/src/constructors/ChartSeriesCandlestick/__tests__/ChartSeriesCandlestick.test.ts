// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesCandlestickDesign } from '../ChartSeriesCandlestickDesign'
import type { ChartSeriesCandlestickProps } from '../props'
import type {
  ChartSeriesCandlestickClasses,
  ChartSeriesCandlestickComponents,
  ChartSeriesCandlestickExpose
} from '../types'

let container: HTMLDivElement | undefined
let activeApp: ReturnType<typeof createApp> | undefined

function mountCandlestick(initialProps: ChartSeriesCandlestickProps) {
  const props = reactive<ChartSeriesCandlestickProps>({ ...initialProps })

  container = document.createElement('div')
  document.body.appendChild(container)

  activeApp = createApp(defineComponent({
    setup() {
      const design = new ChartSeriesCandlestickDesign<
        ChartSeriesCandlestickComponents,
        ChartSeriesCandlestickExpose,
        ChartSeriesCandlestickClasses,
        ChartSeriesCandlestickProps
      >('d1.chartSeriesCandlestick', props, {
        classes: computed<ConstrClasses>(() => ({
          main: { 'd1-chartSeriesCandlestick': true }
        }))
      })

      return design.render()
    }
  }))

  activeApp.mount(container)

  return { container, props }
}

afterEach(() => {
  activeApp?.unmount()
  activeApp = undefined
  container?.remove()
  container = undefined
})

describe('ChartSeriesCandlestick', () => {
  it('renders positive, negative, and neutral OHLC candles with wicks and bodies', () => {
    const { container: root } = mountCandlestick({
      name: 'ohlc',
      width: 400,
      height: 200,
      focusIndex: 0,
      data: [
        { x: 0, open: 100, high: 120, low: 95, close: 115 },
        { x: 1, open: 115, high: 118, low: 98, close: 102 },
        { x: 2, open: 102, high: 108, low: 99, close: 102 },
        { x: 3, y: null }
      ]
    })

    const groups = root.querySelectorAll('g.d1-chartSeriesCandlestick__item')
    const wicks = root.querySelectorAll('line.d1-chartSeriesCandlestick__wick')
    const bodies = root.querySelectorAll('rect.d1-chartSeriesCandlestick__body')

    expect(groups.length).toBe(3)
    expect(wicks.length).toBe(3)
    expect(bodies.length).toBe(3)
    expect(groups[0].classList.contains('d1-chartSeriesCandlestick__item--positive')).toBe(true)
    expect(groups[0].classList.contains('d1-chartSeriesCandlestick__item--focus')).toBe(true)
    expect(groups[1].classList.contains('d1-chartSeriesCandlestick__item--negative')).toBe(true)
    expect(groups[2].classList.contains('d1-chartSeriesCandlestick__item--neutral')).toBe(true)
  })

  it('uses one quarter of the category axis for a single candle slot', () => {
    const { container: root } = mountCandlestick({
      width: 80,
      height: 100,
      resolution: 1,
      data: [{ x: 1, open: 10, close: 15, high: 18, low: 8 }]
    })

    expect(root.querySelector('rect.d1-chartSeriesCandlestick__body')?.getAttribute('width')).toBe('13')
  })
})

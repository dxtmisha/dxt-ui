// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesWaterfallDesign } from '../ChartSeriesWaterfallDesign'
import type { ChartSeriesWaterfallProps } from '../props'
import type {
  ChartSeriesWaterfallClasses,
  ChartSeriesWaterfallComponents,
  ChartSeriesWaterfallExpose
} from '../types'

let container: HTMLDivElement | undefined
let activeApp: ReturnType<typeof createApp> | undefined

function mountWaterfall(initialProps: ChartSeriesWaterfallProps) {
  const props = reactive<ChartSeriesWaterfallProps>({ ...initialProps })

  container = document.createElement('div')
  document.body.appendChild(container)

  activeApp = createApp(defineComponent({
    setup() {
      const design = new ChartSeriesWaterfallDesign<
        ChartSeriesWaterfallComponents,
        ChartSeriesWaterfallExpose,
        ChartSeriesWaterfallClasses,
        ChartSeriesWaterfallProps
      >('d1.chartSeriesWaterfall', props, {
        classes: computed<ConstrClasses>(() => ({
          main: { 'd1-chartSeriesWaterfall': true }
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

describe('ChartSeriesWaterfall', () => {
  it('accumulates positive, negative, and total bars with bridge connectors and labels', async () => {
    const { container: root, props } = mountWaterfall({
      name: 'pnl',
      width: 480,
      height: 220,
      showConnectors: true,
      labelVisibility: 'all',
      data: [
        { x: 0, y: 120 },
        { x: 1, y: -45 },
        { x: 2, y: 30 },
        { x: 3, isTotal: true }
      ]
    })

    const bars = root.querySelectorAll('rect.d1-chartSeriesWaterfall__bar')
    const connectors = root.querySelectorAll('line.d1-chartSeriesWaterfall__connector')
    const labels = Array.from(root.querySelectorAll('.d1-chartSeriesWaterfall__label'))
      .map(element => element.textContent)

    expect(bars.length).toBe(4)
    expect(connectors.length).toBe(3)
    expect(bars[0].classList.contains('d1-chartSeriesWaterfall__bar--positive')).toBe(true)
    expect(bars[1].classList.contains('d1-chartSeriesWaterfall__bar--negative')).toBe(true)
    expect(bars[2].classList.contains('d1-chartSeriesWaterfall__bar--positive')).toBe(true)
    expect(bars[3].classList.contains('d1-chartSeriesWaterfall__bar--total')).toBe(true)
    expect(labels[0]).toContain('+120')
    expect(labels[1]).toContain('-45')
    expect(labels[3]).toContain('105')

    props.showConnectors = false
    await nextTick()

    expect(root.querySelectorAll('line.d1-chartSeriesWaterfall__connector').length).toBe(0)
  })
})

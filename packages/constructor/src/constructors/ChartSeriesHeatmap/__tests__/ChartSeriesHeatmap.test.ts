// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesHeatmapDesign } from '../ChartSeriesHeatmapDesign'
import type { ChartSeriesHeatmapProps } from '../props'
import type {
  ChartSeriesHeatmapClasses,
  ChartSeriesHeatmapComponents,
  ChartSeriesHeatmapExpose
} from '../types'

let container: HTMLDivElement | undefined
let activeApp: ReturnType<typeof createApp> | undefined

function mountHeatmap(initialProps: ChartSeriesHeatmapProps) {
  const props = reactive<ChartSeriesHeatmapProps>({ ...initialProps })

  container = document.createElement('div')
  document.body.appendChild(container)

  activeApp = createApp(defineComponent({
    setup() {
      const design = new ChartSeriesHeatmapDesign<
        ChartSeriesHeatmapComponents,
        ChartSeriesHeatmapExpose,
        ChartSeriesHeatmapClasses,
        ChartSeriesHeatmapProps
      >('d1.chartSeriesHeatmap', props, {
        classes: computed<ConstrClasses>(() => ({
          main: { 'd1-chartSeriesHeatmap': true }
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

describe('ChartSeriesHeatmap', () => {
  it('renders matrix cells with interpolated opacity, per-cell palette, and value labels', () => {
    const { container: root } = mountHeatmap({
      name: 'matrix',
      width: 400,
      height: 200,
      minOpacity: 0.2,
      maxOpacity: 1,
      focusIndex: 1,
      labelVisibility: 'all',
      data: [
        { x: 0, y: 0, value: 10 },
        { x: 1, y: 0, value: 50, palette: 'red' },
        { x: 0, y: 1, value: 90 },
        { x: 1, y: null }
      ]
    })

    const cells = root.querySelectorAll('rect.d1-chartSeriesHeatmap__cell')
    const labels = root.querySelectorAll('.d1-chartSeriesHeatmap__label')

    expect(cells.length).toBe(3)
    expect(Number(cells[0].getAttribute('fill-opacity'))).toBeCloseTo(0.2, 2)
    expect(Number(cells[2].getAttribute('fill-opacity'))).toBeCloseTo(1, 2)
    expect(cells[1].classList.contains('d1-palette--red')).toBe(true)
    expect(cells[1].classList.contains('d1-chartSeriesHeatmap__cell--focus')).toBe(true)
    expect(labels.length).toBe(3)
  })

  it('uses half of each axis for a single cell before subtracting the gap', () => {
    const { container: root } = mountHeatmap({
      width: 200,
      height: 100,
      resolution: 1,
      cellGap: 2,
      data: [{ x: 1, y: 1, value: 5 }]
    })

    const cell = root.querySelector('rect.d1-chartSeriesHeatmap__cell')
    expect(cell?.getAttribute('width')).toBe('98')
    expect(cell?.getAttribute('height')).toBe('48')
  })
})

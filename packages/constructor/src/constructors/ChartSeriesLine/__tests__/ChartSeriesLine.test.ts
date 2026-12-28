// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesLineDesign } from '../ChartSeriesLineDesign'
import type { ChartSeriesLineProps } from '../props'
import type { ChartSeriesLineClasses, ChartSeriesLineComponents, ChartSeriesLineExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartSeriesLine (Integration)', () => {
  it('renders SVG path, points, labels, and empty placeholder reactively', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartSeriesLineProps>({
      name: 'sales',
      width: 300,
      height: 150,
      resolution: 1,
      minX: 0,
      maxX: 10,
      minY: 0,
      maxY: 100,
      paletteGradient: ['blue', 'red'],
      focusIndex: 1,
      data: [
        { x: 0, y: 10 },
        { x: 5, y: 90 },
        { x: 10, y: 40 }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartSeriesLineDesign<
          ChartSeriesLineComponents,
          ChartSeriesLineExpose,
          ChartSeriesLineClasses,
          ChartSeriesLineProps
        >('d1.chartSeriesLine', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesLine': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelectorAll('linearGradient')).toHaveLength(2)
    expect(host.querySelector('.d1-chartSeriesLine__path')).not.toBeNull()
    expect(host.querySelector('.d1-chartSeriesLine__area')).not.toBeNull()
    expect(host.querySelectorAll('circle')).toHaveLength(3)
    expect(host.querySelectorAll('.d1-chartSeriesLine__point--focus')).toHaveLength(1)
    expect(host.querySelectorAll('[data-chart-label="true"]')).toHaveLength(3)

    props.showLine = false
    props.areaStyle = 'none'
    await nextTick()
    expect(host.querySelector('.d1-chartSeriesLine__path')).toBeNull()
    expect(host.querySelector('.d1-chartSeriesLine__area')).toBeNull()
    expect(host.querySelectorAll('circle')).toHaveLength(3)

    props.data = []
    await nextTick()
    expect(host.querySelectorAll('rect.d1-chartSeriesLine__empty')).toHaveLength(2)
  })
})

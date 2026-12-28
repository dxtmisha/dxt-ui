// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesScatterDesign } from '../ChartSeriesScatterDesign'
import type { ChartSeriesScatterProps } from '../props'
import type {
  ChartSeriesScatterClasses,
  ChartSeriesScatterComponents,
  ChartSeriesScatterExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartSeriesScatter (Integration)', () => {
  it('renders scatter markers, shapes, bubble diameters, focus state, and labels', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartSeriesScatterProps>({
      name: 'sales',
      label: 'Sales vs Margin',
      palette: 'emerald',
      shape: 'circle',
      labelVisibility: 'all',
      minPointSize: 12,
      maxPointSize: 28,
      data: [
        { x: 10, y: 20, size: 10 },
        { x: 50, y: 80, size: 50 }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartSeriesScatterDesign<
          ChartSeriesScatterComponents,
          ChartSeriesScatterExpose,
          ChartSeriesScatterClasses,
          ChartSeriesScatterProps
        >('d1.chartSeriesScatter', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesScatter': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const points = host.querySelectorAll('.d1-chartSeriesScatter__point')
    expect(points).toHaveLength(2)
    expect((points[0] as HTMLElement).style.getPropertyValue('--d1-chartSeriesScatter-sys-size')).toBe('12px')
    expect((points[1] as HTMLElement).style.getPropertyValue('--d1-chartSeriesScatter-sys-size')).toBe('28px')
    expect(host.querySelectorAll('.d1-chartSeriesScatter__marker circle')).toHaveLength(2)
    expect(host.querySelectorAll('.d1-chartSeriesScatter__label')).toHaveLength(2)

    props.shape = 'square'
    props.focusIndex = 1
    await nextTick()
    expect(host.querySelectorAll('.d1-chartSeriesScatter__marker rect')).toHaveLength(2)
    expect(host.querySelectorAll('.d1-chartSeriesScatter__point')[1].classList.contains('d1-chartSeriesScatter--focus')).toBe(true)

    props.shape = 'triangle'
    await nextTick()
    expect(host.querySelectorAll('.d1-chartSeriesScatter__marker polygon')).toHaveLength(2)
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesBarDesign } from '../ChartSeriesBarDesign'
import type { ChartSeriesBarProps } from '../props'
import type { ChartSeriesBarClasses, ChartSeriesBarComponents, ChartSeriesBarExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartSeriesBar (Integration)', () => {
  it('renders bars, focus modifier, stacked polygons, and value labels', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartSeriesBarProps>({
      name: 'sales-bar',
      width: 300,
      height: 150,
      factor: 1,
      minValueX: 0,
      maxValueX: 4,
      minValueY: 0,
      maxValueY: 100,
      isStacked: true,
      focusIndex: 0,
      data: [
        { x: 1, y: 20 },
        { x: 2, y: 80 },
        { x: 3, y: 50 }
      ]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartSeriesBarDesign<
          ChartSeriesBarComponents,
          ChartSeriesBarExpose,
          ChartSeriesBarClasses,
          ChartSeriesBarProps
        >('d1.chartSeriesBar', props, {
          classes: computed<ConstrClasses>(() => ({
            main: {
              'd1-chartSeriesBar': true,
              'd1-chartSeriesBar--isStacked': Boolean(props.isStacked)
            }
          }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelectorAll('rect.d1-chartSeriesBar__item')).toHaveLength(3)
    expect(host.querySelectorAll('.d1-chartSeriesBar__item--focus')).toHaveLength(1)
    expect(host.querySelectorAll('polygon.d1-chartSeriesBar__stackedItem')).toHaveLength(2)
    expect(host.querySelectorAll('[data-chart-label="true"]')).toHaveLength(3)
  })
})

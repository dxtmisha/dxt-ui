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

describe('ChartSeriesBarDesign', () => {
  it('omits viewBox and preserveAspectRatio to preserve 1:1 CSS pixel corner rounding regardless of dimensions', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartSeriesBarProps>({
      name: 'bars',
      data: [{ x: 1, y: 20 }, { x: 2, y: 60 }]
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartSeriesBarDesign<
          ChartSeriesBarComponents,
          ChartSeriesBarExpose,
          ChartSeriesBarClasses,
          ChartSeriesBarProps
        >('d1.chartSeriesBar', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesBar': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const svg = host.querySelector('svg') as SVGSVGElement
    expect(svg.hasAttribute('viewBox')).toBe(false)
    expect(svg.hasAttribute('preserveAspectRatio')).toBe(false)

    props.width = 200
    props.height = 100
    await nextTick()
    expect(svg.hasAttribute('viewBox')).toBe(false)
    expect(svg.hasAttribute('preserveAspectRatio')).toBe(false)
  })
})

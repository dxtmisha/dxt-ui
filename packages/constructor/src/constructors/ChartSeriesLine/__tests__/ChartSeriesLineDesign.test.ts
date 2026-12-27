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

describe('ChartSeriesLineDesign', () => {
  it('omits viewBox and uses percent circle coordinates when dimensions are omitted', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartSeriesLineProps>({
      minX: 0,
      maxX: 10,
      minY: 0,
      maxY: 100,
      paddingX: 0,
      paddingY: 0,
      paddingTop: 0,
      data: [{ x: 0, y: 0 }, { x: 10, y: 100 }]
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

    const svgs = host.querySelectorAll('svg')
    const firstCircle = host.querySelector('circle')
    expect(svgs[0].hasAttribute('viewBox')).toBe(false)
    expect(svgs[1].hasAttribute('viewBox')).toBe(false)
    expect(firstCircle?.getAttribute('cx')).toBe('0%')

    props.width = 200
    props.height = 100
    props.paletteGradient = ['blue', 'teal']
    await nextTick()
    expect(svgs[0].getAttribute('viewBox')).toBe('0 0 200 100')
    expect(svgs[1].hasAttribute('viewBox')).toBe(false)
    expect(host.querySelector('circle')?.getAttribute('cx')).toBe('0%')
    expect(host.querySelector('path[fill="none"]')?.getAttribute('style')).toMatch(/stroke:\s*url\("?#/)
    const gradients = host.querySelectorAll('linearGradient')
    expect(gradients[1]?.classList.contains('d1-chartSeriesLine__gradient--palette')).toBe(true)

    props.data = []
    await nextTick()
    expect(host.querySelector('linearGradient')?.classList.contains('d1-chartSeriesLine__gradient--empty')).toBe(true)
  })
})

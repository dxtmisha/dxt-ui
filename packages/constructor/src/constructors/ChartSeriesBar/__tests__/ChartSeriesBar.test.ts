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
  it('renders bars, focus modifier, connector rects, and value labels', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartSeriesBarProps>({
      name: 'sales-bar',
      width: 300,
      height: 150,
      resolution: 1,
      minX: 0,
      maxX: 4,
      minY: 0,
      maxY: 100,
      showConnectors: true,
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
              'd1-chartSeriesBar--showConnectors': Boolean(props.showConnectors)
            }
          }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const svg = host.querySelector('svg')
    expect(svg?.hasAttribute('viewBox')).toBe(false)
    expect(host.querySelectorAll('rect.d1-chartSeriesBar__item')).toHaveLength(3)
    expect(host.querySelectorAll('.d1-chartSeriesBar__item--focus')).toHaveLength(1)
    expect(host.querySelectorAll('rect.d1-chartSeriesBar__connector')).toHaveLength(2)
    expect(host.querySelectorAll('[data-chart-label="true"]')).toHaveLength(3)
    expect(host.querySelector('linearGradient')).toBeNull()

    props.barStyle = 'gradient'
    await nextTick()
    const gradient = host.querySelector('linearGradient')
    expect(gradient).not.toBeNull()
    expect(host.querySelector('rect.d1-chartSeriesBar__item')?.getAttribute('fill')).toBe(`url(#${gradient?.id})`)

    props.barStyle = 'filled'
    await nextTick()
    expect(host.querySelector('linearGradient')).toBeNull()
    expect(host.querySelector('rect.d1-chartSeriesBar__item')?.getAttribute('fill')).toBeNull()

    props.showTrack = true
    props.data = [
      { x: 1, y: 20, palette: 'emerald' },
      { x: 2, y: null },
      { x: 3, y: 80, palette: 'rose' }
    ]
    await nextTick()

    const bars = host.querySelectorAll('rect.d1-chartSeriesBar__item')
    expect(bars).toHaveLength(2)
    expect(host.querySelectorAll('rect.d1-chartSeriesBar__track')).toHaveLength(2)
    expect(bars[0].classList.contains('d1-palette--emerald')).toBe(true)
    expect(bars[1].classList.contains('d1-palette--rose')).toBe(true)
  })
})

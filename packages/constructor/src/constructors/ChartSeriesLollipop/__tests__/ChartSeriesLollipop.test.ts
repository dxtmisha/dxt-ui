// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesLollipopDesign } from '../ChartSeriesLollipopDesign'
import type { ChartSeriesLollipopProps } from '../props'
import type {
  ChartSeriesLollipopClasses,
  ChartSeriesLollipopComponents,
  ChartSeriesLollipopExpose
} from '../types'

let container: HTMLDivElement | undefined
let activeApp: ReturnType<typeof createApp> | undefined

function mountLollipop(initialProps: ChartSeriesLollipopProps) {
  const props = reactive<ChartSeriesLollipopProps>({ ...initialProps })

  container = document.createElement('div')
  document.body.appendChild(container)

  activeApp = createApp(defineComponent({
    setup() {
      const design = new ChartSeriesLollipopDesign<
        ChartSeriesLollipopComponents,
        ChartSeriesLollipopExpose,
        ChartSeriesLollipopClasses,
        ChartSeriesLollipopProps
      >('d1.chartSeriesLollipop', props, {
        classes: computed<ConstrClasses>(() => ({
          main: { 'd1-chartSeriesLollipop': true }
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

describe('ChartSeriesLollipop', () => {
  it('renders single-endpoint lollipops and two-endpoint dumbbells with trimmed stems, backdrops, and per-point palette', () => {
    const { container: root } = mountLollipop({
      name: 'lollipop-test',
      width: 400,
      height: 200,
      minY: 0,
      maxY: 100,
      pointSize: 16,
      focusIndex: 1,
      data: [
        { x: 0, y: 40 },
        { x: 1, y: [25, 80], palette: 'green' },
        { x: 2, y: null }
      ]
    })

    const stems = root.querySelectorAll('line.d1-chartSeriesLollipop__stem')
    const points = root.querySelectorAll('.d1-chartSeriesLollipop__point')
    const startPoints = root.querySelectorAll('.d1-chartSeriesLollipop__point--start')
    const backdrops = root.querySelectorAll('.d1-chartSeriesLollipop__marker--backdrop')
    const labels = root.querySelectorAll<HTMLElement>('.d1-chartSeriesLollipop__label')

    expect(stems.length).toBe(2)
    expect(points.length).toBe(3)
    expect(startPoints.length).toBe(1)
    expect(backdrops.length).toBe(3)
    expect(stems[1].classList.contains('d1-palette--green')).toBe(true)
    expect(stems[1].classList.contains('d1-chartSeriesLollipop__stem--focus')).toBe(true)

    // Marker radius for pointSize=16 is 16 * (9 / 24) = 6 viewBox units at resolution=1
    // Scalar y=40 (rawY1=200, rawY2=120) trims only endpoint -> y1=200, y2=126
    expect(Number(stems[0].getAttribute('y1'))).toBeCloseTo(200, 4)
    expect(Number(stems[0].getAttribute('y2'))).toBeCloseTo(126, 4)

    // Dumbbell y=[25, 80] (rawY1=150, rawY2=40) trims both ends -> y1=144, y2=46
    expect(Number(stems[1].getAttribute('y1'))).toBeCloseTo(144, 4)
    expect(Number(stems[1].getAttribute('y2'))).toBeCloseTo(46, 4)

    // Labels carry marker size CSS variable for clearance above circles
    expect(labels[0].style.getPropertyValue('--d1-chartSeriesLollipop-sys-size')).toBe('16px')
    expect(labels[0].classList.contains('d1-chartSeriesLollipop__label--negative')).toBe(false)
  })

  it('omits degenerate stems shorter than marker radii and flags negative vertical labels', () => {
    const { container: root } = mountLollipop({
      name: 'lollipop-negative',
      width: 400,
      height: 200,
      minY: -50,
      maxY: 50,
      pointSize: 12,
      data: [
        { x: 0, y: -35 },
        { x: 1, y: 0 },
        { x: 2, y: [20, 22] }
      ]
    })

    const stems = root.querySelectorAll('line.d1-chartSeriesLollipop__stem')
    const labels = root.querySelectorAll<HTMLElement>('.d1-chartSeriesLollipop__label')

    // Only y=-35 has a stem longer than marker radii; y=0 (distance=0) and y=[20, 22] (distance=4 <= 9) omit stems
    expect(stems.length).toBe(1)
    expect(labels[0].classList.contains('d1-chartSeriesLollipop__label--negative')).toBe(true)
    expect(labels[1].classList.contains('d1-chartSeriesLollipop__label--negative')).toBe(false)
  })
})

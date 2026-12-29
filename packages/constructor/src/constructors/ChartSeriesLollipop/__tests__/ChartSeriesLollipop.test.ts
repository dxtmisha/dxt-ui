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
  it('renders single-endpoint lollipops and two-endpoint dumbbells with per-point palette', () => {
    const { container: root } = mountLollipop({
      name: 'lollipop-test',
      width: 400,
      height: 200,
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

    expect(stems.length).toBe(2)
    expect(points.length).toBe(3)
    expect(startPoints.length).toBe(1)
    expect(stems[1].classList.contains('d1-palette--green')).toBe(true)
    expect(stems[1].classList.contains('d1-chartSeriesLollipop__stem--focus')).toBe(true)
  })
})

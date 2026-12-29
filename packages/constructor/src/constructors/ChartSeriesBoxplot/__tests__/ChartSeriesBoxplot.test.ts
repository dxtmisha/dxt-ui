// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesBoxplotDesign } from '../ChartSeriesBoxplotDesign'
import type { ChartSeriesBoxplotProps } from '../props'
import type {
  ChartSeriesBoxplotClasses,
  ChartSeriesBoxplotComponents,
  ChartSeriesBoxplotExpose
} from '../types'

let container: HTMLDivElement | undefined
let activeApp: ReturnType<typeof createApp> | undefined

function mountBoxplot(initialProps: ChartSeriesBoxplotProps) {
  const props = reactive<ChartSeriesBoxplotProps>({ ...initialProps })

  container = document.createElement('div')
  document.body.appendChild(container)

  activeApp = createApp(defineComponent({
    setup() {
      const design = new ChartSeriesBoxplotDesign<
        ChartSeriesBoxplotComponents,
        ChartSeriesBoxplotExpose,
        ChartSeriesBoxplotClasses,
        ChartSeriesBoxplotProps
      >('d1.chartSeriesBoxplot', props, {
        classes: computed<ConstrClasses>(() => ({
          main: { 'd1-chartSeriesBoxplot': true }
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

describe('ChartSeriesBoxplot', () => {
  it('renders whiskers, caps, IQR box, median, and toggleable outliers', async () => {
    const { container: root, props } = mountBoxplot({
      name: 'latency',
      width: 400,
      height: 200,
      showOutliers: true,
      focusIndex: 0,
      data: [
        { x: 0, min: 10, q1: 25, median: 45, q3: 65, max: 85, outliers: [5, 98] },
        { x: 1, min: 15, q1: 30, median: 50, q3: 70, max: 90, palette: 'purple' },
        { x: 2, y: null }
      ]
    })

    expect(root.querySelectorAll('g.d1-chartSeriesBoxplot__item').length).toBe(2)
    expect(root.querySelectorAll('rect.d1-chartSeriesBoxplot__box').length).toBe(2)
    expect(root.querySelectorAll('line.d1-chartSeriesBoxplot__median').length).toBe(2)
    expect(root.querySelectorAll('line.d1-chartSeriesBoxplot__whisker').length).toBe(4)
    expect(root.querySelectorAll('circle.d1-chartSeriesBoxplot__outlier').length).toBe(2)
    expect(root.querySelectorAll('g.d1-chartSeriesBoxplot__item')[1].classList.contains('d1-palette--purple')).toBe(true)

    props.showOutliers = false
    await nextTick()

    expect(root.querySelectorAll('circle.d1-chartSeriesBoxplot__outlier').length).toBe(0)
  })
})

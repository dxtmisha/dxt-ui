// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesRangeDesign } from '../ChartSeriesRangeDesign'
import type { ChartSeriesRangeProps } from '../props'
import type {
  ChartSeriesRangeClasses,
  ChartSeriesRangeComponents,
  ChartSeriesRangeExpose
} from '../types'

let container: HTMLDivElement | undefined
let activeApp: ReturnType<typeof createApp> | undefined

function mountRange(initialProps: ChartSeriesRangeProps) {
  const props = reactive<ChartSeriesRangeProps>({ ...initialProps })

  container = document.createElement('div')
  document.body.appendChild(container)

  activeApp = createApp(defineComponent({
    setup() {
      const design = new ChartSeriesRangeDesign<
        ChartSeriesRangeComponents,
        ChartSeriesRangeExpose,
        ChartSeriesRangeClasses,
        ChartSeriesRangeProps
      >('d1.chartSeriesRange', props, {
        classes: computed<ConstrClasses>(() => ({
          main: { 'd1-chartSeriesRange': true }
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

describe('ChartSeriesRange', () => {
  it('renders closed range area path and optional boundary lines', () => {
    const { container: root } = mountRange({
      name: 'band',
      width: 400,
      height: 200,
      showBoundaries: true,
      data: [
        { x: 0, y: [20, 40] },
        { x: 1, y: [30, 60] },
        { x: 2, y: [25, 55] }
      ]
    })

    const area = root.querySelector('.d1-chartSeriesRange__area')
    const boundaries = root.querySelectorAll('.d1-chartSeriesRange__boundary')

    expect(area).not.toBeNull()
    expect(area?.getAttribute('d')).toContain('Z')
    expect(boundaries.length).toBe(2)
  })

  it('splits range band on null gaps and connects them when connectNulls is true', async () => {
    const { container: root, props } = mountRange({
      name: 'band-gaps',
      width: 400,
      height: 200,
      connectNulls: false,
      data: [
        { x: 0, y: [10, 20] },
        { x: 1, y: [15, 30] },
        { x: 2, y: null },
        { x: 3, y: [25, 45] },
        { x: 4, y: [30, 50] }
      ]
    })

    const splitPath = root.querySelector('.d1-chartSeriesRange__area')?.getAttribute('d') ?? ''
    expect(splitPath.split('Z').length - 1).toBe(2)

    props.connectNulls = true
    await nextTick()

    const connectedPath = root.querySelector('.d1-chartSeriesRange__area')?.getAttribute('d') ?? ''
    expect(connectedPath.split('Z').length - 1).toBe(1)
  })

  it('renders gradient defs when areaStyle is gradient', () => {
    const { container: root } = mountRange({
      name: 'band-gradient',
      width: 400,
      height: 200,
      areaStyle: 'gradient',
      data: [
        { x: 0, y: [10, 30] },
        { x: 1, y: [20, 50] }
      ]
    })

    const gradient = root.querySelector('linearGradient.d1-chartSeriesRange__gradient')
    const area = root.querySelector('.d1-chartSeriesRange__area')

    expect(gradient).not.toBeNull()
    expect(area?.getAttribute('fill')).toContain('url(#')
  })
})

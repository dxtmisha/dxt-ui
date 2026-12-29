// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartRadarSimpleDesign } from '../ChartRadarSimpleDesign'
import type { ChartRadarSimpleProps } from '../props'
import type {
  ChartRadarSimpleClasses,
  ChartRadarSimpleComponents,
  ChartRadarSimpleExpose
} from '../types'

let container: HTMLDivElement | undefined
let activeApp: ReturnType<typeof createApp> | undefined

function mountRadar(initialProps: ChartRadarSimpleProps, onSelect = vi.fn()) {
  const props = reactive<ChartRadarSimpleProps>({ ...initialProps })

  container = document.createElement('div')
  document.body.appendChild(container)

  activeApp = createApp(defineComponent({
    setup() {
      const design = new ChartRadarSimpleDesign<
        ChartRadarSimpleComponents,
        ChartRadarSimpleExpose,
        ChartRadarSimpleClasses,
        ChartRadarSimpleProps
      >('d1.chartRadarSimple', props, {
        emits: (event: string, ...args: unknown[]) => {
          if (event === 'select') {
            onSelect(...args)
          }
        },
        classes: computed<ConstrClasses>(() => ({
          main: { 'd1-chartRadarSimple': true }
        }))
      })

      return design.render()
    }
  }))

  activeApp.mount(container)

  return { container, props, onSelect }
}

afterEach(() => {
  activeApp?.unmount()
  activeApp = undefined
  container?.remove()
  container = undefined
})

describe('ChartRadarSimple', () => {
  it('renders polygon web grid, spokes, axis labels, multi-series polygons, and interactive legend', () => {
    const { container: root, onSelect } = mountRadar({
      levels: 4,
      axes: [
        { label: 'Speed' },
        { label: 'Quality' },
        { label: 'UX' },
        { label: 'Security' },
        { label: 'Scale' }
      ],
      data: [
        { name: 'current', label: 'Current', values: [80, 90, 75, 85, 70], palette: 'indigo' },
        { name: 'target', label: 'Target', values: [95, 95, 90, 92, 88], palette: 'teal' }
      ]
    })

    expect(root.querySelectorAll('polygon.d1-chartRadarSimple__grid').length).toBe(4)
    expect(root.querySelectorAll('line.d1-chartRadarSimple__spoke').length).toBe(5)
    expect(root.querySelectorAll('text.d1-chartRadarSimple__axisLabel').length).toBe(5)
    expect(root.querySelectorAll('g.d1-chartRadarSimple__series').length).toBe(2)
    expect(root.querySelectorAll('circle.d1-chartRadarSimple__point').length).toBe(10)

    const legendButtons = root.querySelectorAll<HTMLButtonElement>('button.d1-chartRadarSimple__legendItem')
    expect(legendButtons.length).toBe(2)

    legendButtons[1].click()
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect.mock.calls[0][0].name).toBe('target')
  })

  it('renders empty state when axes count is fewer than 3', () => {
    const { container: root } = mountRadar({
      axes: [{ label: 'A' }, { label: 'B' }],
      data: [{ name: 's1', values: [10, 20] }],
      textNoData: 'Need at least 3 axes'
    })

    expect(root.querySelector('.d1-chartRadarSimple__empty')).not.toBeNull()
    expect(root.querySelector('.d1-chartRadarSimple__emptyLabel')?.textContent).toBe('Need at least 3 axes')
  })
})

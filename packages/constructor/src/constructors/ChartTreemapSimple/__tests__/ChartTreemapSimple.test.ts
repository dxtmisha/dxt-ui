// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartTreemapSimpleDesign } from '../ChartTreemapSimpleDesign'
import type { ChartTreemapSimpleProps } from '../props'
import type {
  ChartTreemapSimpleClasses,
  ChartTreemapSimpleComponents,
  ChartTreemapSimpleExpose
} from '../types'

let container: HTMLDivElement | undefined
let activeApp: ReturnType<typeof createApp> | undefined

function mountTreemap(initialProps: ChartTreemapSimpleProps, onSelect = vi.fn()) {
  const props = reactive<ChartTreemapSimpleProps>({ ...initialProps })

  container = document.createElement('div')
  document.body.appendChild(container)

  activeApp = createApp(defineComponent({
    setup() {
      const design = new ChartTreemapSimpleDesign<
        ChartTreemapSimpleComponents,
        ChartTreemapSimpleExpose,
        ChartTreemapSimpleClasses,
        ChartTreemapSimpleProps
      >('d1.chartTreemapSimple', props, {
        emits: (event: string, ...args: unknown[]) => {
          if (event === 'select') {
            onSelect(...args)
          }
        },
        classes: computed<ConstrClasses>(() => ({
          main: { 'd1-chartTreemapSimple': true }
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

describe('ChartTreemapSimple', () => {
  it('computes squarified tiles sorted by value and emits select on click', () => {
    const { container: root, onSelect } = mountTreemap({
      data: [
        { label: 'Storage', value: 120, palette: 'teal' },
        { label: 'Compute', value: 400, palette: 'indigo' },
        { label: 'Network', value: 80, palette: 'amber' },
        { label: 'Ignored', value: 0 }
      ]
    })

    const tiles = root.querySelectorAll<HTMLButtonElement>('button.d1-chartTreemapSimple__tile')

    expect(tiles.length).toBe(3)
    expect(tiles[0].querySelector('.d1-chartTreemapSimple__tileLabel')?.textContent).toBe('Compute')
    expect(tiles[0].classList.contains('d1-palette--indigo')).toBe(true)

    tiles[1].click()
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect.mock.calls[0][0].label).toBe('Storage')
  })

  it('renders empty state when data has no positive values', () => {
    const { container: root } = mountTreemap({
      data: [],
      textNoData: 'Empty treemap'
    })

    expect(root.querySelector('.d1-chartTreemapSimple__empty')).not.toBeNull()
    expect(root.querySelector('.d1-chartTreemapSimple__emptyLabel')?.textContent).toBe('Empty treemap')
  })
})

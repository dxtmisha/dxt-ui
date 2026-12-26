// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ChartGridDesign } from '../ChartGridDesign'
import type { ChartGridProps } from '../props'
import type { ChartGridClasses, ChartGridComponents, ChartGridExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartGrid (Integration)', () => {
  it('renders standalone SVG grid lines and updates reactively', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartGridProps>({
      width: 200,
      height: 100,
      factor: 1,
      lineX: 3,
      lineY: 2,
      dasharray: false,
      directionLineLower: true
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new ChartGridDesign<
          ChartGridComponents,
          ChartGridExpose,
          ChartGridClasses,
          ChartGridProps
        >('d1.chartGrid', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartGrid': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('.d1-chartGrid') as HTMLDivElement
    expect(root).not.toBeNull()
    expect(root.getAttribute('aria-hidden')).toBe('true')
    expect(root.classList.contains('d1-chartGrid--directionLineLower')).toBe(true)
    expect(root.classList.contains('d1-chartGrid--dasharray')).toBe(false)
    expect(host.querySelectorAll('line')).toHaveLength(5)

    props.dasharray = true
    props.directionLine = 'y'
    await nextTick()

    expect(root.classList.contains('d1-chartGrid--dasharray')).toBe(true)
    expect(host.querySelectorAll('line')).toHaveLength(2)
  })
})

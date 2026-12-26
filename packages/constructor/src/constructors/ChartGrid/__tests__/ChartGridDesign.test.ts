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

describe('ChartGridDesign', () => {
  it('exposes elementHtml, initializes classes, omits viewBox when dimensions are zero, and drops hardcoded stroke-linecap', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<ChartGridProps>({
      tickCountX: 2,
      tickCountY: 2,
      lineStyle: 'solid'
    })

    let exposedElement: HTMLDivElement | undefined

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

        const expose = design.expose()

        return () => {
          exposedElement = expose.elementHtml?.value
          return design.render()()
        }
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('.d1-chartGrid') as HTMLDivElement
    const svg = host.querySelector('.d1-chartGrid__svg') as SVGSVGElement
    const firstLine = host.querySelector('.d1-chartGrid__line') as SVGLineElement

    expect(root).not.toBeNull()
    expect(exposedElement).toBe(root)
    expect(svg).not.toBeNull()
    expect(svg.hasAttribute('viewBox')).toBe(false)
    expect(firstLine.hasAttribute('stroke-linecap')).toBe(false)
    expect(firstLine.getAttribute('stroke-width')).toBe('1')

    props.width = 400
    props.height = 200
    props.resolution = 2
    await nextTick()

    expect(svg.getAttribute('viewBox')).toBe('0 0 200 100')
    expect(host.querySelector('.d1-chartGrid__line')?.getAttribute('stroke-width')).toBe('0.5')
  })

  it('merges external attributes onto the root element via mergeProps', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const app = createApp(defineComponent({
      inheritAttrs: false,
      setup() {
        const design = new ChartGridDesign<
          ChartGridComponents,
          ChartGridExpose,
          ChartGridClasses,
          ChartGridProps
        >('d1.chartGrid', { tickCountX: 2 }, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartGrid': true } }))
        })

        return design.render()
      }
    }), {
      'class': 'custom-grid',
      'data-testid': 'merged-grid'
    })

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('[data-testid="merged-grid"]') as HTMLDivElement

    expect(root).not.toBeNull()
    expect(root.classList.contains('d1-chartGrid')).toBe(true)
    expect(root.classList.contains('custom-grid')).toBe(true)
    expect(root.getAttribute('aria-hidden')).toBe('true')
  })
})

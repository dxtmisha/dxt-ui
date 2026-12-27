// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ChartSeriesLineInclude } from '../ChartSeriesLineInclude'
import type { ChartSeriesLineComponentInclude, ChartSeriesLinePropsInclude } from '../basicTypes'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartSeriesLineInclude', () => {
  it('checks registration status and renders line series item with paletteGradient', () => {
    const props = reactive<ChartSeriesLinePropsInclude>({})
    const naming = new DesignName('d1.chart')
    const MockLine = defineComponent({
      props: ['name', 'pointVisibility', 'paletteGradient'],
      setup(lineProps) {
        return () => h('div', {
          'class': 'mock-line',
          'data-name': lineProps.name,
          'data-point-visibility': lineProps.pointVisibility,
          'data-gradient': Array.isArray(lineProps.paletteGradient) ? lineProps.paletteGradient.join(',') : ''
        })
      }
    })
    const components = new DesignComponents<ChartSeriesLineComponentInclude, ChartSeriesLinePropsInclude>({
      chartSeriesLine: MockLine
    })
    const include = new ChartSeriesLineInclude(props, naming, components)

    expect(include.is).toBe(true)

    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const app = createApp(defineComponent({
      setup() {
        return () => h('div', [
          include.renderItem(
            {
              name: 'trend',
              label: 'Trend',
              type: 'line',
              resolvedType: 'line',
              paletteGradient: ['blue', 'teal'],
              data: [],
              coordinates: []
            },
            undefined,
            { pointVisibility: 'start' }
          )
        ])
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())

    expect(host.querySelector('.mock-line')?.getAttribute('data-name')).toBe('trend')
    expect(host.querySelector('.mock-line')?.getAttribute('data-point-visibility')).toBe('start')
    expect(host.querySelector('.mock-line')?.getAttribute('data-gradient')).toBe('blue,teal')
  })
})

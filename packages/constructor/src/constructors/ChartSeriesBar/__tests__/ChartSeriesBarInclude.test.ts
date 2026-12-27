// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ChartSeriesBarInclude } from '../ChartSeriesBarInclude'
import type { ChartSeriesBarComponentInclude, ChartSeriesBarPropsInclude } from '../basicTypes'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartSeriesBarInclude', () => {
  it('checks registration status and renders series item with defaults', () => {
    const props = reactive<ChartSeriesBarPropsInclude>({})
    const naming = new DesignName('d1.chart')
    const MockBar = defineComponent({
      props: ['name', 'labelVisibility'],
      setup(barProps) {
        return () => h('div', {
          'class': 'mock-bar',
          'data-name': barProps.name,
          'data-label-visibility': barProps.labelVisibility
        })
      }
    })
    const components = new DesignComponents<ChartSeriesBarComponentInclude, ChartSeriesBarPropsInclude>({
      chartSeriesBar: MockBar
    })
    const include = new ChartSeriesBarInclude(props, naming, components)

    expect(include.is).toBe(true)

    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const app = createApp(defineComponent({
      setup() {
        return () => h('div', [
          include.renderItem(
            {
              name: 'sales',
              label: 'Sales',
              type: 'bar',
              resolvedType: 'bar',
              data: [],
              coordinates: []
            },
            undefined,
            { labelVisibility: 'edge' }
          )
        ])
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())

    expect(host.querySelector('.mock-bar')?.getAttribute('data-name')).toBe('sales')
    expect(host.querySelector('.mock-bar')?.getAttribute('data-label-visibility')).toBe('edge')
  })
})

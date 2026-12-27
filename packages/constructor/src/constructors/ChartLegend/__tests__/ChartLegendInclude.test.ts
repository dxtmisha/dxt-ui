// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ChartLegendInclude } from '../ChartLegendInclude'
import type { ChartLegendComponentInclude, ChartLegendPropsInclude } from '../basicTypes'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartLegendInclude', () => {
  it('checks registration status and forwards chartLegendAttrs', () => {
    const props = reactive<ChartLegendPropsInclude>({
      chartLegendAttrs: { ariaLabel: 'Custom legend' }
    })
    const naming = new DesignName('d1.chart')
    const missingInclude = new ChartLegendInclude(props, naming)

    expect(missingInclude.is).toBe(false)
    expect(missingInclude.render()).toEqual([])

    const MockLegend = defineComponent({
      props: ['ariaLabel'],
      setup(legendProps) {
        return () => h('ul', { 'class': 'mock-legend', 'aria-label': legendProps.ariaLabel })
      }
    })
    const components = new DesignComponents<ChartLegendComponentInclude, ChartLegendPropsInclude>({
      chartLegend: MockLegend
    })
    const include = new ChartLegendInclude(props, naming, components)

    expect(include.is).toBe(true)

    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const app = createApp(defineComponent({
      setup() {
        return () => h('div', include.render())
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())

    expect(host.querySelector('.mock-legend')?.getAttribute('aria-label')).toBe('Custom legend')
  })
})

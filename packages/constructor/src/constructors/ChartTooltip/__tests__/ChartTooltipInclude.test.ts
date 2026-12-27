// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ChartTooltipInclude } from '../ChartTooltipInclude'
import type { ChartTooltipComponentInclude, ChartTooltipPropsInclude } from '../basicTypes'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartTooltipInclude', () => {
  it('checks registration status and renders with chartTooltipAttrs', () => {
    const props = reactive<ChartTooltipPropsInclude>({
      chartTooltipAttrs: { direction: 'y' }
    })
    const naming = new DesignName('d1.chart')
    const missingInclude = new ChartTooltipInclude(props, naming)

    expect(missingInclude.is).toBe(false)
    expect(missingInclude.render()).toEqual([])

    const MockTooltip = defineComponent({
      props: ['direction'],
      setup(tooltipProps) {
        return () => h('div', { 'class': 'mock-tooltip', 'data-direction': tooltipProps.direction })
      }
    })
    const components = new DesignComponents<ChartTooltipComponentInclude, ChartTooltipPropsInclude>({
      chartTooltip: MockTooltip
    })
    const include = new ChartTooltipInclude(props, naming, components)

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

    expect(host.querySelector('.mock-tooltip')?.getAttribute('data-direction')).toBe('y')
  })
})

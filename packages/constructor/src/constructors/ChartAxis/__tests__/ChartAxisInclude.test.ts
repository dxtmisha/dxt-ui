// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ChartAxisInclude } from '../ChartAxisInclude'
import type { ChartAxisComponentInclude, ChartAxisPropsInclude } from '../basicTypes'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartAxisInclude', () => {
  it('checks registration status and merges extra and attrs', () => {
    const props = reactive<ChartAxisPropsInclude>({
      chartAxisAttrs: { axis: 'y' }
    })
    const naming = new DesignName('d1.chart')
    const missingInclude = new ChartAxisInclude(props, naming)

    expect(missingInclude.is).toBe(false)
    expect(missingInclude.render()).toEqual([])

    const MockAxis = defineComponent({
      props: ['axis'],
      setup(axisProps) {
        return () => h('div', { 'class': 'mock-axis', 'data-axis': axisProps.axis })
      }
    })
    const components = new DesignComponents<ChartAxisComponentInclude, ChartAxisPropsInclude>({
      chartAxis: MockAxis
    })
    const include = new ChartAxisInclude(props, naming, components)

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

    expect(host.querySelector('.mock-axis')?.getAttribute('data-axis')).toBe('y')
  })
})

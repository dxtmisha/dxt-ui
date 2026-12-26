// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { ChartGridInclude } from '../ChartGridInclude'
import type { ChartGridPropsInclude } from '../basicTypes'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('ChartGridInclude', () => {
  it('returns false when chartGrid component is not registered', () => {
    const naming = new DesignName('d1.chart')
    const include = new ChartGridInclude({}, naming)

    expect(include.is).toBe(false)
    expect(include.render()).toEqual([])
  })

  it('merges chartGridAttrs with extra factory when registered', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    let receivedProps: Record<string, unknown> = {}

    const MockChartGrid = defineComponent({
      name: 'MockChartGrid',
      inheritAttrs: false,
      setup(_, { attrs }) {
        receivedProps = attrs
        return () => h('div', { 'class': attrs.class, 'data-testid': 'mock-grid' })
      }
    })

    const props = reactive<ChartGridPropsInclude>({
      chartGridAttrs: {
        gridVisibility: 'x',
        tickCountX: 5
      }
    })

    const app = createApp(defineComponent({
      setup() {
        const components = new DesignComponents({ chartGrid: MockChartGrid }, props)
        const naming = new DesignName('d1.chart')
        const include = new ChartGridInclude(
          props,
          naming,
          components,
          () => ({ showBaseline: false })
        )

        return () => h('div', include.is ? include.render() : [])
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelector('[data-testid="mock-grid"]')).not.toBeNull()
    expect(receivedProps.gridVisibility).toBe('x')
    expect(receivedProps.tickCountX).toBe(5)
    expect(receivedProps.showBaseline).toBe(false)
    expect(receivedProps.class).toBe('d1-chart__chartGrid')
  })
})

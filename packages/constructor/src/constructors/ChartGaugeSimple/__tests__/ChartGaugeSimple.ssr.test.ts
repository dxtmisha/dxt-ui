// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartGaugeSimpleDesign } from '../ChartGaugeSimpleDesign'
import type { ChartGaugeSimpleProps } from '../props'
import type {
  ChartGaugeSimpleClasses,
  ChartGaugeSimpleComponents,
  ChartGaugeSimpleExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartGaugeSimple (SSR)', () => {
  it('renders gauge arcs and center KPI cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartGaugeSimpleProps>({
      value: 68,
      target: 80,
      label: 'Uptime',
      unit: '%'
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartGaugeSimpleDesign<
          ChartGaugeSimpleComponents,
          ChartGaugeSimpleExpose,
          ChartGaugeSimpleClasses,
          ChartGaugeSimpleProps
        >('d1.chartGaugeSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartGaugeSimple': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartGaugeSimple__arc')
    expect(html).toContain('d1-chartGaugeSimple__target')
    expect(html).toContain('68%')
  })

  it('defers SVG and KPI rendering during SSR when clientOnly is true', async () => {
    const props = reactive<ChartGaugeSimpleProps>({
      value: 68,
      unit: '%',
      clientOnly: true,
      ariaLabel: 'Client Only Gauge'
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartGaugeSimpleDesign<
          ChartGaugeSimpleComponents,
          ChartGaugeSimpleExpose,
          ChartGaugeSimpleClasses,
          ChartGaugeSimpleProps
        >('d1.chartGaugeSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartGaugeSimple': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('aria-label="Client Only Gauge"')
    expect(html).not.toContain('d1-chartGaugeSimple__arc')
    expect(html).not.toContain('<svg')
  })
})

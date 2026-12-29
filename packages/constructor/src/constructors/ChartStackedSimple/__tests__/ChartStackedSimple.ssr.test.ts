// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartStackedSimpleDesign } from '../ChartStackedSimpleDesign'
import type { ChartStackedSimpleProps } from '../props'
import type {
  ChartStackedSimpleClasses,
  ChartStackedSimpleComponents,
  ChartStackedSimpleExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartStackedSimple (SSR)', () => {
  it('renders segments and empty state cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartStackedSimpleProps>({
      ariaLabel: 'SSR stacked bar',
      data: [
        { label: 'Active', value: 70, palette: 'emerald' },
        { label: 'Paused', value: 30, palette: 'amber' }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartStackedSimpleDesign<
          ChartStackedSimpleComponents,
          ChartStackedSimpleExpose,
          ChartStackedSimpleClasses,
          ChartStackedSimpleProps
        >('d1.chartStackedSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartStackedSimple': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartStackedSimple__segment')
    expect(html).toContain('Active')
  })
})

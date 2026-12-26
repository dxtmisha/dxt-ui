// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartAxisDesign } from '../ChartAxisDesign'
import type { ChartAxisProps } from '../props'
import type { ChartAxisClasses, ChartAxisComponents, ChartAxisExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartAxis (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    const props = reactive<ChartAxisProps>({
      axis: 'x',
      items: [{ label: 'Tháng 1', position: '50%' }]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartAxisDesign<
          ChartAxisComponents,
          ChartAxisExpose,
          ChartAxisClasses,
          ChartAxisProps
        >('d1.chartAxis', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartAxis': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('Tháng 1')
    expect(html).toContain('d1-chartAxis--axis--x')
  })
})

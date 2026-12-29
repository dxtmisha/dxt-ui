// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartSeriesLollipopDesign } from '../ChartSeriesLollipopDesign'
import type { ChartSeriesLollipopProps } from '../props'
import type {
  ChartSeriesLollipopClasses,
  ChartSeriesLollipopComponents,
  ChartSeriesLollipopExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartSeriesLollipop (SSR)', () => {
  it('renders lollipop stems and markers cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartSeriesLollipopProps>({
      name: 'ssr-lollipop',
      width: 320,
      height: 160,
      data: [
        { x: 0, y: 30 },
        { x: 1, y: [20, 75] }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartSeriesLollipopDesign<
          ChartSeriesLollipopComponents,
          ChartSeriesLollipopExpose,
          ChartSeriesLollipopClasses,
          ChartSeriesLollipopProps
        >('d1.chartSeriesLollipop', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartSeriesLollipop': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartSeriesLollipop__stem')
    expect(html).toContain('d1-chartSeriesLollipop__point')
    expect(html).toContain('aria-hidden="true"')
  })
})

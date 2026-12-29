// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartTreemapSimpleDesign } from '../ChartTreemapSimpleDesign'
import type { ChartTreemapSimpleProps } from '../props'
import type {
  ChartTreemapSimpleClasses,
  ChartTreemapSimpleComponents,
  ChartTreemapSimpleExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartTreemapSimple (SSR)', () => {
  it('renders squarified tiles cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartTreemapSimpleProps>({
      data: [
        { label: 'Core', value: 60 },
        { label: 'Edge', value: 40 }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartTreemapSimpleDesign<
          ChartTreemapSimpleComponents,
          ChartTreemapSimpleExpose,
          ChartTreemapSimpleClasses,
          ChartTreemapSimpleProps
        >('d1.chartTreemapSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartTreemapSimple': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartTreemapSimple__tile')
    expect(html).toContain('Core')
    expect(html).toContain('Edge')
  })
})

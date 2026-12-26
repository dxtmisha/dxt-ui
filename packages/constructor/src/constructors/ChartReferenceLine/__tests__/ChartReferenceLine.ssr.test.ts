// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartReferenceLineDesign } from '../ChartReferenceLineDesign'
import type { ChartReferenceLineProps } from '../props'
import type { ChartReferenceLineClasses, ChartReferenceLineComponents, ChartReferenceLineExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartReferenceLine (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartReferenceLineProps>({
      name: 'ssr-guide',
      minValueY: 0,
      maxValueY: 100,
      data: [{ x: 0, y: 60, label: 'Target' }]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartReferenceLineDesign<
          ChartReferenceLineComponents,
          ChartReferenceLineExpose,
          ChartReferenceLineClasses,
          ChartReferenceLineProps
        >('d1.chartReferenceLine', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartReferenceLine': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('Target')
  })
})

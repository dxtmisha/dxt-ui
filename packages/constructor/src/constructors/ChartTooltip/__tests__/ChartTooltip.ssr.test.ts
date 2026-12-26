// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartTooltipDesign } from '../ChartTooltipDesign'
import type { ChartTooltipProps } from '../props'
import type { ChartTooltipClasses, ChartTooltipComponents, ChartTooltipExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartTooltip (SSR)', () => {
  it('renders cleanly in Node without teleport errors', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartTooltipProps>({
      x: 10,
      y: 20,
      items: [{ name: 's1', label: 'SSR Value' }]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartTooltipDesign<
          ChartTooltipComponents,
          ChartTooltipExpose,
          ChartTooltipClasses,
          ChartTooltipProps
        >('d1.chartTooltip', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartTooltip': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="status"')
    expect(html).toContain('SSR Value')
  })
})

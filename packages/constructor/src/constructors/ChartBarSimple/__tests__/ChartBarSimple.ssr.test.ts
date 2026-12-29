// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartBarSimpleDesign } from '../ChartBarSimpleDesign'
import type { ChartBarSimpleProps } from '../props'
import type { ChartBarSimpleClasses, ChartBarSimpleComponents, ChartBarSimpleExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartBarSimple (SSR)', () => {
  it('renders cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartBarSimpleProps>({
      width: 300,
      data: [{ label: 'Alpha', value: 10 }, { label: 'Beta', value: 20 }]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartBarSimpleDesign<
          ChartBarSimpleComponents,
          ChartBarSimpleExpose,
          ChartBarSimpleClasses,
          ChartBarSimpleProps
        >('d1.chartBarSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartBarSimple': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('Alpha')
    expect(html).toContain('Beta')
  })

  it('renders empty state and skeleton classes cleanly in SSR', async () => {
    const props = reactive<ChartBarSimpleProps>({
      width: 300,
      data: [],
      isSkeleton: true,
      textNoData: 'No metrics yet'
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartBarSimpleDesign<
          ChartBarSimpleComponents,
          ChartBarSimpleExpose,
          ChartBarSimpleClasses,
          ChartBarSimpleProps
        >('d1.chartBarSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartBarSimple': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('d1-chartBarSimple--empty')
    expect(html).toContain('d1-chartBarSimple__emptyBar')
    expect(html).toContain('d1-skeleton__background')
    expect(html).toContain('d1-skeleton__none')
    expect(html).toContain('No metrics yet')
  })
})

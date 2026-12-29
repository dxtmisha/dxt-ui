// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ServerStorage, type ConstrClasses } from '@dxtmisha/functional'

import { ChartBulletSimpleDesign } from '../ChartBulletSimpleDesign'
import type { ChartBulletSimpleProps } from '../props'
import type {
  ChartBulletSimpleClasses,
  ChartBulletSimpleComponents,
  ChartBulletSimpleExpose
} from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartBulletSimple (SSR)', () => {
  it('renders bullet meter and target cleanly in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')

    const props = reactive<ChartBulletSimpleProps>({
      ariaLabel: 'SSR KPI',
      data: [
        { label: 'ARR', value: 75, target: 90, max: 100 }
      ]
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        const design = new ChartBulletSimpleDesign<
          ChartBulletSimpleComponents,
          ChartBulletSimpleExpose,
          ChartBulletSimpleClasses,
          ChartBulletSimpleProps
        >('d1.chartBulletSimple', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-chartBulletSimple': true } }))
        })

        return design.render()
      }
    })))

    expect(html).toContain('role="meter"')
    expect(html).toContain('ARR')
    expect(html).toContain('d1-chartBulletSimple__target')
  })
})

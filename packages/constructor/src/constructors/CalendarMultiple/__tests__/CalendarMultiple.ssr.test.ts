// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarMultipleDesign } from '../CalendarMultipleDesign'

describe('CalendarMultiple SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('should render deterministically in Node without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const MultiComponent = defineComponent({
      props: {
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' },
        viewDate: { type: String, default: '2026-06-01' },
        ssrLayout: { type: String, default: 'desktop' }
      },
      setup(props) {
        const design = new CalendarMultipleDesign('d.calendarMultiple', props as Record<string, unknown>)

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        return () => h(MultiComponent)
      }
    })))

    expect(html).toContain('d-calendarMultiple__header')
    expect(html).toContain('June 2026')
    expect(html).toContain('July 2026')
  })
})

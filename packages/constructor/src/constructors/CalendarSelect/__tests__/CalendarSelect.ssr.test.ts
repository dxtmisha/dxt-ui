// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarSelectDesign } from '../CalendarSelectDesign'

describe('CalendarSelect SSR', () => {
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

    const SelectComponent = defineComponent({
      props: {
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' },
        viewDate: { type: String, default: '2026-06-01' }
      },
      setup(props) {
        const design = new CalendarSelectDesign('d.calendarSelect', props)

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(defineComponent({
      setup() {
        return () => h(SelectComponent)
      }
    })))

    expect(html).toContain('d-calendarSelect__header')
    expect(html).toContain('d-calendarSelect__controls')
    expect(html).toContain('June 2026')
    expect(html).toContain('Previous month')
    expect(html).toContain('Next month')
  })
})

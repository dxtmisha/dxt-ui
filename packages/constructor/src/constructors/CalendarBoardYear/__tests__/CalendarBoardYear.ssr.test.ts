// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarBoardYearDesign } from '../CalendarBoardYearDesign'

describe('CalendarBoardYear SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders all 12 months safely in Node without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const MockCalendar = defineComponent({
      props: { viewDate: String },
      setup(props) {
        return () => h('div', { 'class': 'mock-calendar', 'data-month': props.viewDate })
      }
    })

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardYearDesign(
          'd.calendarBoardYear',
          {
            viewDate: '2026-06-01',
            locale: 'en-GB'
          },
          {
            components: {
              calendar: MockCalendar
            }
          }
        )
        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(Host))
    expect(html).toContain('d-calendarBoardYear__grid')
    expect(html).toContain('data-month="2026-01-01"')
    expect(html).toContain('data-month="2026-12-01"')
  })
})

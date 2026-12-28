// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarBoardDesign } from '../CalendarBoardDesign'
import type { CalendarBoardEventInput } from '../basicTypes'

describe('CalendarBoard SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders cleanly in Node across month, week, day, and year views without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const MockStub = defineComponent({
      props: { viewDate: String, label: String },
      setup(props) {
        return () => h('div', { 'class': 'mock-stub', 'data-view-date': props.viewDate }, props.label ?? 'stub')
      }
    })

    const events: CalendarBoardEventInput[] = [
      { id: 1, title: 'Christmas', start: '2026-12-25' }
    ]

    for (const view of ['month', 'week', 'day', 'year'] as const) {
      const Host = defineComponent({
        setup() {
          const design = new CalendarBoardDesign(
            'd.calendarBoard',
            { view, viewDate: '2026-12-27', today: '2026-12-27', locale: 'en-GB', events },
            {
              components: {
                button: MockStub,
                calendarBoardDay: MockStub,
                calendarBoardWeek: MockStub,
                calendarBoardViews: MockStub,
                calendarBoardMonth: MockStub,
                calendarBoardYear: MockStub
              }
            }
          )
          return design.render()
        }
      })

      const html = await renderToString(createSSRApp(Host))
      expect(html).toContain('d-calendarBoard__toolbar')
      expect(html).toContain('2026')
    }
  })
})

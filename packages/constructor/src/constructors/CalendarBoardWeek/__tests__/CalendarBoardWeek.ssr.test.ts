// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarBoardWeekDesign } from '../CalendarBoardWeekDesign'

describe('CalendarBoardWeek SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders 7-day weekly view safely in Node', async () => {
    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardWeekDesign(
          'd.calendarBoardWeek',
          { viewDate: '2026-12-27', startHour: 9, endHour: 11 }
        )
        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(Host))
    expect(html).toContain('d-calendarBoardWeek')
    expect(html).toContain('data-date="2026-12-27"')
  })
})

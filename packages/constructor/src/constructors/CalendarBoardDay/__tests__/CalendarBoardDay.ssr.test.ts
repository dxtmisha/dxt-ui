// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarBoardDayDesign } from '../CalendarBoardDayDesign'

describe('CalendarBoardDay SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders single-day view safely in Node', async () => {
    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardDayDesign(
          'd.calendarBoardDay',
          { viewDate: '2026-12-27', startHour: 9, endHour: 12 }
        )
        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(Host))
    expect(html).toContain('d-calendarBoardDay')
    expect(html).toContain('data-date="2026-12-27"')
  })
})

// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, nextTick } from 'vue'

import { CalendarBoardWeekDesign } from '../CalendarBoardWeekDesign'

describe('CalendarBoardWeek integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('defaults to 7 weekly columns inheriting CalendarBoardTimeline', async () => {
    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardWeekDesign(
          'd.calendarBoardWeek',
          {
            viewDate: '2026-12-27',
            startHour: 9,
            endHour: 11,
            showNowIndicator: false
          }
        )
        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)
    app = createApp(Host)
    app.mount(root)
    await nextTick()

    expect(root.querySelectorAll('.d-calendarBoardWeek__column')).toHaveLength(7)
    expect(root.querySelectorAll('.d-calendarBoardWeek__slot')).toHaveLength(14)
  })
})

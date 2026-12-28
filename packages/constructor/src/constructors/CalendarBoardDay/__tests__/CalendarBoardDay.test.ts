// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, nextTick } from 'vue'

import { CalendarBoardDayDesign } from '../CalendarBoardDayDesign'

describe('CalendarBoardDay integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('defaults to a single day column inheriting CalendarBoardTimeline', async () => {
    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardDayDesign(
          'd.calendarBoardDay',
          {
            viewDate: '2026-12-27',
            startHour: 9,
            endHour: 12,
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

    expect(root.querySelectorAll('.d-calendarBoardDay__column')).toHaveLength(1)
    expect(root.querySelectorAll('.d-calendarBoardDay__slot')).toHaveLength(3)
  })
})

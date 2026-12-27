// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarBoardTimelineDesign } from '../CalendarBoardTimelineDesign'

describe('CalendarBoardTimeline SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders day/week timeline safely in Node without starting browser timers', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const MockEvent = defineComponent({
      props: { label: String },
      setup(props) {
        return () => h('div', { class: 'mock-event' }, props.label)
      }
    })

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardTimelineDesign(
          'd.calendarBoardTimeline',
          {
            viewDate: '2026-12-25',
            today: '2026-12-25',
            days: 7,
            startHour: 8,
            endHour: 18,
            showNowIndicator: true,
            events: [
              { id: 1, title: 'Standup', start: '2026-12-25T09:00', end: '2026-12-25T10:00' }
            ]
          },
          {
            components: {
              calendarEvent: MockEvent
            }
          }
        )
        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(Host))
    expect(html).toContain('d-calendarBoardTimeline')
    expect(html).toContain('Standup')
    expect(html).not.toContain('d-calendarBoardTimeline__nowLine')
  })
})

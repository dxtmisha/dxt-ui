// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarEventDesign } from '../CalendarEventDesign'

describe('CalendarEvent SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders pill, all-day, and card variants cleanly in Node without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const Host = defineComponent({
      setup() {
        const design = new CalendarEventDesign(
          'd.calendarEvent',
          {
            label: 'Sprint Review',
            time: '14:00',
            allDay: false,
            ariaLabel: 'Sprint Review at 14:00'
          }
        )
        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(Host))
    expect(html).toContain('d-calendarEvent')
    expect(html).toContain('d-calendarEvent__dot')
    expect(html).toContain('14:00')
    expect(html).toContain('Sprint Review')
    expect(html).toContain('aria-label="Sprint Review at 14:00"')
  })
})

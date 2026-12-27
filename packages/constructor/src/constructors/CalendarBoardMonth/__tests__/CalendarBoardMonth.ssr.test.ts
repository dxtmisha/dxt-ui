// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarBoardMonthDesign } from '../CalendarBoardMonthDesign'

describe('CalendarBoardMonth SSR', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders month grid with events cleanly in Node without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const MockStub = defineComponent({
      props: { label: String },
      setup(props, { slots }) {
        return () => h('div', { class: 'mock-stub' }, [
          props.label,
          slots.control?.({ binds: {}, onClick: () => {} })
        ])
      }
    })

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardMonthDesign(
          'd.calendarBoardMonth',
          {
            viewDate: '2026-12-01',
            today: '2026-12-27',
            locale: 'en-GB',
            events: [
              { id: 1, title: 'Christmas', start: '2026-12-25', palette: 'purple' }
            ]
          },
          {
            components: {
              button: MockStub,
              calendarEvent: MockStub,
              calendarWeekdays: MockStub,
              window: MockStub
            }
          }
        )
        return design.render()
      }
    })

    const html = await renderToString(createSSRApp(Host))
    expect(html).toContain('d-calendarBoardMonth')
    expect(html).toContain('Christmas')
    expect(html).toContain('data-date="2026-12-27"')
  })
})

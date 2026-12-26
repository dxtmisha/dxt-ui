// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { CalendarWeekdaysDesign } from '../CalendarWeekdaysDesign'

describe('CalendarWeekdays (SSR)', () => {
  it('renders 7 localized columnheader elements cleanly in Node SSR', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)

    const app = createSSRApp(defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({
          main: { 'd1-calendarWeekdays': true }
        }))
        const design = new CalendarWeekdaysDesign(
          'd1.calendarWeekdays',
          { locale: 'ru-RU', weekdayFormat: 'short' },
          { classes }
        )
        const render = design.render()
        return () => h(render)
      }
    }))

    const html = await renderToString(app)
    expect(html).toContain('role="row"')
    expect(html.match(/role="columnheader"/g)).toHaveLength(7)
    ServerStorage.reset()
  })
})

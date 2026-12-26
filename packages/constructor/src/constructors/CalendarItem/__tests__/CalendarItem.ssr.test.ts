// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { CalendarItemDesign } from '../CalendarItemDesign'
import type { CalendarItemProps } from '../props'

describe('CalendarItem (SSR)', () => {
  it('renders cleanly in Node SSR without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const variants: CalendarItemProps[] = [
      { value: '2026-06-15', label: '15', ariaLabel: 'June 15, 2026', selected: true, today: true },
      { value: '2026-06-16', label: '16', disabled: true },
      { value: '2026-05-31', label: '31', outside: true, hidden: true },
      { value: '2026-06-17', label: '17', isSkeleton: true }
    ]

    for (const props of variants) {
      const storage: Record<string, unknown> = {}
      ServerStorage.reset()
      ServerStorage.init(() => storage)

      const app = createSSRApp(defineComponent({
        setup() {
          const classes = computed<ConstrClasses>(() => ({
            main: { 'd1-calendarItem': true }
          }))
          const design = new CalendarItemDesign('d1.calendarItem', props, { classes })
          const render = design.render()
          return () => h(render)
        }
      }))

      const html = await renderToString(app)
      expect(html).toContain('role="gridcell"')

      if (props.hidden) {
        expect(html).not.toContain('<button')
        expect(html).toContain('aria-hidden="true"')
      } else {
        expect(html).toContain('<button')
      }
    }

    ServerStorage.reset()
  })
})

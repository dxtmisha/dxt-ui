// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, type Slots } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { CalendarWeekdaysDesign } from '../CalendarWeekdaysDesign'
import type { CalendarWeekdaysSlots } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
})

describe('CalendarWeekdays (Integration)', () => {
  it('renders 7 columnheader cells and supports custom default slot', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    const InnerComponent = defineComponent({
      inheritAttrs: false,
      setup() {
        const classes = computed<ConstrClasses>(() => ({
          main: { 'd1-calendarWeekdays': true }
        }))
        const design = new CalendarWeekdaysDesign(
          'd1.calendarWeekdays',
          { locale: 'en-US', weekdayFormat: 'short' },
          { classes }
        )

        return design.render()
      }
    })

    const slots: CalendarWeekdaysSlots = {
      default: ({ item }) => h('span', { class: 'custom-weekday' }, item.label)
    }

    const app = createApp(defineComponent({
      setup() {
        return () => h(InnerComponent, undefined, slots as Slots)
      }
    }))
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    const headers = container.querySelectorAll('[role="columnheader"]')
    expect(headers).toHaveLength(7)
    expect(container.querySelectorAll('.custom-weekday')).toHaveLength(7)
    expect(headers[0].getAttribute('aria-label')).toBe('Sunday')
  })
})

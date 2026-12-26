// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { CalendarWeekdaysDesign } from '../CalendarWeekdaysDesign'
import type { CalendarWeekdaysExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
})

describe('CalendarWeekdaysDesign', () => {
  it('binds element ref and exposes getList()', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    let exposed!: CalendarWeekdaysExpose

    const Component = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({
          main: { 'd1-calendarWeekdays': true }
        }))
        const design = new CalendarWeekdaysDesign(
          'd1.calendarWeekdays',
          { locale: 'en-US', firstDayOfWeek: 1 },
          { classes }
        )

        exposed = design.expose()
        return design.render()
      }
    })

    const app = createApp(Component)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(exposed.elementHtml?.value).toBe(container.querySelector('.d1-calendarWeekdays'))
    expect(exposed.getList()).toHaveLength(7)
    expect(exposed.getList()[0].weekday).toBe(1)
  })
})

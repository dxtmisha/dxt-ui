// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { CalendarItemDesign } from '../CalendarItemDesign'
import type { CalendarItemExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
})

describe('CalendarItemDesign', () => {
  it('binds element ref and exposes focus() moving focus to inner button', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    let exposed!: CalendarItemExpose

    const Component = defineComponent({
      setup() {
        const classes = computed<ConstrClasses>(() => ({
          main: { 'd1-calendarItem': true }
        }))
        const design = new CalendarItemDesign(
          'd1.calendarItem',
          {
            value: '2026-06-15',
            label: '15'
          },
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

    const button = container.querySelector('button') as HTMLButtonElement
    expect(button).not.toBeNull()
    expect(exposed.elementHtml?.value).toBe(container.querySelector('.d1-calendarItem'))

    exposed.focus()
    expect(document.activeElement).toBe(button)
  })
})

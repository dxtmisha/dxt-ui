// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { CalendarDesign } from '../CalendarDesign'
import type { CalendarExpose } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(unmount => unmount())
})

describe('CalendarDesign', () => {
  it('binds root element ref, exposes public API, and preserves custom aria-label', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    cleanups.push(() => container.remove())

    let exposed!: CalendarExpose

    const InnerComponent = defineComponent({
      inheritAttrs: false,
      setup() {
        const classesToken = computed<ConstrClasses>(() => ({
          main: {
            'd1-calendar': true
          }
        }))
        const design = new CalendarDesign(
          'd1.calendar',
          {
            viewDate: '2026-06-01',
            locale: 'en-US',
            value: '2026-06-15'
          },
          {
            classes: classesToken
          }
        )

        exposed = design.expose()
        return design.render()
      }
    })

    const TestComponent = defineComponent({
      setup() {
        return () => h(InnerComponent, { 'aria-label': 'Booking dates' })
      }
    })

    const app = createApp(TestComponent)
    app.mount(container)
    cleanups.push(() => app.unmount())
    await nextTick()

    const rootElement = container.querySelector('.d1-calendar') as HTMLDivElement
    expect(rootElement).not.toBeNull()
    expect(rootElement.getAttribute('role')).toBe('grid')
    expect(rootElement.getAttribute('aria-label')).toBe('Booking dates')
    expect(exposed.elementHtml?.value).toBe(rootElement)
    expect(exposed.getValue()).toBe('2026-06-15')

    exposed.clear()
    await nextTick()
    expect(exposed.getValue()).toBeUndefined()
  })
})

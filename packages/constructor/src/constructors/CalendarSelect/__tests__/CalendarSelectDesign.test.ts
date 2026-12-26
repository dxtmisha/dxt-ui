// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, ref } from 'vue'

import { CalendarSelectDesign } from '../CalendarSelectDesign'
import type { CalendarSelectExpose } from '../types'

describe('CalendarSelectDesign', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('should bind elementHtml and expose view navigation methods', () => {
    const componentRef = ref<CalendarSelectExpose>()
    const SelectComponent = defineComponent({
      props: {
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' }
      },
      setup(props, { expose }) {
        const design = new CalendarSelectDesign('d.calendarSelect', props)
        expose(design.expose())

        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)

    app = createApp(defineComponent({
      setup() {
        return () => h(SelectComponent, { ref: componentRef })
      }
    }))
    app.mount(root)

    expect(componentRef.value?.elementHtml).toBeInstanceOf(HTMLDivElement)
    expect(componentRef.value?.getViewDate()).toBe('2026-06-01')
    expect(componentRef.value?.getViewMode()).toBe('days')

    componentRef.value?.nextMonth()
    expect(componentRef.value?.getViewDate()).toBe('2026-07-01')
  })
})

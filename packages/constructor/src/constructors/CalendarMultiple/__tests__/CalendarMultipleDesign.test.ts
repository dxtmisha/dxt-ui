// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, ref } from 'vue'

import { CalendarMultipleDesign } from '../CalendarMultipleDesign'
import type { CalendarMultipleExpose } from '../types'

describe('CalendarMultipleDesign', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('should bind elementHtml and expose multi-month navigation API', () => {
    const componentRef = ref<CalendarMultipleExpose>()
    const MultiComponent = defineComponent({
      props: {
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' },
        layout: { type: String, default: 'desktop' }
      },
      setup(props, { expose }) {
        const design = new CalendarMultipleDesign('d.calendarMultiple', props as Record<string, unknown>)
        expose(design.expose())

        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)

    app = createApp(defineComponent({
      setup() {
        return () => h(MultiComponent, { ref: componentRef })
      }
    }))
    app.mount(root)

    expect(componentRef.value?.elementHtml).toBeInstanceOf(HTMLDivElement)
    expect(componentRef.value?.getResolvedLayout()).toBe('desktop')
    expect(componentRef.value?.getViewDate()).toBe('2026-06-01')

    componentRef.value?.nextMonth()
    expect(componentRef.value?.getViewDate()).toBe('2026-07-01')
  })
})

// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h } from 'vue'

import { CalendarEventDesign } from '../CalendarEventDesign'

describe('CalendarEvent', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('renders time, dot, label and emits click while interactive', () => {
    const onClick = vi.fn()
    const Component = defineComponent({
      props: {
        label: { type: String, default: 'Team Sync' },
        time: { type: String, default: '09:30' }
      },
      emits: ['click'],
      setup(props, { emit }) {
        const design = new CalendarEventDesign('d.calendarEvent', props, { emits: emit })
        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)
    app = createApp(defineComponent({
      setup() {
        return () => h(Component, { onClick })
      }
    }))
    app.mount(root)

    const button = root.querySelector('button')
    expect(button?.textContent).toContain('09:30')
    expect(button?.textContent).toContain('Team Sync')
    expect(root.querySelector('.d-calendarEvent__dot')).not.toBeNull()

    button?.click()
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})

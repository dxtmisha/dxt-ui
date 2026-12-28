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

  it('renders description prop and custom #description slot', () => {
    const Component = defineComponent({
      props: {
        label: { type: String, default: 'Architecture Review' },
        time: { type: String, default: '14:00' },
        description: { type: String, default: undefined },
        card: { type: Boolean, default: true }
      },
      setup(props) {
        const design = new CalendarEventDesign('d.calendarEvent', props)
        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)
    app = createApp(defineComponent({
      setup() {
        return () => h('div', [
          h(Component, { description: 'Room 4B' }),
          h(Component, null, {
            description: () => h('em', 'Custom note')
          })
        ])
      }
    }))
    app.mount(root)

    const descriptions = root.querySelectorAll('.d-calendarEvent__description')
    expect(descriptions.length).toBe(2)
    expect(descriptions[0]?.textContent).toBe('Room 4B')
    expect(descriptions[1]?.querySelector('em')?.textContent).toBe('Custom note')
  })

  it('supports keyboard activation and button role for tag="div", ignoring IME composition', () => {
    const onClick = vi.fn()
    const Component = defineComponent({
      props: {
        label: { type: String, default: 'Div Event' },
        tag: { type: String as () => 'button' | 'div' | 'a', default: 'div' }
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

    const divElement = root.querySelector<HTMLDivElement>('div')
    expect(divElement?.tagName).toBe('DIV')
    expect(divElement?.getAttribute('role')).toBe('button')
    expect(divElement?.getAttribute('tabindex')).toBe('0')

    divElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true, cancelable: true }))
    expect(onClick).toHaveBeenCalledTimes(0)

    divElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }))
    divElement?.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true }))
    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('blocks navigation and click emission on disabled/readonly anchor events', () => {
    const onClick = vi.fn()
    const Component = defineComponent({
      props: {
        label: { type: String, default: 'Disabled Link' },
        tag: { type: String as () => 'button' | 'div' | 'a', default: 'a' },
        disabled: { type: Boolean, default: true }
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
        return () => h(Component, { href: '#blocked', onClick })
      }
    }))
    app.mount(root)

    const linkElement = root.querySelector<HTMLAnchorElement>('a')
    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true })
    linkElement?.dispatchEvent(clickEvent)

    expect(clickEvent.defaultPrevented).toBe(true)
    expect(onClick).not.toHaveBeenCalled()
  })
})

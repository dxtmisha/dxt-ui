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

  it('should apply separate compMod groups to title, today, navigation, and period buttons', () => {
    const MockButton = defineComponent({
      props: {
        label: [String, Number],
        group: String,
        iconDir: Boolean,
        selected: Boolean
      },
      setup(props) {
        return () => h('button', {
          'type': 'button',
          'data-group': props.group,
          'data-icon-dir': props.iconDir ? 'true' : undefined,
          'data-selected': props.selected ? 'true' : undefined
        }, props.label)
      }
    })
    const MockMotionAxis = defineComponent({
      props: { selected: { type: String, default: 'days' } },
      setup(props, { slots }) {
        return () => h('div', {}, slots[props.selected]?.())
      }
    })
    const MockScrollbar = defineComponent({
      setup(_props, { slots }) {
        return () => h('div', {}, slots.default?.())
      }
    })

    const SelectComponent = defineComponent({
      props: {
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' },
        viewMode: { type: String, default: 'months' }
      },
      setup(props) {
        const design = new CalendarSelectDesign('d.calendarSelect', props as Record<string, unknown>, {
          components: {
            button: MockButton,
            motionAxis: MockMotionAxis,
            scrollbar: MockScrollbar
          },
          compMod: {
            title: { group: 'title-group' },
            today: { group: 'today-group' },
            navigation: { group: 'nav-group' },
            period: { group: 'period-group' }
          }
        })

        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)
    app = createApp(SelectComponent)
    app.mount(root)

    expect(root.querySelectorAll('button[data-group="title-group"]')).toHaveLength(1)
    expect(root.querySelectorAll('button[data-group="today-group"]')).toHaveLength(1)
    expect(root.querySelectorAll('button[data-group="nav-group"]')).toHaveLength(2)
    expect(root.querySelectorAll('button[data-group="nav-group"][data-icon-dir="true"]')).toHaveLength(2)
    expect(root.querySelectorAll('button[data-group="period-group"]')).toHaveLength(12)
    expect(root.querySelectorAll('button[data-group="period-group"][data-selected="true"]')).toHaveLength(1)
  })
})

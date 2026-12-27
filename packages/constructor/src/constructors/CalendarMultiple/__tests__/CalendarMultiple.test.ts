// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref } from 'vue'

import { CalendarMultipleDesign } from '../CalendarMultipleDesign'
import type { CalendarMultipleExpose } from '../types'

const MockCalendar = defineComponent({
  props: {
    viewDate: String,
    hoveredDate: String
  },
  emits: ['update:modelValue', 'select', 'input', 'change', 'hover', 'navigate'],
  setup(props, { emit }) {
    return () => h('button', {
      'type': 'button',
      'class': 'mock-cal',
      'data-view-date': props.viewDate,
      'data-hovered': props.hoveredDate ?? '',
      'onMouseenter': () => emit('hover', { date: '2026-06-15' }, '2026-06-15'),
      'onClick': () => emit('update:modelValue', ['2026-06-10', '2026-06-20'])
    }, props.viewDate)
  }
})

const MockMotionAxis = defineComponent({
  setup(_props, { slots }) {
    const slotKey = Object.keys(slots)[0]
    return () => h('div', { class: 'mock-axis' }, slotKey ? slots[slotKey]?.() : [])
  }
})

const MockMotionScroll = defineComponent({
  setup(_props, { slots }) {
    return () => h('div', { class: 'mock-scroll' }, slots.default?.({ page: 0, isAtMin: false, isAtMax: false, scrollToPage: () => {} }))
  }
})

const MockWeekdays = defineComponent({
  setup() {
    return () => h('div', { class: 'mock-weekdays' }, 'SMTWTFS')
  }
})

describe('CalendarMultiple integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('should synchronize hoveredDate across desktop columns and switch to mobile infinite scroll', async () => {
    const value = ref<string[] | undefined>(['2026-06-10'])
    const adaptive = ref<'desktop' | 'mobileAlways'>('desktop')
    const exposeRef = ref<CalendarMultipleExpose>()

    const MultiComponent = defineComponent({
      props: {
        modelValue: Array,
        adaptive: { type: String, default: 'desktop' },
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' },
        viewDate: { type: String, default: '2026-06-01' }
      },
      emits: ['update:modelValue', 'update:value', 'select', 'input', 'change', 'hover', 'update:viewDate', 'layoutChange'],
      setup(props, { emit, expose }) {
        const design = new CalendarMultipleDesign('d.calendarMultiple', props as Record<string, unknown>, {
          components: {
            calendar: MockCalendar,
            calendarWeekdays: MockWeekdays,
            motionAxis: MockMotionAxis,
            motionScroll: MockMotionScroll
          },
          emits: emit
        })
        expose(design.expose())

        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)

    app = createApp(defineComponent({
      setup() {
        return () => h(MultiComponent, {
          'ref': exposeRef,
          'modelValue': value.value,
          'adaptive': adaptive.value,
          'onUpdate:modelValue': (next: string[] | undefined) => {
            value.value = next
          }
        })
      }
    }))
    app.mount(root)
    await nextTick()

    const desktopCalendars = root.querySelectorAll<HTMLButtonElement>('.mock-cal')
    expect(desktopCalendars).toHaveLength(2)

    desktopCalendars[0]!.dispatchEvent(new Event('mouseenter'))
    await nextTick()

    expect(desktopCalendars[0]!.getAttribute('data-hovered')).toBe('2026-06-15')
    expect(desktopCalendars[1]!.getAttribute('data-hovered')).toBe('2026-06-15')

    desktopCalendars[0]!.click()
    await nextTick()
    expect(value.value).toEqual(['2026-06-10', '2026-06-20'])

    adaptive.value = 'mobileAlways'
    await nextTick()

    expect(root.querySelector('.mock-weekdays')).not.toBeNull()
    expect(root.querySelector('.mock-scroll')).not.toBeNull()
    expect(root.querySelectorAll('.d-calendarMultiple__month')).toHaveLength(7)
  })
})

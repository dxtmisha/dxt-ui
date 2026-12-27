// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, type PropType, ref } from 'vue'

import type { CalendarValue } from '../../Calendar'
import { CalendarSelectDesign } from '../CalendarSelectDesign'
import type { CalendarSelectExpose } from '../types'

const MockMotionAxis = defineComponent({
  props: {
    selected: { type: String, default: 'days' }
  },
  setup(props, { slots }) {
    return () => h('div', { 'class': 'mock-motion-axis', 'data-selected': props.selected }, slots[props.selected]?.())
  }
})

const MockCalendar = defineComponent({
  props: {
    viewDate: String,
    modelValue: [String, Array]
  },
  emits: ['update:modelValue', 'select', 'input', 'change', 'hover', 'navigate'],
  setup(props, { emit }) {
    return () => h('button', {
      'type': 'button',
      'class': 'mock-calendar-day',
      'data-view-date': props.viewDate,
      'onClick': () => {
        emit('update:modelValue', '2026-06-18')
        emit('select', { date: '2026-06-18' }, '2026-06-18')
      }
    }, props.viewDate)
  }
})

const MockScrollbar = defineComponent({
  setup(_props, { slots }) {
    return () => h('div', { class: 'mock-scrollbar' }, slots.default?.())
  }
})

describe('CalendarSelect integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('should support full drill-down flow (days -> years -> months -> days) and date selection', async () => {
    const value = ref<string | string[] | undefined>('2026-06-15')
    const exposeRef = ref<CalendarSelectExpose>()

    const components = {
      calendar: MockCalendar,
      motionAxis: MockMotionAxis,
      scrollbar: MockScrollbar
    }

    const SelectComponent = defineComponent({
      props: {
        modelValue: [String, Array] as PropType<CalendarValue>,
        locale: { type: String, default: 'en-US' },
        today: { type: String, default: '2026-06-15' },
        min: { type: String, default: '2025-01-01' },
        max: { type: String, default: '2027-12-31' }
      },
      emits: ['update:modelValue', 'update:value', 'select', 'input', 'change', 'hover', 'update:viewDate', 'update:viewMode', 'viewChange'],
      setup(props, { emit, expose }) {
        const design = new CalendarSelectDesign('d.calendarSelect', props, {
          components,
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
        return () => h(SelectComponent, {
          'ref': exposeRef,
          'modelValue': value.value,
          'onUpdate:modelValue': (next: string | string[] | undefined) => {
            value.value = next
          }
        })
      }
    }))
    app.mount(root)
    await nextTick()

    // Select a day in days mode
    const dayButton = root.querySelector<HTMLButtonElement>('.mock-calendar-day')
    expect(dayButton).not.toBeNull()
    dayButton!.click()
    await nextTick()
    expect(value.value).toBe('2026-06-18')

    // Click header title to enter years mode
    const titleButton = root.querySelector<HTMLButtonElement>('.d-calendarSelect__title')
    expect(titleButton).not.toBeNull()
    titleButton!.click()
    await nextTick()
    expect(exposeRef.value?.getViewMode()).toBe('years')

    // Pick year 2027 -> transitions to months mode
    const year2027 = Array.from(root.querySelectorAll<HTMLButtonElement>('.d-calendarSelect__periodItem'))
      .find(button => button.textContent === '2027')
    expect(year2027).toBeDefined()
    year2027!.click()
    await nextTick()
    expect(exposeRef.value?.getViewMode()).toBe('months')

    // Pick August (8th button) -> returns to days mode on 2027-08-01
    const monthButtons = root.querySelectorAll<HTMLButtonElement>('.d-calendarSelect__periodItem')
    expect(monthButtons).toHaveLength(12)
    monthButtons[7]!.click()
    await nextTick()
    expect(exposeRef.value?.getViewMode()).toBe('days')
    expect(exposeRef.value?.getViewDate()).toBe('2027-08-01')

    // Click Today button -> returns to today's month (2026-06-01) and disables itself
    const todayButton = root.querySelector<HTMLButtonElement>('button[aria-label="Today"]')
    expect(todayButton).not.toBeNull()
    expect(todayButton!.disabled).toBe(false)
    todayButton!.click()
    await nextTick()
    expect(exposeRef.value?.getViewMode()).toBe('days')
    expect(exposeRef.value?.getViewDate()).toBe('2026-06-01')
    expect(todayButton!.disabled).toBe(true)
  })

  it('should hide the Today button when showToday is false', async () => {
    const components = {
      calendar: MockCalendar,
      motionAxis: MockMotionAxis,
      scrollbar: MockScrollbar
    }

    const SelectComponent = defineComponent({
      props: {
        showToday: { type: Boolean, default: false },
        today: { type: String, default: '2026-06-15' }
      },
      setup(props) {
        const design = new CalendarSelectDesign('d.calendarSelect', props, { components })
        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)

    app = createApp(defineComponent({
      setup() {
        return () => h(SelectComponent)
      }
    }))
    app.mount(root)
    await nextTick()

    expect(root.querySelector('button[aria-label="Today"]')).toBeNull()
  })
})

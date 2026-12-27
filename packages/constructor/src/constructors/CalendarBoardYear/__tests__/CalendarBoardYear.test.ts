// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick } from 'vue'

import { CalendarBoardYearDesign } from '../CalendarBoardYearDesign'

describe('CalendarBoardYear integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('renders 12 embedded mini-months with event dots and emits monthClick and dayClick', async () => {
    const onMonthClick = vi.fn()
    const onDayClick = vi.fn()

    const MockCalendar = defineComponent({
      props: { viewDate: String },
      emits: ['select'],
      setup(props, { emit, slots }) {
        const targetDate = `${props.viewDate?.slice(0, 7)}-25`

        return () => h('div', { 'class': 'mock-mini-calendar', 'data-month': props.viewDate }, [
          h(
            'button',
            {
              type: 'button',
              class: 'mock-mini-day',
              onClick: () => emit('select', { date: targetDate })
            },
            '25'
          ),
          slots.dayExtra?.({
            item: {
              value: targetDate,
              outside: false
            }
          })
        ])
      }
    })

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardYearDesign(
          'd.calendarBoardYear',
          {
            viewDate: '2026-12-01',
            locale: 'en-GB',
            maxDots: 2,
            events: [
              { id: 1, title: 'A', start: '2026-12-25' },
              { id: 2, title: 'B', start: '2026-12-25' },
              { id: 3, title: 'C', start: '2026-12-25' }
            ]
          },
          {
            components: {
              calendar: MockCalendar
            },
            emits: (event: string, payload: unknown) => {
              if (event === 'monthClick') {
                onMonthClick(payload)
              } else if (event === 'dayClick') {
                onDayClick(payload)
              }
            }
          }
        )
        return design.render()
      }
    })

    root = document.createElement('div')
    document.body.appendChild(root)
    app = createApp(Host)
    app.mount(root)
    await nextTick()

    expect(root.querySelectorAll('.d-calendarBoardYear__month')).toHaveLength(12)
    expect(root.querySelectorAll('.d-calendarBoardYear__dot')).toHaveLength(2)

    const monthButtons = root.querySelectorAll<HTMLButtonElement>('.d-calendarBoardYear__monthTitle')
    monthButtons[11].click()
    await nextTick()
    expect(onMonthClick).toHaveBeenCalledTimes(1)
    expect(onMonthClick.mock.calls[0][0].month).toBe(12)
    expect(onMonthClick.mock.calls[0][0].viewDate).toBe('2026-12-01')

    const decDayButton = root.querySelectorAll<HTMLButtonElement>('.mock-mini-day')[11]
    decDayButton.click()
    await nextTick()
    expect(onDayClick).toHaveBeenCalledTimes(1)
    expect(onDayClick.mock.calls[0][0].date).toBe('2026-12-25')
    expect(onDayClick.mock.calls[0][0].events).toHaveLength(3)
  })
})

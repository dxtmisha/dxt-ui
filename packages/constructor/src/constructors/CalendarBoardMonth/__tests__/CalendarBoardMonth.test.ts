// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick } from 'vue'

import { CalendarBoardMonthDesign } from '../CalendarBoardMonthDesign'
import type { CalendarBoardEventInput } from '../basicTypes'

describe('CalendarBoardMonth integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('renders month cells, spanning multi-day events, +N more overflow, and emits dayClick/eventClick/moreClick', async () => {
    const onDayClick = vi.fn()
    const onEventClick = vi.fn()
    const onMoreClick = vi.fn()

    const MockWeekdays = defineComponent({
      setup() {
        return () => h('div', { class: 'mock-weekdays' }, 'Mon..Sun')
      }
    })

    const MockEvent = defineComponent({
      props: {
        label: String,
        time: String,
        allDay: Boolean,
        continuedStart: Boolean,
        continuedEnd: Boolean,
        palette: String
      },
      emits: ['click'],
      setup(props, { emit }) {
        return () => h(
          'button',
          {
            'type': 'button',
            'class': 'mock-event',
            'data-palette': props.palette,
            'data-continued-start': String(Boolean(props.continuedStart)),
            'data-continued-end': String(Boolean(props.continuedEnd)),
            'onClick': (event: MouseEvent) => {
              event.stopPropagation()
              emit('click', event)
            }
          },
          props.label
        )
      }
    })

    const MockButton = defineComponent({
      props: { label: String },
      emits: ['click'],
      setup(props, { emit }) {
        return () => h(
          'button',
          {
            type: 'button',
            class: 'mock-more-btn',
            onClick: (event: MouseEvent) => emit('click', event)
          },
          props.label
        )
      }
    })

    const MockWindow = defineComponent({
      setup(_, { slots }) {
        return () => h('div', { class: 'mock-window' }, [
          slots.control?.({
            binds: {},
            onClick: () => {}
          }),
          slots.default?.({
            binds: {},
            onClick: () => {}
          })
        ])
      }
    })

    const events: CalendarBoardEventInput[] = [
      { id: 'span', title: 'Offsite Retreat', start: '2026-12-24', end: '2026-12-26', palette: 'emerald' },
      { id: 'e1', title: 'Standup', start: '2026-12-25T09:00', end: '2026-12-25T09:30', palette: 'blue' },
      { id: 'e2', title: 'Christmas Lunch', start: '2026-12-25T12:00', end: '2026-12-25T14:00', palette: 'purple' },
      { id: 'e3', title: 'Evening Party', start: '2026-12-25T19:00', end: '2026-12-25T22:00', palette: 'rose' }
    ]

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardMonthDesign(
          'd.calendarBoardMonth',
          {
            viewDate: '2026-12-01',
            today: '2026-12-27',
            locale: 'en-GB',
            firstDayOfWeek: 1,
            maxVisibleEvents: 2,
            events
          },
          {
            components: {
              button: MockButton,
              calendarEvent: MockEvent,
              calendarWeekdays: MockWeekdays,
              window: MockWindow
            },
            emits: (event: string, payload: unknown) => {
              if (event === 'dayClick') {
                onDayClick(payload)
              } else if (event === 'eventClick') {
                onEventClick(payload)
              } else if (event === 'moreClick') {
                onMoreClick(payload)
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

    expect(root.querySelectorAll('.d-calendarBoardMonth__cell').length).toBeGreaterThanOrEqual(35)
    expect(root.querySelector('.d-calendarBoardMonth__cellNumberToday')?.textContent).toBe('27')

    const laneItems = root.querySelectorAll('.d-calendarBoardMonth__laneItem')
    expect(laneItems.length).toBe(2)

    const moreButton = root.querySelector<HTMLButtonElement>('.mock-more-btn')
    expect(moreButton?.textContent).toBe('+2 more')

    moreButton?.click()
    await nextTick()
    expect(onMoreClick).toHaveBeenCalledTimes(1)
    expect(onMoreClick.mock.calls[0][0].date).toBe('2026-12-25')
    expect(onMoreClick.mock.calls[0][0].events).toHaveLength(4)

    const firstLaneEvent = root.querySelector<HTMLButtonElement>('.d-calendarBoardMonth__laneItem .mock-event')
    firstLaneEvent?.click()
    await nextTick()
    expect(onEventClick).toHaveBeenCalledTimes(1)
    expect(onEventClick.mock.calls[0][0].event.id).toBe('span')

    const dayCell = root.querySelector<HTMLElement>('[data-date="2026-12-27"]')
    dayCell?.click()
    await nextTick()
    expect(onDayClick).toHaveBeenCalledTimes(1)
    expect(onDayClick.mock.calls[0][0].date).toBe('2026-12-27')
  })

  it('blocks dayClick and moreClick when disabled', async () => {
    const onDayClick = vi.fn()
    const onMoreClick = vi.fn()

    const MockStub = defineComponent({
      props: { label: String },
      emits: ['click'],
      setup(props, { emit, slots }) {
        return () => h('div', { onClick: (event: MouseEvent) => emit('click', event) }, [
          props.label,
          slots.control?.({ binds: {}, onClick: () => {} })
        ])
      }
    })

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardMonthDesign(
          'd.calendarBoardMonth',
          {
            viewDate: '2026-12-01',
            today: '2026-12-27',
            locale: 'en-GB',
            disabled: true,
            maxVisibleEvents: 1,
            events: [
              { id: 1, title: 'A', start: '2026-12-25' },
              { id: 2, title: 'B', start: '2026-12-25' }
            ]
          },
          {
            components: {
              button: MockStub,
              calendarEvent: MockStub,
              calendarWeekdays: MockStub,
              window: MockStub
            },
            emits: (event: string, payload: unknown) => {
              if (event === 'dayClick') {
                onDayClick(payload)
              } else if (event === 'moreClick') {
                onMoreClick(payload)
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

    root.querySelector<HTMLElement>('[data-date="2026-12-25"]')?.click()
    root.querySelector<HTMLElement>('.d-calendarBoardMonth__moreButton')?.click()
    await nextTick()

    expect(onDayClick).not.toHaveBeenCalled()
    expect(onMoreClick).not.toHaveBeenCalled()
  })
})

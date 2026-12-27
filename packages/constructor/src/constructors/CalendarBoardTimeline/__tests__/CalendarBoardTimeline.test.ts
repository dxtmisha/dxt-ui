// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick } from 'vue'

import { CalendarBoardTimelineDesign } from '../CalendarBoardTimelineDesign'
import type { CalendarBoardEventInput } from '../basicTypes'

describe('CalendarBoardTimeline integration', () => {
  let root: HTMLDivElement | undefined
  let app: ReturnType<typeof createApp> | undefined

  afterEach(() => {
    app?.unmount()
    root?.remove()
    app = undefined
    root = undefined
  })

  it('renders 7-day week columns, all-day strip, overlapping timed cards, and emits slot/day/event clicks', async () => {
    const onDayClick = vi.fn()
    const onSlotClick = vi.fn()
    const onEventClick = vi.fn()

    const MockEvent = defineComponent({
      props: { label: String, time: String, card: Boolean, allDay: Boolean },
      emits: ['click'],
      setup(props, { emit }) {
        return () => h(
          'button',
          {
            'type': 'button',
            'class': 'mock-timeline-event',
            'data-card': String(Boolean(props.card)),
            'data-all-day': String(Boolean(props.allDay)),
            'onClick': (event: MouseEvent) => emit('click', event)
          },
          `${props.label} ${props.time ?? ''}`.trim()
        )
      }
    })

    const events: CalendarBoardEventInput[] = [
      { id: 'holiday', title: 'Holiday', start: '2026-12-25', allDay: true },
      { id: 'sync', title: 'Design Sync', start: '2026-12-25T10:00', end: '2026-12-25T11:30' },
      { id: 'overlap', title: '1:1 Check-in', start: '2026-12-25T10:30', end: '2026-12-25T11:00' }
    ]

    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardTimelineDesign(
          'd.calendarBoardTimeline',
          {
            viewDate: '2026-12-25',
            today: '2026-12-27',
            days: 7,
            startHour: 8,
            endHour: 18,
            locale: 'en-GB',
            firstDayOfWeek: 1,
            showNowIndicator: false,
            events
          },
          {
            components: {
              calendarEvent: MockEvent
            },
            emits: (event: string, payload: unknown) => {
              if (event === 'dayClick') {
                onDayClick(payload)
              } else if (event === 'slotClick') {
                onSlotClick(payload)
              } else if (event === 'eventClick') {
                onEventClick(payload)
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

    expect(root.querySelectorAll('.d-calendarBoardTimeline__headerDay')).toHaveLength(7)
    expect(root.querySelectorAll('.d-calendarBoardTimeline__gutterHour')).toHaveLength(10)
    expect(root.querySelector('.d-calendarBoardTimeline__allDay')).not.toBeNull()

    const timedItems = root.querySelectorAll<HTMLElement>('.d-calendarBoardTimeline__eventItem')
    expect(timedItems).toHaveLength(2)
    expect(timedItems[0].style.width).toBe('50%')
    expect(timedItems[1].style.width).toBe('50%')

    root.querySelector<HTMLButtonElement>('.d-calendarBoardTimeline__headerDay')?.click()
    await nextTick()
    expect(onDayClick).toHaveBeenCalledTimes(1)

    const targetSlot = root.querySelector<HTMLElement>('[data-date="2026-12-25"] [data-hour="10"]')
    targetSlot?.click()
    await nextTick()
    expect(onSlotClick).toHaveBeenCalledTimes(1)
    expect(onSlotClick.mock.calls[0][0].date).toBe('2026-12-25')
    expect(onSlotClick.mock.calls[0][0].hour).toBe(10)

    root.querySelector<HTMLButtonElement>('.d-calendarBoardTimeline__eventItem .mock-timeline-event')?.click()
    await nextTick()
    expect(onEventClick).toHaveBeenCalledTimes(1)
    expect(onEventClick.mock.calls[0][0].event.id).toBe('sync')
  })

  it('supports single-day mode when days is 1', async () => {
    const Host = defineComponent({
      setup() {
        const design = new CalendarBoardTimelineDesign(
          'd.calendarBoardTimeline',
          {
            viewDate: '2026-12-27',
            days: 1,
            startHour: 9,
            endHour: 12,
            showNowIndicator: false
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

    expect(root.querySelectorAll('.d-calendarBoardTimeline__column')).toHaveLength(1)
    expect(root.querySelectorAll('.d-calendarBoardTimeline__slot')).toHaveLength(3)
  })
})

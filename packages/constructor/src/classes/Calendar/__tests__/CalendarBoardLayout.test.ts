// @vitest-environment node
import { describe, expect, it } from 'vitest'

import { CalendarDate } from '../../../constructors/Calendar/CalendarDate'
import { CalendarBoardLayout } from '../CalendarBoardLayout'

describe('CalendarDate static arithmetic & CalendarBoardLayout', () => {
  it('performs DST-safe date arithmetic and parses dates with or without time', () => {
    expect(CalendarDate.addDays('2026-12-30', 3)).toBe('2027-01-02')
    expect(CalendarDate.addMonths('2026-01-31', 1, true)).toBe('2026-02-28')
    expect(CalendarDate.addMonths('2026-12-15', 1)).toBe('2027-01-01')
    expect(CalendarDate.addYears('2024-02-29', 1)).toBe('2025-02-28')
    expect(CalendarDate.diffDays('2026-12-25', '2026-12-31')).toBe(6)
    expect(CalendarDate.getWeekStart('2026-12-27', 1)).toBe('2026-12-21')

    expect(CalendarDate.parseDateTime('2026-12-25')).toEqual({
      date: '2026-12-25',
      hasTime: false
    })
    expect(CalendarDate.parseDateTime('2026-12-25T09:30')).toEqual({
      date: '2026-12-25',
      minutes: 570,
      hasTime: true
    })
    expect(CalendarDate.parseDateTime('2026-02-31T10:00')).toBeUndefined()
  })

  it('normalizes events, packs multi-day spanning bars into non-overlapping lanes, and builds day map', () => {
    const events = CalendarBoardLayout.normalizeEvents([
      { id: '1', title: 'Christmas Holiday', start: '2026-12-24', end: '2026-12-26', palette: 'purple' },
      { id: '2', title: 'Design Review', start: '2026-12-25T10:00', end: '2026-12-25T11:30', palette: 'blue' },
      { id: '3', title: 'Year End Trip', start: '2026-12-26', end: '2027-01-02', palette: 'emerald' }
    ])

    expect(events).toHaveLength(3)
    expect(events[0].multiDay).toBe(true)
    expect(events[0].allDay).toBe(true)

    const segments = CalendarBoardLayout.buildRangeLanes(events, '2026-12-21', '2026-12-27')
    expect(segments).toHaveLength(3)

    const christmas = segments.find(segment => segment.event.id === '1')!
    expect(christmas.startColumn).toBe(3)
    expect(christmas.columnSpan).toBe(3)
    expect(christmas.lane).toBe(0)
    expect(christmas.continuedStart).toBe(false)
    expect(christmas.continuedEnd).toBe(false)

    const trip = segments.find(segment => segment.event.id === '3')!
    expect(trip.startColumn).toBe(5)
    expect(trip.columnSpan).toBe(2)
    expect(trip.lane).toBe(1)
    expect(trip.continuedEnd).toBe(true)

    const dayMap = CalendarBoardLayout.buildDayEventMap(events, '2026-12-21', '2026-12-27')
    expect(dayMap.get('2026-12-25')?.length).toBe(2)
    expect(dayMap.get('2026-12-26')?.length).toBe(2)
  })

  it('splits concurrent timed events into side-by-side non-overlapping columns', () => {
    const events = CalendarBoardLayout.normalizeEvents([
      { id: 'a', title: 'Standup', start: '2026-12-27T09:00', end: '2026-12-27T10:00' },
      { id: 'b', title: 'Client Sync', start: '2026-12-27T09:30', end: '2026-12-27T10:30' },
      { id: 'c', title: 'Lunch', start: '2026-12-27T12:00', end: '2026-12-27T13:00' }
    ])

    const timed = CalendarBoardLayout.buildTimedColumns(events, '2026-12-27')
    expect(timed).toHaveLength(3)

    const standup = timed.find(item => item.event.id === 'a')!
    const sync = timed.find(item => item.event.id === 'b')!
    const lunch = timed.find(item => item.event.id === 'c')!

    expect(standup.columnCount).toBe(2)
    expect(sync.columnCount).toBe(2)
    expect(standup.columnIndex).not.toBe(sync.columnIndex)
    expect(lunch.columnCount).toBe(1)
    expect(lunch.columnIndex).toBe(0)
  })
})

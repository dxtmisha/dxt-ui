// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { h, reactive } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { CalendarItemInclude } from '../CalendarItemInclude'
import type { CalendarDayView, CalendarItemPropsInclude } from '../basicTypes'

describe('CalendarItemInclude', () => {
  it('renders a day view through DesignComponents with merged itemAttrs', () => {
    const naming = new DesignName('d1.calendar')
    const renderSpy = vi.fn(() => h('div', { class: 'mock-item' }))
    const components = new DesignComponents({
      calendarItem: renderSpy
    })
    const props = reactive<CalendarItemPropsInclude>({
      isSkeleton: true,
      itemAttrs: {
        label: 'Override'
      }
    })
    const dayView: CalendarDayView = {
      value: '2026-06-15',
      day: 15,
      month: 6,
      year: 2026,
      weekday: 1,
      label: '15',
      ariaLabel: 'Monday, June 15, 2026',
      outside: false,
      disabled: false,
      today: true,
      weekStart: false,
      weekEnd: false,
      monthStart: false,
      monthEnd: false,
      selected: true,
      rangeStart: false,
      rangeEnd: false,
      inRange: false,
      inHoverRange: false,
      hoverStart: false,
      hoverEnd: false,
      focused: false
    }

    const include = new CalendarItemInclude(props, naming, components)
    const nodes = include.renderItem(dayView, { edgeStart: true })

    expect(nodes).toHaveLength(1)
    expect(nodes[0].type).toBe(renderSpy)
    expect(nodes[0].props).toMatchObject({
      value: '2026-06-15',
      label: '15',
      selected: true,
      today: true,
      edgeStart: true,
      class: 'd1-calendar__item'
    })
  })
})

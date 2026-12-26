// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { CalendarSelectInclude } from '../CalendarSelectInclude'
import type { CalendarSelectPropsInclude } from '../basicTypes'

describe('CalendarSelectInclude', () => {
  it('should forward selection and viewChange events to parent emitter', () => {
    const emits = vi.fn()
    const MockSelect = defineComponent({
      inheritAttrs: false,
      setup() {
        return () => h('div', { class: 'mock-calendar-select' })
      }
    })

    const components = new DesignComponents({ calendarSelect: MockSelect })
    const naming = new DesignName('d-date-picker')
    const props: CalendarSelectPropsInclude = {
      calendarSelectAttrs: { locale: 'en-US' }
    }

    const include = new CalendarSelectInclude(
      props,
      naming,
      components,
      () => ({ showToday: true }),
      undefined,
      emits
    )

    const nodes = include.render()
    const renderedProps = nodes[0]?.props as Record<string, unknown>
    expect(renderedProps.locale).toBe('en-US')
    expect(renderedProps.showToday).toBe(true)

    const viewEvent = { viewDate: '2026-06-01', viewMode: 'years' as const, year: 2026, month: 6 }
    ;(renderedProps.onSelect as (event: object, value: string) => void)({ date: '2026-06-15' }, '2026-06-15')
    ;(renderedProps.onViewChange as (event: typeof viewEvent) => void)(viewEvent)

    expect(emits).toHaveBeenCalledWith('select', { date: '2026-06-15' }, '2026-06-15')
    expect(emits).toHaveBeenCalledWith('viewChange', viewEvent)
  })
})

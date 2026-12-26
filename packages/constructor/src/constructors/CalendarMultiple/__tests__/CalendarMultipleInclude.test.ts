// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { CalendarMultipleInclude } from '../CalendarMultipleInclude'
import type { CalendarMultiplePropsInclude } from '../basicTypes'

describe('CalendarMultipleInclude', () => {
  it('should forward select and layoutChange events with merged attributes', () => {
    const emits = vi.fn()
    const MockMultiple = defineComponent({
      inheritAttrs: false,
      setup() {
        return () => h('div', { class: 'mock-multiple' })
      }
    })

    const components = new DesignComponents({ calendarMultiple: MockMultiple })
    const naming = new DesignName('d-date-picker')
    const props: CalendarMultiplePropsInclude = {
      calendarMultipleAttrs: { columns: 3 }
    }

    const include = new CalendarMultipleInclude(
      props,
      naming,
      components,
      () => ({ range: true }),
      undefined,
      emits
    )

    const nodes = include.render()
    const renderedProps = nodes[0]?.props as Record<string, unknown>
    expect(renderedProps.columns).toBe(3)
    expect(renderedProps.range).toBe(true)

    ;(renderedProps.onSelect as (event: object, value: string[]) => void)({ date: '2026-06-10' }, ['2026-06-10'])
    ;(renderedProps.onLayoutChange as (layout: 'mobile') => void)('mobile')

    expect(emits).toHaveBeenCalledWith('select', { date: '2026-06-10' }, ['2026-06-10'])
    expect(emits).toHaveBeenCalledWith('layoutChange', 'mobile')
  })
})

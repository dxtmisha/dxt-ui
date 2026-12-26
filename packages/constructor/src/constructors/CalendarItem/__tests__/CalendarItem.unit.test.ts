// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { type ConstrEmit, DesignName } from '@dxtmisha/functional'

import { CalendarItem } from '../CalendarItem'
import type { CalendarItemProps } from '../props'
import type { CalendarItemEmits } from '../types'

describe('CalendarItem (Unit)', () => {
  const naming = new DesignName('d1.calendarItem')

  it('computes ARIA gridcell attributes, button binds, and respects hidden/disabled/readonly', () => {
    const scope = effectScope()
    const element = ref<HTMLDivElement>()
    const emitsSpy = vi.fn()
    const props = reactive<CalendarItemProps>({
      value: '2026-06-15',
      label: '15',
      ariaLabel: 'Monday, June 15, 2026',
      selected: true,
      today: true,
      tabindex: 0
    })

    scope.run(() => {
      const calendarItem = new CalendarItem(
        props,
        element,
        naming,
        undefined,
        undefined,
        emitsSpy as unknown as ConstrEmit<CalendarItemEmits>
      )

      expect(calendarItem.aria).toEqual({
        'role': 'gridcell',
        'aria-selected': 'true'
      })
      expect(calendarItem.buttonBinds['aria-current']).toBe('date')
      expect(calendarItem.buttonBinds.tabindex).toBe(0)
      expect(calendarItem.hasInstance('ripple')).toBe(false)
      expect(calendarItem.hasInstance('skeleton')).toBe(false)

      const mouseEvent = new MouseEvent('click')
      calendarItem.onClick(mouseEvent)
      expect(emitsSpy).toHaveBeenCalledWith('select', mouseEvent, '2026-06-15')

      props.readonly = true
      emitsSpy.mockClear()
      calendarItem.onClick(mouseEvent)
      expect(emitsSpy).not.toHaveBeenCalled()
      expect(calendarItem.buttonBinds.tabindex).toBe(0)

      props.disabled = true
      expect(calendarItem.aria).toEqual({
        'role': 'gridcell',
        'aria-disabled': 'true'
      })
      expect(calendarItem.buttonBinds.tabindex).toBe(-1)

      props.hidden = true
      expect(calendarItem.aria).toEqual({
        'role': 'gridcell',
        'aria-hidden': 'true'
      })
      expect(calendarItem.binds.onMouseenter).toBeUndefined()
    })

    scope.stop()
  })
})

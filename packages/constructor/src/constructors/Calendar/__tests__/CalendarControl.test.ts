// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, effectScope, reactive, ref } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { CalendarControl } from '../CalendarControl'
import { CalendarDate } from '../CalendarDate'
import { CalendarEmit } from '../CalendarEmit'
import { CalendarGrid } from '../CalendarGrid'
import { CalendarHover } from '../CalendarHover'
import { CalendarSelection } from '../CalendarSelection'
import type { CalendarValue } from '../basicTypes'
import type { CalendarProps } from '../props'
import type { CalendarEmits } from '../types'

describe('CalendarControl', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createControlContext = (initialProps: CalendarProps, direction: 'ltr' | 'rtl' = 'ltr') => {
    const container = document.createElement('div')
    container.dir = direction
    document.body.appendChild(container)
    const element = ref<HTMLDivElement | undefined>(container)
    const props = reactive<CalendarProps>({ ...initialProps })
    const emitsSpy = vi.fn()
    const enabled = new EnabledInclude(props)
    const model = new ModelValueInclude<CalendarValue>(
      'value',
      emitsSpy as unknown as ConstrEmit<CalendarEmits>,
      undefined,
      computed(() => props.modelValue ?? props.value),
      () => props.readonly
    )
    const date = new CalendarDate(props)
    const grid = new CalendarGrid(props, () => date)
    const selection = new CalendarSelection(props, () => model)
    const hover = new CalendarHover(props, () => selection)
    const emit = new CalendarEmit(emitsSpy as unknown as ConstrEmit<CalendarEmits>)
    const focusedDateState = ref<string | undefined>(undefined)
    const control = new CalendarControl(
      props,
      element,
      () => date,
      () => emit,
      () => enabled,
      () => grid,
      () => hover,
      () => selection,
      focusedDateState
    )

    return {
      container,
      props,
      emitsSpy,
      hover,
      control,
      cleanup: () => container.remove()
    }
  }

  const dispatchKey = (key: string, options: KeyboardEventInit = {}) => {
    const event = new KeyboardEvent('keydown', { key, cancelable: true, ...options })
    return event
  }

  it('navigates days, skips disabled dates, handles Home/End, PageUp/PageDown+Shift, and Escape', () => {
    const scope = effectScope()
    const context = createControlContext({
      viewDate: '2026-06-01',
      locale: 'en-US',
      value: ['2026-06-10'],
      range: true,
      disabledDates: ['2026-06-11']
    })

    scope.run(() => {
      context.control.setFocusedDate('2026-06-10')

      // ArrowRight skips disabled 2026-06-11 and lands on 2026-06-12
      context.control.onKeydown(dispatchKey('ArrowRight'))
      expect(context.control.getFocusedDate()).toBe('2026-06-12')

      // ArrowDown jumps 1 week forward
      context.control.onKeydown(dispatchKey('ArrowDown'))
      expect(context.control.getFocusedDate()).toBe('2026-06-19')

      // ArrowUp jumps 1 week back
      context.control.onKeydown(dispatchKey('ArrowUp'))
      expect(context.control.getFocusedDate()).toBe('2026-06-12')

      // Home moves to first selectable day of that week (Sun 2026-06-07)
      context.control.onKeydown(dispatchKey('Home'))
      expect(context.control.getFocusedDate()).toBe('2026-06-07')

      // End moves to last selectable day of that week (Sat 2026-06-13)
      context.control.onKeydown(dispatchKey('End'))
      expect(context.control.getFocusedDate()).toBe('2026-06-13')

      // PageDown requests next month
      context.control.onKeydown(dispatchKey('PageDown'))
      expect(context.emitsSpy).toHaveBeenCalledWith('navigate', { date: '2026-07-13', month: '2026-07' })

      // Shift+PageUp requests previous year
      context.control.onKeydown(dispatchKey('PageUp', { shiftKey: true }))
      expect(context.emitsSpy).toHaveBeenCalledWith('navigate', { date: '2025-06-13', month: '2025-06' })

      // Escape clears active hover preview
      context.hover.set('2026-06-15')
      context.control.onKeydown(dispatchKey('Escape'))
      expect(context.hover.get()).toBeUndefined()
      expect(context.emitsSpy).toHaveBeenCalledWith('hover', { item: undefined, date: undefined }, undefined)
    })

    scope.stop()
    context.cleanup()
  })

  it('inverts horizontal arrow navigation in RTL and stays navigable in readonly mode', () => {
    const scope = effectScope()
    const context = createControlContext({
      viewDate: '2026-06-01',
      locale: 'en-US',
      readonly: true
    }, 'rtl')

    scope.run(() => {
      context.control.setFocusedDate('2026-06-10')

      context.control.onKeydown(dispatchKey('ArrowLeft'))
      expect(context.control.getFocusedDate()).toBe('2026-06-11')

      context.control.onKeydown(dispatchKey('ArrowRight'))
      expect(context.control.getFocusedDate()).toBe('2026-06-10')

      // Disabled blocks navigation completely
      context.props.disabled = true
      context.control.onKeydown(dispatchKey('ArrowDown'))
      expect(context.control.getFocusedDate()).toBeUndefined()
    })

    scope.stop()
    context.cleanup()
  })
})

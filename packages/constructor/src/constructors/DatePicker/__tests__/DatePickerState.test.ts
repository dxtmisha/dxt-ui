// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { computed, effectScope, reactive } from 'vue'

import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import type { CalendarValue } from '../../Calendar'
import { DatePickerState } from '../DatePickerState'
import type { DatePickerProps } from '../props'

describe('DatePickerState', () => {
  it('should manage draft edits, validation, confirm, cancel, and autoConfirm', () => {
    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<DatePickerProps>({
      range: true,
      min: '2026-06-01',
      max: '2026-06-30',
      modelValue: ['2026-06-05', '2026-06-10']
    })

    const model = scope.run(() => new ModelValueInclude<CalendarValue>(
      'value',
      emits,
      undefined,
      computed(() => props.modelValue ?? props.value),
      () => props.readonly
    ))!
    const state = scope.run(() => new DatePickerState(props, () => model, emits))!

    expect(state.draftValue.value).toEqual(['2026-06-05', '2026-06-10'])
    expect(state.isValid.value).toBe(true)

    state.onCalendarSelect({ date: '2026-06-20' }, ['2026-06-20', '2026-06-12'])
    expect(state.isValid.value).toBe(false)

    state.cancel()
    expect(state.draftValue.value).toEqual(['2026-06-05', '2026-06-10'])
    expect(emits).toHaveBeenCalledWith('cancel')

    state.toggleMode()
    expect(state.mode.value).toBe('input')
    state.onStartInput('2026-06-08')
    state.onEndInput('2026-06-15')
    expect(state.isValid.value).toBe(true)

    state.confirm()
    expect(model.get()).toEqual(['2026-06-08', '2026-06-15'])
    expect(emits).toHaveBeenCalledWith('confirm', ['2026-06-08', '2026-06-15'])

    props.autoConfirm = true
    state.onCalendarSelect({ date: '2026-06-25' }, ['2026-06-18', '2026-06-25'])
    expect(model.get()).toEqual(['2026-06-18', '2026-06-25'])

    scope.stop()
  })
})

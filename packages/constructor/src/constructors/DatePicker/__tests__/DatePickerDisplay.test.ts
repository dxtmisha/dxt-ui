// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, effectScope, reactive } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { TextInclude } from '../../../classes/TextInclude'
import type { CalendarValue } from '../../Calendar'
import { DatePickerDisplay } from '../DatePickerDisplay'
import { DatePickerState } from '../DatePickerState'
import type { DatePickerProps } from '../props'

describe('DatePickerDisplay', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('should produce structured single and range header views without raw HTML', () => {
    const scope = effectScope()
    const props = reactive<DatePickerProps>({
      locale: 'en-US',
      range: false
    })
    const model = scope.run(() => new ModelValueInclude<CalendarValue>(
      'value',
      undefined,
      undefined,
      computed(() => props.modelValue ?? props.value)
    ))!
    const state = scope.run(() => new DatePickerState(props, () => model))!
    const text = new TextInclude(props)
    const display = scope.run(() => new DatePickerDisplay(props, () => state, () => text))!

    expect(display.view.value.title).toBe('Select date')
    expect(display.view.value.single?.isPlaceholder).toBe(true)

    state.onStartInput('2026-06-15')
    expect(display.view.value.single?.isPlaceholder).toBe(false)
    expect(display.view.value.single?.text).toContain('2026')

    props.range = true
    state.setValue(['2026-06-10'])
    expect(display.view.value.title).toBe('Select date range')
    expect(display.view.value.start?.isPlaceholder).toBe(false)
    expect(display.view.value.end?.isPlaceholder).toBe(true)
    expect(display.view.value.separator).toBe(' – ')

    scope.stop()
  })
})

// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { FieldValueInclude } from '../../../classes/Field/FieldValueInclude'
import type { CalendarValue } from '../../Calendar'
import { InputDateDisplay } from '../InputDateDisplay'
import type { InputDateProps } from '../props'

describe('InputDateDisplay', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('should format single and range dates for display and serialize ISO values for form submission', () => {
    const scope = effectScope()
    const props = reactive<InputDateProps>({
      locale: 'en-US',
      rangeSeparator: ' → ',
      modelValue: '2026-06-15'
    })
    const value = scope.run(() => new FieldValueInclude<CalendarValue>(props, undefined, undefined, false, false, false))!
    const display = scope.run(() => new InputDateDisplay(props, () => value))!

    expect(display.formattedValue.value).toContain('2026')
    expect(display.serializedValue.value).toBe('2026-06-15')

    value.item.value = ['2026-06-10', '2026-06-20']
    expect(display.formattedValue.value).toContain(' → ')
    expect(display.serializedValue.value).toBe('2026-06-10,2026-06-20')

    value.item.value = undefined
    expect(display.formattedValue.value).toBe('')
    expect(display.serializedValue.value).toBe('')

    scope.stop()
  })
})

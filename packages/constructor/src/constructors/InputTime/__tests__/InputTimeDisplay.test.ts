// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { FieldValueInclude } from '../../../classes/Field/FieldValueInclude'
import { InputTimeDisplay } from '../InputTimeDisplay'
import type { InputTimeProps } from '../props'

describe('InputTimeDisplay', () => {
  const create = (initial: InputTimeProps) => {
    const props = reactive<InputTimeProps>(initial)
    const scope = effectScope()
    const display = scope.run(() => {
      const value = new FieldValueInclude<string>(props)

      return new InputTimeDisplay(props, () => value)
    })!

    return { display, scope }
  }

  it.each([
    [{ value: '15:05', locale: 'en-US' }, '03:05 PM', '15:05'],
    [{ value: '15:05', locale: 'ru-RU' }, '15:05', '15:05'],
    [{ value: '15:05', locale: 'en-US', hourFormat: '24' as const }, '15:05', '15:05'],
    [{ value: '9:05:07', locale: 'ru-RU', showSeconds: true }, '09:05:07', '09:05:07'],
    [{ value: 'abc', locale: 'ru-RU' }, '', ''],
    [{ locale: 'ru-RU' }, '', '']
  ])('should format %o', (props, formatted, serialized) => {
    const { display, scope } = create(props)

    expect(display.formattedValue.value.replace(/\s/g, ' ')).toBe(formatted)
    expect(display.serializedValue.value).toBe(serialized)
    scope.stop()
  })
})

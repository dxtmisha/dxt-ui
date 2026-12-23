// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { reactive, ref } from 'vue'

import type { FieldElementInclude } from '../../../classes/Field/FieldElementInclude'
import type { FieldEventInclude } from '../../../classes/Field/FieldEventInclude'
import type { FieldValueInclude } from '../../../classes/Field/FieldValueInclude'
import { InputPhoneCountry } from '../InputPhoneCountry'
import { InputPhoneCountryList } from '../InputPhoneCountryList'
import { InputPhoneData } from '../InputPhoneData'
import { InputPhoneFormat } from '../InputPhoneFormat'
import type { InputPhonePropsBasic } from '../props'

/**
 * Helper to create InputPhoneFormat backed by real InputPhoneData and InputPhoneCountry.
 *
 * Вспомогательная функция для создания InputPhoneFormat с реальными InputPhoneData и InputPhoneCountry.
 */
function createFormat(
  props: InputPhonePropsBasic = {},
  initialValue: string | undefined = ''
) {
  const valueRef = ref<string | undefined>(initialValue)
  const isFullRef = ref<boolean>(true)
  const reactiveProps = reactive<InputPhonePropsBasic>({ ...props })
  const mockElement = {
    get: () => undefined
  } as unknown as FieldElementInclude
  const mockEvent = {
    isEnabled: () => reactiveProps.disabled !== true && reactiveProps.readonly !== true,
    onValue: () => undefined
  } as unknown as FieldEventInclude
  const mockValue = {
    item: valueRef,
    isFull: isFullRef,
    get boolean() {
      return Boolean(valueRef.value && valueRef.value.length > 0)
    },
    set: (next: unknown) => {
      valueRef.value = next === undefined ? undefined : String(next)
    },
    setFull: (next: boolean) => {
      isFullRef.value = next
    }
  } as unknown as FieldValueInclude<string>
  const countryList = new InputPhoneCountryList(reactiveProps)
  const country: InputPhoneCountry = new InputPhoneCountry(
    reactiveProps,
    () => data,
    () => mockEvent,
    () => countryList,
    () => mockValue
  )
  const data: InputPhoneData = new InputPhoneData(
    reactiveProps,
    () => country,
    () => countryList,
    () => mockElement,
    () => mockValue
  )

  const format = new InputPhoneFormat(
    reactiveProps,
    () => country,
    () => data,
    () => mockValue
  )

  return {
    data,
    format,
    valueRef
  }
}

describe('InputPhoneFormat', () => {
  it('should format complete, partial, locked, whitespace, empty, and overflow phone values consistently with InputPhoneData', () => {
    const { format: fullFormat, valueRef } = createFormat({ countryDefault: 'US' }, '79001234567')
    expect(fullFormat.item.value).toBe('+7-900-123-45-67')

    valueRef.value = '15551234567'
    expect(fullFormat.item.value).toBe('+1-555-123-4567')

    const { format: partialFormat } = createFormat({ countryDefault: 'RU' }, '7900123')
    expect(partialFormat.item.value).toBe('+7-900-123')

    const { format: lockedFormat } = createFormat({ countryDefault: 'RU', countryBlock: true }, '9001234567')
    expect(lockedFormat.item.value).toBe('+7-900-123-45-67')

    const { format: lockedWithPrefixFormat } = createFormat({ countryDefault: 'RU', countryBlock: true }, '79001234567')
    expect(lockedWithPrefixFormat.item.value).toBe('+7-900-123-45-67')

    const { data: lockedPartialRuData, format: lockedPartialRuFormat } = createFormat(
      { countryDefault: 'RU', countryBlock: true },
      '7900123456'
    )
    expect(lockedPartialRuFormat.item.value).toBe('+7-900-123-45-6')
    expect(lockedPartialRuData.getDetail().format).toBe('+7-900-123-45-6')
    expect(lockedPartialRuData.getDetail().item?.value).toBe('RU')

    const { format: whitespaceFormat } = createFormat({ countryDefault: 'RU', countryBlock: true }, '   ')
    expect(whitespaceFormat.item.value).toBe('')

    const { format: emptyFormat } = createFormat({ countryDefault: 'RU' }, '')
    expect(emptyFormat.item.value).toBe('')

    const { format: overflowFormat } = createFormat({ countryDefault: 'RU' }, '79001234567890')
    expect(overflowFormat.item.value).toBe('79001234567890')
  })
})

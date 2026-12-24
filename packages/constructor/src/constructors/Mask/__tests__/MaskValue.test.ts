import './testWarnings'
import { describe, it, expect, expectTypeOf, vi, beforeEach, afterEach } from 'vitest'
import { computed, nextTick, reactive, ref, type ComputedRef } from 'vue'
import { MaskValue } from '../MaskValue'
import { MASK_CHAR_DELETE } from '../basicTypes'
import type { MaskDate } from '../MaskDate'
import type { MaskFormat } from '../MaskFormat'
import type { MaskItem } from '../MaskItem'
import type { MaskSpecial } from '../MaskSpecial'
import type { MaskType } from '../MaskType'
import type { MaskValueBasic } from '../MaskValueBasic'
import type { FieldMaskItem, FieldMasks } from '../../../types/fieldTypes'
import type { MaskProps } from '../props'

const createHarness = (
  initialOptions: {
    props?: MaskProps
    isCurrencyOrNumber?: boolean
    isDate?: boolean
    maskChars?: string[]
    basicValue?: string
    specialChars?: string[]
    defaults?: Record<string, string>
    dateStandard?: (info: FieldMasks) => string
    formatStandard?: (info: FieldMasks) => string
  } = {}
) => {
  const props = reactive<MaskProps>({ ...(initialOptions.props ?? {}) })
  const isCurrencyOrNumber = ref(initialOptions.isCurrencyOrNumber ?? false)
  const isDate = ref(initialOptions.isDate ?? false)
  const maskChars = ref<string[]>(initialOptions.maskChars ?? ['+', '1', ' ', '*', '*', '*'])
  const basicValue = ref<string>(initialOptions.basicValue ?? '+1 123')
  const specialSet = new Set(initialOptions.specialChars ?? ['*'])
  const defaults = initialOptions.defaults ?? {}

  const dateStandardSpy = vi.fn(
    initialOptions.dateStandard
    ?? ((info: FieldMasks) => `${info.Y?.value ?? ''}-${info.M?.value ?? ''}-${info.D?.value ?? ''}`)
  )
  const formatStandardSpy = vi.fn(
    initialOptions.formatStandard ?? (() => '100.00')
  )

  const dateMock = {
    getValueStandard: dateStandardSpy
  } as unknown as MaskDate

  const formatMock = {
    getValueStandard: formatStandardSpy
  } as unknown as MaskFormat

  const maskMock = {
    item: computed(() => maskChars.value)
  } as unknown as MaskItem

  const specialMock = {
    isSpecial: vi.fn((char: string) => specialSet.has(char)),
    isDefault: vi.fn((char: string) => Boolean(defaults[char])),
    getDefault: vi.fn((char: string) => defaults[char])
  } as unknown as MaskSpecial

  const typeMock = {
    isCurrencyOrNumber: () => isCurrencyOrNumber.value,
    isDate: () => isDate.value
  } as unknown as MaskType

  const valueBasicMock = {
    chars: computed(() => Array.from(basicValue.value)),
    item: computed(() => basicValue.value),
    getChar: (index: number) => Array.from(basicValue.value)[index]
  } as unknown as MaskValueBasic

  const instance = new MaskValue(
    props,
    () => dateMock,
    () => formatMock,
    () => maskMock,
    () => specialMock,
    () => typeMock,
    () => valueBasicMock
  )
  instance.onMounted?.()

  return {
    instance,
    props,
    isCurrencyOrNumber,
    isDate,
    maskChars,
    basicValue,
    dateStandardSpy,
    formatStandardSpy
  }
}

describe('MaskValue', () => {
  let harness: ReturnType<typeof createHarness>

  beforeEach(() => {
    harness = createHarness()
  })

  afterEach(() => {
    harness.instance.stopWatch()
  })

  it('should compute info for special groups and calculate isFull and isEnd', () => {
    const info = harness.instance.info.value

    expect(info['*']).toEqual({
      group: '*',
      value: '123',
      maxLength: 3,
      full: true,
      end: true,
      chars: ['1', '2', '3']
    })
    expect(harness.instance.isFull.value).toBe(true)
    expect(harness.instance.isEnd.value).toBe(true)
    expect(harness.instance.item.value).toBe('+1 123')
  })

  it('should retrieve group info via getInfoItem() and ignore unknown or prototype keys', () => {
    const groupItem = harness.instance.getInfoItem('*')

    expect(groupItem?.value).toBe('123')
    expect(harness.instance.getInfoItem('missing')).toBeUndefined()
    expect(harness.instance.getInfoItem('toString')).toBeUndefined()
    expect(harness.instance.getInfoItem('constructor')).toBeUndefined()
  })

  it('should provide global check item via getForCheck()', () => {
    expect(harness.instance.getForCheck()).toEqual({
      group: 'check',
      value: '+1 123',
      maxLength: 6,
      full: true,
      end: true,
      chars: ['+', '1', ' ', '1', '2', '3']
    })
  })

  it('should ignore MASK_CHAR_DELETE placeholders when collecting group chars and strip "~" from item.value', () => {
    harness.basicValue.value = `+1 ${MASK_CHAR_DELETE}23`

    const groupItem = harness.instance.getInfoItem('*')
    expect(groupItem?.chars).toEqual(['2', '3'])
    expect(groupItem?.end).toBe(false)
    expect(groupItem?.full).toBe(false)
    expect(groupItem?.value).toBe('')
    expect(harness.instance.isFull.value).toBe(false)
    expect(harness.instance.isEnd.value).toBe(false)
    expect(harness.instance.item.value).toBe('+1 23')
  })

  it('should resolve getValueCache() synchronously on date mask change before nextTick', () => {
    const dateHarness = createHarness({
      isDate: true,
      maskChars: ['M', 'M', '/', 'D', 'D', '/', 'Y', 'Y', 'Y', 'Y'],
      basicValue: '09/23/2026',
      specialChars: ['M', 'D', 'Y']
    })

    expect(dateHarness.instance.item.value).toBe('2026-09-23')
    dateHarness.maskChars.value = ['D', 'D', '.', 'M', 'M', '.', 'Y', 'Y', 'Y', 'Y']

    // Must preserve date immediately without waiting for async watcher flush
    expect(dateHarness.instance.getValueCache()).toBe('2026-09-23')

    dateHarness.instance.stopWatch()
  })

  it('should apply defaultValue for unfilled trailing special slots and mark group full when isDefault is true', () => {
    const defaultHarness = createHarness({
      maskChars: ['*', '*', '9', '9'],
      basicValue: '12',
      specialChars: ['*', '9'],
      defaults: { 9: '0' }
    })

    expect(defaultHarness.instance.getInfoItem('9')?.full).toBe(true)
    expect(defaultHarness.instance.getInfoItem('9')?.end).toBe(false)
    expect(defaultHarness.instance.isFull.value).toBe(true)
    expect(defaultHarness.instance.isEnd.value).toBe(false)
    expect(defaultHarness.instance.item.value).toBe('1200')

    defaultHarness.basicValue.value = ''
    expect(defaultHarness.instance.item.value).toBe('')

    defaultHarness.instance.stopWatch()
  })

  it('should respect props.fullOnly returning empty string until all groups are full', () => {
    harness.props.fullOnly = true
    harness.basicValue.value = '+1 12'

    expect(harness.instance.isFull.value).toBe(false)
    expect(harness.instance.item.value).toBe('')

    harness.basicValue.value = '+1 123'
    expect(harness.instance.isFull.value).toBe(true)
    expect(harness.instance.item.value).toBe('+1 123')
  })

  it('should delegate to format.getValueStandard for currency and numeric types', () => {
    harness.isCurrencyOrNumber.value = true

    expect(harness.instance.item.value).toBe('100.00')
    expect(harness.formatStandardSpy).toHaveBeenCalledWith(harness.instance.info.value)
  })

  it('should delegate to date.getValueStandard when date mask is full and return empty when incomplete', () => {
    const dateHarness = createHarness({
      isDate: true,
      maskChars: ['M', 'M', '/', 'D', 'D', '/', 'Y', 'Y', 'Y', 'Y'],
      basicValue: '09/23/2026',
      specialChars: ['M', 'D', 'Y']
    })

    expect(dateHarness.instance.item.value).toBe('2026-09-23')

    dateHarness.basicValue.value = '09/23/202'
    expect(dateHarness.instance.isFull.value).toBe(false)
    expect(dateHarness.instance.item.value).toBe('')

    dateHarness.instance.stopWatch()
  })

  it('should preserve full cached date in getValueCache() even if new locale mask makes current info incomplete', async () => {
    const dateHarness = createHarness({
      isDate: true,
      maskChars: ['M', 'M', '/', 'D', 'D', '/', 'Y', 'Y', 'Y', 'Y'],
      basicValue: '09/23/2026',
      specialChars: ['M', 'D', 'Y', 'h']
    })

    expect(dateHarness.instance.item.value).toBe('2026-09-23')

    // Simulate switching to a longer locale mask where current basicValue is no longer full
    dateHarness.maskChars.value = ['D', 'D', '.', 'M', 'M', '.', 'Y', 'Y', 'Y', 'Y', ' ', 'h', 'h']
    await nextTick()

    expect(dateHarness.instance.isFull.value).toBe(false)
    expect(dateHarness.instance.getValueCache()).toBe('2026-09-23')

    dateHarness.instance.stopWatch()
  })

  it('should fall back to current full item in getValueCache() when infoCache holds an incomplete previous state', async () => {
    const dateHarness = createHarness({
      isDate: true,
      maskChars: ['M', 'M', '/', 'D', 'D', '/', 'Y', 'Y', 'Y', 'Y'],
      basicValue: '09/23/202',
      specialChars: ['M', 'D', 'Y']
    })

    expect(dateHarness.instance.isFull.value).toBe(false)

    // User types the final digit -> previousInfo cached in infoCache is incomplete ('09/23/202')
    dateHarness.basicValue.value = '09/23/2026'
    await nextTick()

    expect(dateHarness.instance.isFull.value).toBe(true)
    expect(dateHarness.instance.getValueCache()).toBe('2026-09-23')

    dateHarness.instance.stopWatch()
  })

  it('should return current item from getValueCache() when no cache was recorded', () => {
    expect(harness.instance.getValueCache()).toBe('+1 123')
  })

  it('should clear infoCache on user edits, type switches away from date, and unmount', async () => {
    const dateHarness = createHarness({
      isDate: true,
      maskChars: ['M', 'M', '/', 'D', 'D', '/', 'Y', 'Y', 'Y', 'Y'],
      basicValue: '09/23/2026',
      specialChars: ['M', 'D', 'Y', 'h']
    })

    // User deletes a digit on the same mask -> infoCache must NOT resurrect the deleted date
    dateHarness.basicValue.value = '09/23/202'
    await nextTick()
    expect(dateHarness.instance.getValueCache()).toBe('')

    // Fill date again, then switch mask (caches full date), then switch type to currency -> must return currency value
    dateHarness.basicValue.value = '09/23/2026'
    await nextTick()
    dateHarness.maskChars.value = ['D', 'D', '.', 'M', 'M', '.', 'Y', 'Y', 'Y', 'Y', ' ', 'h', 'h']
    await nextTick()
    expect(dateHarness.instance.getValueCache()).toBe('2026-09-23')

    dateHarness.isDate.value = false
    dateHarness.isCurrencyOrNumber.value = true
    expect(dateHarness.instance.getValueCache()).toBe('100.00')

    // Switching back to date after type change clears stale cache on next update
    dateHarness.maskChars.value = ['M', 'M', '/', 'D', 'D', '/', 'Y', 'Y', 'Y', 'Y']
    await nextTick()
    dateHarness.isCurrencyOrNumber.value = false
    dateHarness.isDate.value = true
    dateHarness.basicValue.value = ''
    await nextTick()
    expect(dateHarness.instance.getValueCache()).toBe('')

    // onUnmounted clears infoCache immediately
    dateHarness.basicValue.value = '09/23/2026'
    await nextTick()
    dateHarness.maskChars.value = ['D', 'D', '.', 'M', 'M', '.', 'Y', 'Y', 'Y', 'Y', ' ', 'h', 'h']
    await nextTick()
    expect(dateHarness.instance.getValueCache()).toBe('2026-09-23')

    dateHarness.instance.onUnmounted()
    expect(dateHarness.instance.getValueCache()).toBe('')

    dateHarness.instance.stopWatch()
  })

  it('should preserve 4-byte emoji characters in info, valueFinal, and getForCheck()', () => {
    const emojiHarness = createHarness({
      maskChars: ['*', '*', '*'],
      basicValue: '🚀🔥✨'
    })

    expect(emojiHarness.instance.getInfoItem('*')?.chars).toEqual(['🚀', '🔥', '✨'])
    expect(emojiHarness.instance.getInfoItem('*')?.value).toBe('🚀🔥✨')
    expect(emojiHarness.instance.item.value).toBe('🚀🔥✨')
    expect(emojiHarness.instance.getForCheck()).toEqual({
      group: 'check',
      value: '🚀🔥✨',
      maxLength: 3,
      full: true,
      end: true,
      chars: ['🚀', '🔥', '✨']
    })

    emojiHarness.instance.stopWatch()
  })

  it('should keep state isolated across separate instances', () => {
    const first = createHarness({
      maskChars: ['*', '*'],
      basicValue: '12'
    })
    const second = createHarness({
      maskChars: ['*', '*'],
      basicValue: '89'
    })

    expect(first.instance.item.value).toBe('12')
    expect(second.instance.item.value).toBe('89')

    first.instance.stopWatch()
    second.instance.stopWatch()
  })

  it('should match public TypeScript property and method signatures', () => {
    expectTypeOf(harness.instance.info).toEqualTypeOf<ComputedRef<FieldMasks>>()
    expectTypeOf(harness.instance.item).toEqualTypeOf<ComputedRef<string>>()
    expectTypeOf(harness.instance.isFull).toEqualTypeOf<ComputedRef<boolean>>()
    expectTypeOf(harness.instance.isEnd).toEqualTypeOf<ComputedRef<boolean>>()
    expectTypeOf(harness.instance.getForCheck).returns.toEqualTypeOf<FieldMaskItem>()
    expectTypeOf(harness.instance.getInfoItem).returns.toEqualTypeOf<FieldMaskItem | undefined>()
    expectTypeOf(harness.instance.getValueCache).returns.toEqualTypeOf<string>()
  })
})

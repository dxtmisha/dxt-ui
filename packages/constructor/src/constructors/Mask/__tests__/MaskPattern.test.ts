import { describe, it, expect, expectTypeOf, vi, beforeEach } from 'vitest'
import { computed, reactive, ref, type ComputedRef } from 'vue'
import { MaskPattern } from '../MaskPattern'
import type { FieldInputCheckInclude } from '../../../classes/Field/FieldInputCheckInclude'
import type { MaskDate } from '../MaskDate'
import type { MaskSpecial } from '../MaskSpecial'
import type { MaskType } from '../MaskType'
import type { MaskValue } from '../MaskValue'
import type {
  FieldInputCheckListInclude,
  FieldMasks,
  FieldPatternItemOrFunction,
  FieldPatternList
} from '../../../types/fieldTypes'
import type { MaskProps } from '../props'

const createHarness = (
  initialOptions: {
    props?: MaskProps
    isDate?: boolean
    datePatterns?: FieldPatternList
    specialItems?: string[]
    specialPatterns?: Record<string, FieldPatternItemOrFunction | undefined>
    valueInfo?: FieldMasks
  } = {}
) => {
  const props = reactive<MaskProps>({ ...(initialOptions.props ?? {}) })
  const isDate = ref(initialOptions.isDate ?? false)
  const datePatterns = ref<FieldPatternList>(initialOptions.datePatterns ?? { Y: { pattern: '[0-9]{4}' } })
  const specialItems = ref<string[]>(initialOptions.specialItems ?? ['d', 'w'])
  const specialPatterns = initialOptions.specialPatterns ?? { d: '[0-9]+' }
  const valueInfo = ref<FieldMasks>(initialOptions.valueInfo ?? {})

  const dateMock = {
    getPattern: vi.fn(() => datePatterns.value)
  } as unknown as MaskDate

  const specialMock = {
    item: computed(() => specialItems.value),
    getPattern: vi.fn((group: string) => specialPatterns[group])
  } as unknown as MaskSpecial

  const typeMock = {
    isDate: () => isDate.value
  } as unknown as MaskType

  const valueMock = {
    info: computed(() => valueInfo.value)
  } as unknown as MaskValue

  const instance = new MaskPattern(
    props,
    () => dateMock,
    () => specialMock,
    () => typeMock,
    () => valueMock
  )

  return {
    instance,
    props,
    isDate,
    datePatterns,
    specialItems,
    valueInfo
  }
}

describe('MaskPattern', () => {
  let harness: ReturnType<typeof createHarness>

  beforeEach(() => {
    harness = createHarness()
  })

  it('should detect global check presence via isCheck()', () => {
    expect(harness.instance.isCheck()).toBe(false)

    harness.props.check = '^[0-9]+$'
    expect(harness.instance.isCheck()).toBe(true)
  })

  it('should build pattern list from special groups and global pattern fallback', () => {
    expect(harness.instance.list.value).toEqual({
      d: { pattern: '[0-9]+' },
      w: {}
    })

    harness.props.pattern = '[a-z]+'
    expect(harness.instance.list.value).toEqual({
      d: { pattern: '[0-9]+' },
      w: { pattern: '[a-z]+' }
    })
  })

  it('should delegate to date.getPattern for date mask types', () => {
    harness.isDate.value = true

    expect(harness.instance.list.value).toEqual({
      Y: { pattern: '[0-9]{4}' }
    })
  })

  it('should return empty item map before mount and reset on unmount for SSR safety', () => {
    expect(harness.instance.item.value).toEqual({})
    expect(harness.instance.getInput('d')).toBeUndefined()

    harness.instance.onMounted()
    const checkItem = harness.instance.getInput('d')
    expect(checkItem).toBeDefined()
    expect(checkItem?.group).toBe('d')

    harness.instance.onUnmounted()
    expect(harness.instance.item.value).toEqual({})
    expect(harness.instance.getInput('d')).toBeUndefined()
  })

  it('should retrieve default check input and ignore unknown or prototype keys in getInput()', () => {
    harness.props.check = '^[0-9]+$'
    harness.instance.onMounted()

    const defaultCheck = harness.instance.getInput()
    expect(defaultCheck).toBeDefined()
    expect(defaultCheck?.group).toBe('check')
    expect(defaultCheck?.pattern).toBe('^[0-9]+$')

    expect(harness.instance.getInput('missing')).toBeUndefined()
    expect(harness.instance.getInput('toString')).toBeUndefined()
    expect(harness.instance.getInput('constructor')).toBeUndefined()
  })

  it('should override string, object, and function patterns without mutating shared date defaults', () => {
    const sharedDatePattern: FieldPatternList = {
      Y: '[0-9]{4}',
      M: { type: 'number', min: '1', max: '12' }
    }

    const objectHarness = createHarness({
      isDate: true,
      datePatterns: sharedDatePattern,
      props: { pattern: { min: '5', max: '10' } }
    })

    expect(objectHarness.instance.list.value.M).toEqual({ type: 'number', min: '5', max: '10' })
    expect(objectHarness.instance.list.value.Y).toEqual({ min: '5', max: '10' })
    expect(sharedDatePattern.M).toEqual({ type: 'number', min: '1', max: '12' })
    expect(sharedDatePattern.Y).toBe('[0-9]{4}')

    const stringHarness = createHarness({
      isDate: true,
      datePatterns: sharedDatePattern,
      props: { pattern: '[0-9]{2}' }
    })
    expect(stringHarness.instance.list.value.Y).toEqual({ pattern: '[0-9]{2}' })
    expect(stringHarness.instance.list.value.M).toEqual({ type: 'number', min: '1', max: '12', pattern: '[0-9]{2}' })

    const dynamicRule = vi.fn().mockReturnValue('[0-9]{3}')
    const functionHarness = createHarness({
      isDate: true,
      datePatterns: sharedDatePattern,
      props: { pattern: dynamicRule }
    })
    expect(functionHarness.instance.list.value.Y).toBe(dynamicRule)
    expect(functionHarness.instance.list.value.M).toBe(dynamicRule)
  })

  it('should resolve functional pattern and check rules reactively with current value.info', () => {
    const dynamicDayRule = vi.fn((info?: FieldMasks) => ({
      type: 'number',
      min: '1',
      max: info?.Y?.value === '2024' ? '29' : '28'
    }))
    const dynamicCheckRule = vi.fn((info?: FieldMasks) => ({
      pattern: info?.Y?.value === '2024' ? '2024-.*' : '2023-.*'
    }))

    const dateHarness = createHarness({
      isDate: true,
      datePatterns: { D: dynamicDayRule },
      props: { check: dynamicCheckRule },
      valueInfo: {
        Y: { group: 'Y', value: '2023', maxLength: 4, full: true, end: true, chars: ['2', '0', '2', '3'] }
      }
    })

    dateHarness.instance.onMounted()

    expect(dateHarness.instance.getInput('D')?.pattern).toEqual({ type: 'number', min: '1', max: '28' })
    expect(dateHarness.instance.getInput('check')?.pattern).toEqual({ pattern: '2023-.*' })
    expect(dynamicDayRule).toHaveBeenLastCalledWith(dateHarness.valueInfo.value)

    dateHarness.valueInfo.value = {
      Y: { group: 'Y', value: '2024', maxLength: 4, full: true, end: true, chars: ['2', '0', '2', '4'] }
    }

    expect(dateHarness.instance.getInput('D')?.pattern).toEqual({ type: 'number', min: '1', max: '29' })
    expect(dateHarness.instance.getInput('check')?.pattern).toEqual({ pattern: '2024-.*' })
    expect(dynamicDayRule).toHaveBeenLastCalledWith(dateHarness.valueInfo.value)
  })

  it('should reuse cached FieldInputCheckInclude instances when resolved patterns are unchanged', () => {
    const dynamicDayRule = vi.fn((info?: FieldMasks) => ({
      type: 'number',
      min: '1',
      max: info?.M?.value === '02' ? '28' : '31'
    }))

    const dateHarness = createHarness({
      isDate: true,
      datePatterns: {
        Y: '[0-9]{4}',
        M: { type: 'number', min: '1', max: '12' },
        D: dynamicDayRule
      },
      valueInfo: {
        M: { group: 'M', value: '01', maxLength: 2, full: true, end: true, chars: ['0', '1'] }
      }
    })

    dateHarness.instance.onMounted()

    const initialYearInput = dateHarness.instance.getInput('Y')
    const initialMonthInput = dateHarness.instance.getInput('M')
    const initialDayInput = dateHarness.instance.getInput('D')

    // Change info without changing any resolved pattern -> all instances reused
    dateHarness.valueInfo.value = {
      M: { group: 'M', value: '03', maxLength: 2, full: true, end: true, chars: ['0', '3'] }
    }

    expect(dateHarness.instance.getInput('Y')).toBe(initialYearInput)
    expect(dateHarness.instance.getInput('M')).toBe(initialMonthInput)
    expect(dateHarness.instance.getInput('D')).toBe(initialDayInput)

    // Change resolved pattern for D only -> Y and M reused, D recreated
    dateHarness.valueInfo.value = {
      M: { group: 'M', value: '02', maxLength: 2, full: true, end: true, chars: ['0', '2'] }
    }

    expect(dateHarness.instance.getInput('Y')).toBe(initialYearInput)
    expect(dateHarness.instance.getInput('M')).toBe(initialMonthInput)
    expect(dateHarness.instance.getInput('D')).not.toBe(initialDayInput)
    expect(dateHarness.instance.getInput('D')?.pattern).toEqual({ type: 'number', min: '1', max: '28' })

    // Unmount clears cache so remount creates fresh instances
    dateHarness.instance.onUnmounted()
    dateHarness.instance.onMounted()
    expect(dateHarness.instance.getInput('Y')).not.toBe(initialYearInput)
  })

  it('should keep state isolated across separate instances', () => {
    const first = createHarness({ specialItems: ['a'], specialPatterns: { a: '[0-9]' } })
    const second = createHarness({ specialItems: ['b'], specialPatterns: { b: '[a-z]' } })

    first.instance.onMounted()

    expect(first.instance.getInput('a')).toBeDefined()
    expect(second.instance.getInput('b')).toBeUndefined()
  })

  it('should match public TypeScript property and method signatures', () => {
    expectTypeOf(harness.instance.item).toEqualTypeOf<ComputedRef<FieldInputCheckListInclude>>()
    expectTypeOf(harness.instance.list).toEqualTypeOf<ComputedRef<FieldPatternList>>()
    expectTypeOf(harness.instance.isCheck).returns.toEqualTypeOf<boolean>()
    expectTypeOf(harness.instance.getInput).returns.toEqualTypeOf<FieldInputCheckInclude | undefined>()
  })
})

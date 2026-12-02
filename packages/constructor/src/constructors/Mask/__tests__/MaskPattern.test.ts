import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'
import { MaskPattern } from '../MaskPattern'
import type { MaskType } from '../MaskType'
import type { MaskDate } from '../MaskDate'
import type { MaskSpecial } from '../MaskSpecial'
import type { MaskValue } from '../MaskValue'
import type { MaskProps } from '../props'
import type { FieldMasks } from '../../../types/fieldTypes'

describe('MaskPattern', () => {
  let mockProps: MaskProps
  let mockType: MaskType
  let mockDate: MaskDate
  let mockSpecial: MaskSpecial
  let mockValueInfo: ReturnType<typeof ref<FieldMasks>>
  let mockValue: MaskValue
  let maskPattern: MaskPattern

  beforeEach(() => {
    mockProps = {}
    mockValueInfo = ref<FieldMasks>({})

    mockType = {
      isDate: vi.fn().mockReturnValue(false)
    } as unknown as MaskType

    mockDate = {
      getPattern: vi.fn().mockReturnValue({
        Y: { pattern: '[0-9]{4}' }
      })
    } as unknown as MaskDate

    mockSpecial = {
      item: ref(['d', 'w']),
      getPattern: vi.fn((group: string) => {
        if (group === 'd') return '[0-9]+'
        return undefined
      })
    } as unknown as MaskSpecial

    mockValue = {
      info: mockValueInfo
    } as unknown as MaskValue

    maskPattern = new MaskPattern(
      mockProps,
      () => mockDate,
      () => mockSpecial,
      () => mockType,
      () => mockValue
    )
  })

  it('should initialize without global check when check prop is not provided', () => {
    expect(maskPattern.isCheck()).toBe(false)
  })

  it('should detect global check when check prop is set', () => {
    mockProps.check = '^[0-9]+$'
    expect(maskPattern.isCheck()).toBe(true)
  })

  it('should build pattern list from special groups', () => {
    const list = maskPattern.list.value

    expect(list.d).toBeDefined()
    expect((list.d as any)?.pattern).toBe('[0-9]+')
    expect(list.w).toBeDefined()
  })

  it('should delegate to date.getPattern for date mask types', () => {
    vi.mocked(mockType.isDate).mockReturnValue(true)

    const list = maskPattern.list.value
    expect(list.Y).toBeDefined()
  })

  it('should return empty item map before mount for SSR hydration safety', () => {
    expect(maskPattern.item.value).toEqual({})
    expect(maskPattern.getInput('d')).toBeUndefined()
  })

  it('should retrieve FieldInputCheckInclude instance via getInput() after mount', () => {
    maskPattern.onMounted()

    const checkItem = maskPattern.getInput('d')

    expect(checkItem).toBeDefined()
    expect(checkItem?.group).toBe('d')
  })

  it('should override string/object/function patterns without mutating shared date defaults', () => {
    const sharedDatePattern = {
      Y: '[0-9]{4}',
      M: { type: 'number', min: '1', max: '12' }
    }
    vi.mocked(mockType.isDate).mockReturnValue(true)
    vi.mocked(mockDate.getPattern).mockReturnValue(sharedDatePattern)

    mockProps.pattern = { min: '5', max: '10' }
    const objectOverride = maskPattern.list.value
    expect(objectOverride.M).toEqual({ type: 'number', min: '5', max: '10' })
    expect(objectOverride.Y).toEqual({ min: '5', max: '10' })
    expect(sharedDatePattern.M).toEqual({ type: 'number', min: '1', max: '12' })
    expect(sharedDatePattern.Y).toBe('[0-9]{4}')

    const stringPattern = new MaskPattern(
      { pattern: '[0-9]{2}' },
      () => mockDate,
      () => mockSpecial,
      () => mockType,
      () => mockValue
    )
    expect(stringPattern.list.value.Y).toEqual({ pattern: '[0-9]{2}' })
    expect(stringPattern.list.value.M).toEqual({ type: 'number', min: '1', max: '12', pattern: '[0-9]{2}' })

    const dynamicRule = vi.fn().mockReturnValue('[0-9]{3}')
    const functionPattern = new MaskPattern(
      { pattern: dynamicRule },
      () => mockDate,
      () => mockSpecial,
      () => mockType,
      () => mockValue
    )
    expect(functionPattern.list.value.Y).toBe(dynamicRule)
    expect(functionPattern.list.value.M).toBe(dynamicRule)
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

    vi.mocked(mockType.isDate).mockReturnValue(true)
    vi.mocked(mockDate.getPattern).mockReturnValue({
      D: dynamicDayRule
    })
    mockProps.check = dynamicCheckRule
    mockValueInfo.value = {
      Y: { group: 'Y', value: '2023', maxLength: 4, full: true, end: true, chars: ['2', '0', '2', '3'] }
    }

    maskPattern.onMounted()

    const firstDayCheck = maskPattern.getInput('D')
    expect(dynamicDayRule).toHaveBeenLastCalledWith(mockValueInfo.value)
    expect(firstDayCheck?.pattern).toEqual({ type: 'number', min: '1', max: '28' })
    expect(maskPattern.getInput('check')?.pattern).toEqual({ pattern: '2023-.*' })

    mockValueInfo.value = {
      Y: { group: 'Y', value: '2024', maxLength: 4, full: true, end: true, chars: ['2', '0', '2', '4'] }
    }

    const updatedDayCheck = maskPattern.getInput('D')
    expect(dynamicDayRule).toHaveBeenLastCalledWith(mockValueInfo.value)
    expect(updatedDayCheck?.pattern).toEqual({ type: 'number', min: '1', max: '29' })
    expect(maskPattern.getInput('check')?.pattern).toEqual({ pattern: '2024-.*' })
  })
})

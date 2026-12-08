import { describe, it, expect, expectTypeOf, vi, beforeEach } from 'vitest'
import { ref } from 'vue'
import { MaskRubber } from '../MaskRubber'
import type { MaskFormat } from '../MaskFormat'
import type { MaskMatch } from '../MaskMatch'
import type { MaskRubberItem } from '../MaskRubberItem'
import type { MaskRubberTransition } from '../MaskRubberTransition'
import type { MaskSpecial } from '../MaskSpecial'
import type { MaskType } from '../MaskType'
import type { FieldMaskItem, FieldMasks } from '../../../types/fieldTypes'
import type { MaskSpecialItem, MaskSpecialList } from '../basicTypes'

const createMaskGroup = (
  group: string,
  chars: string[],
  options: Partial<Omit<FieldMaskItem, 'group' | 'chars'>> = {}
): FieldMaskItem => ({
  group,
  value: chars.join(''),
  maxLength: options.maxLength ?? chars.length,
  full: options.full ?? false,
  end: options.end ?? true,
  chars
})

const createHarness = (
  initialOptions: {
    isCurrencyOrNumber?: boolean
    formatRubber?: MaskSpecialList
    specialRubberList?: MaskSpecialList
    matchResult?: boolean
    transitionIsChar?: boolean
    popResult?: boolean
  } = {}
) => {
  const isCurrencyOrNumber = ref(initialOptions.isCurrencyOrNumber ?? false)
  const formatRubber = ref<MaskSpecialList>(initialOptions.formatRubber ?? {})
  const specialRubberList = ref<MaskSpecialList>(
    initialOptions.specialRubberList ?? {
      num: {
        rubber: true,
        transitionChar: '.',
        maxLength: 5
      }
    }
  )

  const matchIsSpy = vi.fn(() => initialOptions.matchResult ?? true)
  const rubberItemAddSpy = vi.fn()
  const rubberItemPopSpy = vi.fn(() => initialOptions.popResult ?? true)
  const rubberItemResetSpy = vi.fn()
  const rubberTransitionSetSpy = vi.fn()
  const rubberTransitionResetSpy = vi.fn()
  const rubberTransitionIsCharSpy = vi.fn(() => initialOptions.transitionIsChar ?? false)

  const formatMock = {
    get rubber() {
      return formatRubber.value
    }
  } as unknown as MaskFormat

  const matchMock = {
    is: matchIsSpy
  } as unknown as MaskMatch

  const rubberItemMock = {
    add: rubberItemAddSpy,
    pop: rubberItemPopSpy,
    reset: rubberItemResetSpy
  } as unknown as MaskRubberItem

  const rubberTransitionMock = {
    set: rubberTransitionSetSpy,
    reset: rubberTransitionResetSpy,
    isChar: rubberTransitionIsCharSpy
  } as unknown as MaskRubberTransition

  const specialMock = {
    get rubberList() {
      return specialRubberList.value
    }
  } as unknown as MaskSpecial

  const typeMock = {
    isCurrencyOrNumber: () => isCurrencyOrNumber.value
  } as unknown as MaskType

  const instance = new MaskRubber(
    () => formatMock,
    () => matchMock,
    () => rubberItemMock,
    () => rubberTransitionMock,
    () => specialMock,
    () => typeMock
  )

  return {
    instance,
    isCurrencyOrNumber,
    formatRubber,
    specialRubberList,
    matchIsSpy,
    rubberItemAddSpy,
    rubberItemPopSpy,
    rubberItemResetSpy,
    rubberTransitionSetSpy,
    rubberTransitionResetSpy,
    rubberTransitionIsCharSpy
  }
}

describe('MaskRubber', () => {
  let harness: ReturnType<typeof createHarness>

  beforeEach(() => {
    harness = createHarness()
  })

  it('should retrieve rubber group definition via get() and ignore unknown or prototype keys', () => {
    const item = harness.instance.get('num')

    expect(item).toEqual({
      rubber: true,
      transitionChar: '.',
      maxLength: 5
    })
    expect(harness.instance.get('unknown')).toBeUndefined()
    expect(harness.instance.get('toString')).toBeUndefined()
    expect(harness.instance.get('constructor')).toBeUndefined()
  })

  it('should identify single and array transition characters via isTransition()', () => {
    expect(harness.instance.isTransition('.')).toBe(true)
    expect(harness.instance.isTransition('-')).toBe(false)

    harness.specialRubberList.value = {
      num: {
        rubber: true,
        transitionChar: ['.', ','],
        maxLength: 5
      },
      extra: {
        rubber: true
      }
    }

    expect(harness.instance.isTransition('.')).toBe(true)
    expect(harness.instance.isTransition(',')).toBe(true)
    expect(harness.instance.isTransition(';')).toBe(false)
  })

  it('should merge format.rubber with special.rubberList when type is currency or number', () => {
    const currencyHarness = createHarness({
      isCurrencyOrNumber: true,
      formatRubber: {
        n: {
          rubber: true,
          transitionChar: '.',
          maxLength: 10
        },
        f: {
          rubber: false,
          maxLength: 4
        }
      },
      specialRubberList: {
        n: {
          rubber: true,
          maxLength: 6
        }
      }
    })

    expect(currencyHarness.instance.get('n')).toEqual({
      rubber: true,
      transitionChar: '.',
      maxLength: 6
    })
    expect(currencyHarness.instance.get('f')).toEqual({
      rubber: false,
      maxLength: 4
    })
    expect(currencyHarness.instance.isTransition('.')).toBe(true)
  })

  it('should set transition and return false when input matches transition character', () => {
    const data: FieldMasks = {
      num: createMaskGroup('num', ['1', '2'])
    }

    const updated = harness.instance.update(data, 'num', '.')

    expect(updated).toBe(false)
    expect(harness.rubberTransitionSetSpy).toHaveBeenCalledWith('num')
    expect(harness.rubberItemAddSpy).not.toHaveBeenCalled()
  })

  it('should set transition and return false when input matches one of array transition characters', () => {
    harness.specialRubberList.value = {
      num: {
        rubber: true,
        transitionChar: ['.', ','],
        maxLength: 5
      }
    }

    const data: FieldMasks = {
      num: createMaskGroup('num', ['1', '2'])
    }

    const updated = harness.instance.update(data, 'num', ',')

    expect(updated).toBe(false)
    expect(harness.rubberTransitionSetSpy).toHaveBeenCalledWith('num')
    expect(harness.rubberItemAddSpy).not.toHaveBeenCalled()
  })

  it('should set transition and return false when maxLength is reached or exceeded', () => {
    const data: FieldMasks = {
      num: createMaskGroup('num', ['1', '2', '3', '4', '5'])
    }

    const updated = harness.instance.update(data, 'num', '6')

    expect(updated).toBe(false)
    expect(harness.rubberTransitionSetSpy).toHaveBeenCalledWith('num')
    expect(harness.rubberItemAddSpy).not.toHaveBeenCalled()
  })

  it('should add to rubberItem and reset transition when end is reached and char matches', () => {
    const data: FieldMasks = {
      num: createMaskGroup('num', ['1', '2'], { end: true })
    }

    const updated = harness.instance.update(data, 'num', '3')

    expect(updated).toBe(true)
    expect(harness.matchIsSpy).toHaveBeenCalledWith('3', 'num')
    expect(harness.rubberItemAddSpy).toHaveBeenCalledWith('num')
    expect(harness.rubberTransitionResetSpy).toHaveBeenCalledTimes(1)
  })

  it('should return true without expanding rubberItem when end is false, char does not match, or transition is active', () => {
    const dataNotEnd: FieldMasks = {
      num: createMaskGroup('num', ['1', '2'], { end: false })
    }

    expect(harness.instance.update(dataNotEnd, 'num', '3')).toBe(true)
    expect(harness.rubberItemAddSpy).not.toHaveBeenCalled()
    expect(harness.rubberTransitionResetSpy).not.toHaveBeenCalled()

    const dataAtEnd: FieldMasks = {
      num: createMaskGroup('num', ['1', '2'], { end: true })
    }

    harness.matchIsSpy.mockReturnValueOnce(false)
    expect(harness.instance.update(dataAtEnd, 'num', 'a')).toBe(true)
    expect(harness.rubberItemAddSpy).not.toHaveBeenCalled()

    harness.rubberTransitionIsCharSpy.mockReturnValueOnce(true)
    expect(harness.instance.update(dataAtEnd, 'num', '3')).toBe(true)
    expect(harness.rubberItemAddSpy).not.toHaveBeenCalled()
  })

  it('should ignore non-rubber groups (rubber: false) in update() even within or at maxLength', () => {
    const currencyHarness = createHarness({
      isCurrencyOrNumber: true,
      formatRubber: {
        n: {
          rubber: true,
          transitionChar: '.',
          maxLength: 10
        },
        f: {
          rubber: false,
          maxLength: 4
        }
      },
      specialRubberList: {}
    })

    const fixedFractionShort: FieldMasks = {
      f: createMaskGroup('f', ['3', '4'], { end: true, full: true, maxLength: 2 })
    }
    const fixedFractionFour: FieldMasks = {
      f: createMaskGroup('f', ['1', '2', '3', '4'], { end: true, full: true, maxLength: 4 })
    }

    expect(currencyHarness.instance.update(fixedFractionShort, 'f', '5')).toBe(false)
    expect(currencyHarness.instance.update(fixedFractionFour, 'f', '5')).toBe(false)
    expect(currencyHarness.rubberItemAddSpy).not.toHaveBeenCalled()
    expect(currencyHarness.rubberTransitionSetSpy).not.toHaveBeenCalled()
    expect(currencyHarness.rubberTransitionResetSpy).not.toHaveBeenCalled()
  })

  it('should return false when group is missing in list or in data', () => {
    const data: FieldMasks = {
      num: createMaskGroup('num', ['1'])
    }

    expect(harness.instance.update(data, 'missing', '1')).toBe(false)
    expect(harness.instance.update({}, 'num', '1')).toBe(false)
    expect(harness.rubberItemAddSpy).not.toHaveBeenCalled()
    expect(harness.rubberTransitionSetSpy).not.toHaveBeenCalled()
  })

  it('should reset both rubberItem and rubberTransition and return this', () => {
    const returned = harness.instance.reset()

    expect(returned).toBe(harness.instance)
    expect(harness.rubberItemResetSpy).toHaveBeenCalledTimes(1)
    expect(harness.rubberTransitionResetSpy).toHaveBeenCalledTimes(1)
  })

  it('should delegate pop() to rubberItem and return its result', () => {
    expect(harness.instance.pop('num')).toBe(true)
    expect(harness.rubberItemPopSpy).toHaveBeenCalledWith('num')

    harness.rubberItemPopSpy.mockReturnValueOnce(false)
    expect(harness.instance.pop('num')).toBe(false)
  })

  it('should keep independent state across separate instances', () => {
    const first = createHarness({
      specialRubberList: {
        a: { rubber: true, transitionChar: ':', maxLength: 3 }
      }
    })
    const second = createHarness({
      specialRubberList: {
        b: { rubber: true, transitionChar: '/', maxLength: 4 }
      }
    })

    expect(first.instance.isTransition(':')).toBe(true)
    expect(first.instance.isTransition('/')).toBe(false)
    expect(second.instance.isTransition('/')).toBe(true)
    expect(second.instance.isTransition(':')).toBe(false)
  })

  it('should match public TypeScript method signatures', () => {
    expectTypeOf(harness.instance.get).returns.toEqualTypeOf<MaskSpecialItem | undefined>()
    expectTypeOf(harness.instance.isTransition).returns.toEqualTypeOf<boolean>()
    expectTypeOf(harness.instance.update).returns.toEqualTypeOf<boolean>()
    expectTypeOf(harness.instance.reset).returns.toEqualTypeOf<MaskRubber>()
    expectTypeOf(harness.instance.pop).returns.toEqualTypeOf<boolean>()
  })
})

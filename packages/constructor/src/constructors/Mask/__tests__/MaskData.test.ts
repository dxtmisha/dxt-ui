// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect, expectTypeOf, vi, beforeEach, afterEach } from 'vitest'
import { computed, ref, type Ref } from 'vue'
import { MaskData } from '../MaskData'
import type { MaskBuffer } from '../MaskBuffer'
import type { MaskCharacter } from '../MaskCharacter'
import type { MaskDate } from '../MaskDate'
import type { MaskEmit } from '../MaskEmit'
import type { MaskFocus } from '../MaskFocus'
import type { MaskFormat } from '../MaskFormat'
import type { MaskItem } from '../MaskItem'
import type { MaskMatch } from '../MaskMatch'
import type { MaskRubber } from '../MaskRubber'
import type { MaskRubberTransition } from '../MaskRubberTransition'
import type { MaskSelection } from '../MaskSelection'
import type { MaskSpecial } from '../MaskSpecial'
import type { MaskType } from '../MaskType'
import type { MaskValue } from '../MaskValue'
import type { MaskValueBasic } from '../MaskValueBasic'
import type { MaskElementInput, MaskSpecialInfo } from '../basicTypes'
import type { FieldMasks } from '../../../types/fieldTypes'

describe('MaskData', () => {
  let mockType: MaskType
  let mockBuffer: MaskBuffer
  let mockFocus: MaskFocus
  let mockFormat: MaskFormat
  let mockRubberTransition: MaskRubberTransition
  let mockDate: MaskDate
  let mockSpecial: MaskSpecial
  let mockMatch: MaskMatch
  let mockRubber: MaskRubber
  let mockMask: MaskItem
  let mockSelection: MaskSelection
  let mockCharacter: MaskCharacter
  let mockValueBasic: MaskValueBasic
  let mockValue: MaskValue
  let mockEmit: MaskEmit
  let maskChars: Ref<string[]>
  let maskInfo: Ref<MaskSpecialInfo[]>
  let maskMaxLength: Ref<number>
  let transitionItem: Ref<string>
  let inputElementRef: Ref<MaskElementInput>
  let inputElement: HTMLInputElement
  let maskData: MaskData

  beforeEach(() => {
    inputElement = document.createElement('input')
    inputElementRef = ref(inputElement)
    maskChars = ref(['9', '9'])
    maskInfo = ref([{ index: 0, key: 0, char: '9' }])
    maskMaxLength = ref(10)
    transitionItem = ref('')

    mockType = {
      isDate: vi.fn().mockReturnValue(false),
      isCurrencyOrNumber: vi.fn().mockReturnValue(false)
    } as unknown as MaskType

    mockBuffer = {
      is: vi.fn().mockReturnValue(false),
      get: vi.fn().mockReturnValue([]),
      reset: vi.fn(),
      resetChars: vi.fn()
    } as unknown as MaskBuffer

    mockFocus = {
      is: vi.fn().mockReturnValue(true)
    } as unknown as MaskFocus

    let negativeState = false
    mockFormat = {
      isNegative: vi.fn(() => negativeState),
      setNegative: vi.fn((value: boolean) => {
        negativeState = value
        return mockFormat
      }),
      resetNegative: vi.fn(() => {
        negativeState = false
        return mockFormat
      }),
      toggleNegative: vi.fn(() => {
        negativeState = !negativeState
        return mockFormat
      })
    } as unknown as MaskFormat

    mockRubberTransition = {
      is: vi.fn(() => transitionItem.value !== ''),
      reset: vi.fn(() => {
        transitionItem.value = ''
      }),
      item: transitionItem
    } as unknown as MaskRubberTransition

    mockDate = {
      getValue: vi.fn((value: string) => value)
    } as unknown as MaskDate

    mockSpecial = {
      isSpecial: vi.fn().mockReturnValue(true)
    } as unknown as MaskSpecial

    mockMatch = {
      is: vi.fn().mockReturnValue(true),
      get: vi.fn().mockReturnValue(/[0-9]/)
    } as unknown as MaskMatch

    mockRubber = {
      update: vi.fn().mockReturnValue(false),
      pop: vi.fn().mockReturnValue(false),
      reset: vi.fn()
    } as unknown as MaskRubber

    mockMask = {
      maxLength: computed(() => maskMaxLength.value),
      getByChar: vi.fn().mockReturnValue(0),
      getLength: vi.fn(() => maskChars.value.length),
      getQuantity: vi.fn().mockReturnValue(1),
      item: computed(() => maskChars.value),
      info: computed(() => maskInfo.value)
    } as unknown as MaskItem

    mockSelection = {
      set: vi.fn(),
      setByMask: vi.fn(),
      setShift: vi.fn(),
      getFirst: vi.fn().mockReturnValue(0),
      getImmediate: vi.fn().mockReturnValue(0),
      getNextKey: vi.fn().mockReturnValue(undefined),
      getShift: vi.fn().mockReturnValue(1)
    } as unknown as MaskSelection

    mockCharacter = {
      is: vi.fn().mockReturnValue(false),
      getFocus: vi.fn().mockReturnValue('9'),
      getImmediate: vi.fn().mockReturnValue('9'),
      isCharDelete: vi.fn().mockReturnValue(false),
      shift: vi.fn(),
      add: vi.fn(),
      pop: vi.fn(),
      reset: vi.fn()
    } as unknown as MaskCharacter

    mockValueBasic = {
      getLength: vi.fn().mockReturnValue(0),
      getSelectionOffset: vi.fn((index: number, value = '') => (
        Array.from(value).slice(0, Math.max(0, index)).join('').length
      )),
      item: computed(() => '')
    } as unknown as MaskValueBasic

    mockValue = {
      info: computed<FieldMasks>(() => ({})),
      item: computed(() => '')
    } as unknown as MaskValue

    mockEmit = {
      go: vi.fn()
    } as unknown as MaskEmit

    maskData = new MaskData(
      inputElementRef,
      () => mockBuffer,
      () => mockCharacter,
      () => mockDate,
      () => mockEmit,
      () => mockFocus,
      () => mockFormat,
      () => mockMask,
      () => mockMatch,
      () => mockRubber,
      () => mockRubberTransition,
      () => mockSelection,
      () => mockSpecial,
      () => mockType,
      () => mockValue,
      () => mockValueBasic
    )
  })

  afterEach(() => {
    maskData.onUnmounted()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('should add characters and trigger character.add() when matched', () => {
    const updated = maskData.add(0, '5', true)

    expect(mockSelection.setByMask).toHaveBeenCalledWith(0, true)
    expect(mockRubberTransition.reset).toHaveBeenCalled()
    expect(mockMatch.is).toHaveBeenCalledWith('5', '9')
    expect(mockCharacter.shift).toHaveBeenCalled()
    expect(mockCharacter.add).toHaveBeenCalledWith('5')
    expect(updated).toBe(true)
  })

  it('should not update character when match fails or when maxLength is reached without deleted slot', () => {
    vi.mocked(mockMatch.is).mockReturnValue(false)
    expect(maskData.add(0, 'x', true)).toBe(false)
    expect(mockCharacter.add).not.toHaveBeenCalled()

    vi.mocked(mockMatch.is).mockReturnValue(true)
    maskMaxLength.value = 2
    vi.mocked(mockValueBasic.getLength).mockReturnValue(2)
    expect(maskData.add(0, '5', true)).toBe(false)
    expect(mockCharacter.add).not.toHaveBeenCalled()

    vi.mocked(mockCharacter.isCharDelete).mockReturnValue(true)
    expect(maskData.add(0, '5', true)).toBe(true)
    expect(mockCharacter.add).toHaveBeenCalledWith('5')
  })

  it('should match character against the newly focused group after rubberTransition advances selection', () => {
    let focusedGroup = 'a'

    vi.mocked(mockCharacter.getFocus).mockImplementation(() => focusedGroup)
    vi.mocked(mockCharacter.getImmediate).mockReturnValue('a')
    vi.mocked(mockRubber.update).mockImplementation(() => {
      transitionItem.value = 'a'
      return false
    })
    vi.mocked(mockMask.getByChar).mockReturnValue(2)
    vi.mocked(mockSelection.setByMask).mockImplementation((index: number) => {
      if (index === 3) {
        focusedGroup = 'b'
      }
      return mockSelection
    })
    vi.mocked(mockMatch.is).mockImplementation((char: string, group?: string) => (
      group === 'b' ? /[0-9]/.test(char) : /[a-z]/.test(char)
    ))

    expect(maskData.add(1, 'q', true)).toBe(false)
    expect(mockMatch.is).toHaveBeenCalledWith('q', 'b')
    expect(mockCharacter.add).not.toHaveBeenCalled()

    focusedGroup = 'a'
    expect(maskData.add(1, '5', true)).toBe(true)
    expect(mockMatch.is).toHaveBeenLastCalledWith('5', 'b')
    expect(mockCharacter.add).toHaveBeenCalledWith('5')
  })

  it('should jump only once per rubberTransition and reset after committing the next valid char', () => {
    vi.mocked(mockRubber.update).mockImplementation((_info, _immediate, char) => {
      if (char === '-') {
        transitionItem.value = 'n'
      }
      return false
    })
    vi.mocked(mockMask.getByChar).mockReturnValue(1)
    vi.mocked(mockMatch.is).mockImplementation((char: string) => char !== '-')

    maskData.add(0, '-ab', true)

    expect(mockMask.getByChar).toHaveBeenCalledTimes(1)
    expect(mockSelection.setByMask).toHaveBeenCalledTimes(2)
    expect(mockSelection.setByMask).toHaveBeenNthCalledWith(1, 0, true)
    expect(mockSelection.setByMask).toHaveBeenNthCalledWith(2, 2, true)
    expect(mockCharacter.add).toHaveBeenCalledTimes(2)
    expect(transitionItem.value).toBe('')
  })

  it('should insert leading zero before transitioning to fraction group on empty numeric mask', () => {
    vi.mocked(mockType.isCurrencyOrNumber).mockReturnValue(true)
    vi.mocked(mockSelection.getNextKey).mockReturnValue(2)
    vi.mocked(mockMask.getByChar).mockReturnValue(0)
    vi.mocked(mockRubber.update).mockImplementation(() => {
      transitionItem.value = 'n'
      return false
    })
    vi.mocked(mockMatch.is).mockReturnValue(false)

    expect(maskData.add(0, '.', true)).toBe(true)
    expect(mockSelection.set).toHaveBeenCalledWith(0)
    expect(mockCharacter.add).toHaveBeenCalledWith('0')
    expect(mockSelection.setByMask).toHaveBeenLastCalledWith(1, true)
  })

  it('should delete characters on pop() and ignore out-of-range boundaries', () => {
    vi.mocked(mockMask.getQuantity).mockReturnValue(2)
    expect(maskData.pop(0, 2, true)).toBe(maskData)

    expect(mockMask.getQuantity).toHaveBeenCalledWith(0, 2)
    expect(mockSelection.setByMask).toHaveBeenCalledWith(2)
    expect(mockCharacter.pop).toHaveBeenCalledTimes(2)
    expect(mockRubber.pop).toHaveBeenCalledTimes(2)

    vi.mocked(mockSelection.setByMask).mockClear()
    vi.mocked(mockCharacter.pop).mockClear()
    maskData.pop(0, 1, false)
    expect(mockSelection.setByMask).not.toHaveBeenCalled()
    expect(mockCharacter.pop).toHaveBeenCalledTimes(2)

    vi.mocked(mockCharacter.pop).mockClear()
    maskData.pop(-1, 1, true)
    maskData.pop(0, 11, true)
    expect(mockCharacter.pop).not.toHaveBeenCalled()
  })

  it('should reset characters and rubber state, and convert date values when type is date', () => {
    expect(maskData.reset()).toBe(maskData)
    expect(mockCharacter.reset).toHaveBeenCalledTimes(1)
    expect(mockRubber.reset).toHaveBeenCalledTimes(1)

    const spyAdd = vi.spyOn(maskData, 'add')
    maskData.reset('123')
    expect(spyAdd).toHaveBeenCalledWith(0, ['1', '2', '3'])

    spyAdd.mockClear()
    maskData.reset('0')
    expect(spyAdd).toHaveBeenCalledWith(0, ['0'])

    spyAdd.mockClear()
    maskData.reset('🚀🔥✨')
    expect(spyAdd).toHaveBeenCalledWith(0, ['🚀', '🔥', '✨'])

    spyAdd.mockClear()
    vi.mocked(mockType.isDate).mockReturnValue(true)
    vi.mocked(mockDate.getValue).mockReturnValue('09232026')
    maskData.reset('2026-09-23')
    expect(mockDate.getValue).toHaveBeenCalledWith('2026-09-23')
    expect(spyAdd).toHaveBeenCalledWith(0, ['0', '9', '2', '3', '2', '0', '2', '6'])
  })

  it('should toggle, reset, and clear negative sign for numeric and currency masks', () => {
    vi.mocked(mockType.isCurrencyOrNumber).mockReturnValue(true)
    vi.mocked(mockSelection.getFirst).mockReturnValue(1)
    const spyAdd = vi.spyOn(maskData, 'add')

    maskData.reset('-42')
    expect(mockFormat.setNegative).toHaveBeenCalledWith(true)
    expect(spyAdd).toHaveBeenCalledWith(0, ['4', '2'])
    expect(mockFormat.isNegative()).toBe(true)

    maskData.reset('\u22127')
    expect(mockFormat.setNegative).toHaveBeenLastCalledWith(true)
    expect(spyAdd).toHaveBeenLastCalledWith(0, ['7'])

    spyAdd.mockRestore()
    vi.mocked(mockCharacter.add).mockClear()
    maskData.add(0, '-', true)
    expect(mockFormat.isNegative()).toBe(false)
    expect(mockCharacter.add).not.toHaveBeenCalled()

    maskData.add(0, '-', true)
    expect(mockFormat.isNegative()).toBe(true)

    maskData.pop(1, 1, true)
    expect(mockFormat.isNegative()).toBe(false)
    expect(mockCharacter.pop).not.toHaveBeenCalled()

    maskChars.value = ['-', '9', '9']
    maskInfo.value = [
      { index: 0, key: 1, char: '9' },
      { index: 1, key: 2, char: '9' }
    ]

    maskData.add(0, '-', true)
    expect(mockFormat.isNegative()).toBe(true)
    maskData.pop(0, maskChars.value.length, true)
    expect(mockFormat.isNegative()).toBe(false)
    expect(mockCharacter.pop).toHaveBeenCalled()

    // Partial selection covering only the minus sign clears negative without deleting digits
    vi.mocked(mockCharacter.pop).mockClear()
    vi.mocked(mockMask.getQuantity).mockReturnValueOnce(0)
    maskChars.value = ['-', '9', '9']
    maskData.add(0, '-', true)
    maskData.pop(0, 1, true)
    expect(mockFormat.isNegative()).toBe(false)
    expect(mockCharacter.pop).not.toHaveBeenCalled()

    // Partial selection starting at minus sign and including digits clears negative and maps caret before resetting sign
    vi.mocked(mockCharacter.pop).mockClear()
    vi.mocked(mockSelection.setByMask).mockClear()
    vi.mocked(mockMask.getQuantity).mockReturnValueOnce(1)
    maskChars.value = ['-', '9', '9']
    maskData.add(0, '-', true)
    maskData.pop(0, 2, true)
    expect(mockFormat.isNegative()).toBe(false)
    expect(mockSelection.setByMask).toHaveBeenCalledWith(2)
    expect(mockCharacter.pop).toHaveBeenCalledTimes(1)

    // Selection not covering minus sign preserves negative state
    vi.mocked(mockCharacter.pop).mockClear()
    vi.mocked(mockMask.getQuantity).mockReturnValueOnce(1)
    maskChars.value = ['-', '9', '9']
    maskData.add(0, '-', true)
    maskData.pop(1, 2, true)
    expect(mockFormat.isNegative()).toBe(true)
    expect(mockCharacter.pop).toHaveBeenCalledTimes(1)
  })

  it('should deduplicate static mask prefix digits in extra() when empty, and preserve non-matching or filled inputs', () => {
    maskChars.value = ['+', '7', ' ', '(', '*', '*', '*', ')']
    maskInfo.value = [{ index: 0, key: 4, char: '*' }]
    vi.mocked(mockSpecial.isSpecial).mockImplementation((char: string) => char === '*')
    vi.mocked(mockMatch.is).mockImplementation((char: string) => /[0-9]/.test(char))

    expect(maskData.extra(['+', '7', '9', '9', '9'])).toEqual(['+', '9', '9', '9'])
    expect(maskData.extra(['8', '9', '9', '9'])).toEqual(['8', '9', '9', '9'])

    // Invalid regex string handled safely via match.is() returning false without throwing SyntaxError
    vi.mocked(mockMatch.get).mockReturnValue('[a-z')
    vi.mocked(mockMatch.is).mockReturnValue(false)
    expect(() => maskData.extra(['a', 'b', 'c'])).not.toThrow()
    expect(maskData.extra(['a', 'b', 'c'])).toEqual(['a', 'b', 'c'])

    vi.mocked(mockCharacter.is).mockReturnValue(true)
    expect(maskData.extra(['+', '7', '9', '9', '9'])).toEqual(['+', '7', '9', '9', '9'])
  })

  it('should restore clamped selection in goSelection() via DesignLifecycleAbstract animation frame', () => {
    let queuedCallback: FrameRequestCallback | undefined
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      queuedCallback = callback
      return 401
    })
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

    inputElement.value = '12345'
    vi.mocked(mockSelection.getShift).mockReturnValue(8)
    vi.mocked(mockValueBasic.getLength).mockReturnValue(5)

    maskData.goSelection(false)
    expect(rafSpy).toHaveBeenCalledTimes(1)

    queuedCallback?.(16)

    expect(inputElement.selectionStart).toBe(5)
    expect(inputElement.selectionEnd).toBe(5)
    expect(cancelSpy).not.toHaveBeenCalled()

    inputElement.value = 'a🚀b'
    vi.mocked(mockSelection.getShift).mockReturnValue(2)
    vi.mocked(mockValueBasic.getLength).mockReturnValue(3)
    maskData.goSelection(false)
    queuedCallback?.(32)
    expect(inputElement.selectionStart).toBe(3)
    expect(inputElement.selectionEnd).toBe(3)
  })

  it('should cancel previous animation frame, coalesce pendingUpdateBuffer, and clean up on onUnmounted', () => {
    let queuedCallback: FrameRequestCallback | undefined
    let frameCounter = 100
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      queuedCallback = callback
      return ++frameCounter
    })
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

    maskData.goSelection(true)
    maskData.goSelection(false)
    expect(cancelSpy).toHaveBeenCalledWith(101)

    vi.mocked(mockBuffer.is).mockReturnValue(true)
    vi.mocked(mockBuffer.get).mockReturnValue(['7'])
    queuedCallback?.(16)
    expect(mockBuffer.resetChars).toHaveBeenCalledTimes(1)

    vi.mocked(mockBuffer.is).mockReturnValue(false)
    vi.mocked(mockEmit.go).mockClear()
    maskData.goSelection(true)
    maskData.onUnmounted()
    expect(cancelSpy).toHaveBeenCalledWith(103)

    maskData.goSelection(false)
    queuedCallback?.(32)
    expect(mockEmit.go).not.toHaveBeenCalled()
  })

  it('should reset buffer and cancel pending animation frame on reset() and flush queued chars on flushBuffer()', () => {
    let frameCounter = 200
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => ++frameCounter)
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

    maskData.goSelection(true)
    maskData.reset('')
    expect(cancelSpy).toHaveBeenCalledWith(201)
    expect(mockBuffer.reset).toHaveBeenCalledTimes(1)

    cancelSpy.mockClear()
    vi.mocked(mockBuffer.reset).mockClear()
    maskData.goSelection(true)
    expect(maskData.flushBuffer()).toBe(false)
    expect(cancelSpy).toHaveBeenCalledWith(202)
    expect(mockBuffer.reset).toHaveBeenCalledTimes(1)
    expect(mockEmit.go).not.toHaveBeenCalled()

    cancelSpy.mockClear()
    vi.mocked(mockBuffer.reset).mockClear()
    vi.mocked(mockBuffer.is).mockReturnValue(true)
    vi.mocked(mockBuffer.get).mockReturnValue(['7', '8'])
    const spyAdd = vi.spyOn(maskData, 'add')

    maskData.goSelection(true)
    expect(maskData.flushBuffer()).toBe(true)
    expect(cancelSpy).toHaveBeenCalledWith(203)
    expect(cancelSpy).toHaveBeenCalledWith(204)
    expect(mockBuffer.reset).toHaveBeenCalledTimes(1)
    expect(spyAdd).toHaveBeenCalledWith(1, ['7', '8'])
    expect(mockEmit.go).toHaveBeenCalledTimes(1)
  })

  it('should skip animation frame scheduling when unfocused or when requestAnimationFrame is unavailable (SSR)', () => {
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame')
    vi.mocked(mockFocus.is).mockReturnValue(false)
    maskData.goSelection(true)
    expect(rafSpy).not.toHaveBeenCalled()

    vi.mocked(mockFocus.is).mockReturnValue(true)
    vi.stubGlobal('requestAnimationFrame', undefined)
    expect(() => maskData.goSelection(true)).not.toThrow()
    expect(() => maskData.onUnmounted()).not.toThrow()
  })

  it('should apply syncSelection immediately when force=true even before focus listener propagates', () => {
    inputElement.value = '$0.00'
    inputElement.selectionStart = 5
    inputElement.selectionEnd = 5
    vi.mocked(mockFocus.is).mockReturnValue(false)
    vi.mocked(mockValueBasic.getLength).mockReturnValue(1)
    vi.mocked(mockSelection.getShift).mockReturnValue(1)

    maskData.syncSelection(false)
    expect(inputElement.selectionStart).toBe(5)

    maskData.syncSelection(true)
    expect(inputElement.selectionStart).toBe(1)
    expect(inputElement.selectionEnd).toBe(1)
  })

  it('should match public TypeScript method signatures', () => {
    expectTypeOf(maskData.add).returns.toEqualTypeOf<boolean>()
    expectTypeOf(maskData.reset).returns.toEqualTypeOf<MaskData>()
    expectTypeOf(maskData.extra).returns.toEqualTypeOf<string[]>()
    expectTypeOf(maskData.flushBuffer).returns.toEqualTypeOf<boolean>()
    expectTypeOf(maskData.goSelection).returns.toEqualTypeOf<MaskData>()
    expectTypeOf(maskData.pop).returns.toEqualTypeOf<MaskData>()
    expectTypeOf(maskData.syncSelection).returns.toEqualTypeOf<MaskData>()
  })
})

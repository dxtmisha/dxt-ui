// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, vi, beforeEach, afterEach } from 'vitest'
import { computed, ref } from 'vue'
import * as functional from '@dxtmisha/functional'
import { eventStopPropagation } from '@dxtmisha/functional'
import { MaskEvent } from '../MaskEvent'
import type { MaskBuffer } from '../MaskBuffer'
import type { MaskCharacterLength } from '../MaskCharacterLength'
import type { MaskControl } from '../MaskControl'
import type { MaskData } from '../MaskData'
import type { MaskEmit } from '../MaskEmit'
import type { MaskFocus } from '../MaskFocus'
import type { MaskRight } from '../MaskRight'
import type { MaskSelection } from '../MaskSelection'
import type { MaskValueBasic } from '../MaskValueBasic'

describe('MaskEvent', () => {
  let mockBuffer: MaskBuffer
  let mockFocus: MaskFocus
  let mockCharacterLength: MaskCharacterLength
  let mockControl: MaskControl
  let mockRight: MaskRight
  let mockSelection: MaskSelection
  let mockValueBasic: MaskValueBasic
  let mockEmit: MaskEmit
  let mockData: MaskData
  let maskEvent: MaskEvent
  let inputElement: HTMLInputElement
  let valueBasicItem: ReturnType<typeof ref<string>>
  let controlBasicValue: ReturnType<typeof ref<string>>

  beforeEach(() => {
    inputElement = document.createElement('input')
    inputElement.value = '123'
    inputElement.selectionStart = 0
    inputElement.selectionEnd = 0
    valueBasicItem = ref('123')
    controlBasicValue = ref('123')

    mockBuffer = {
      is: vi.fn().mockReturnValue(false),
      go: vi.fn().mockReturnValue(true),
      goStart: vi.fn()
    } as unknown as MaskBuffer

    mockFocus = {
      in: vi.fn(),
      out: vi.fn()
    } as unknown as MaskFocus

    mockCharacterLength = {
      is: vi.fn().mockReturnValue(true)
    } as unknown as MaskCharacterLength

    mockControl = {
      basic: computed(() => controlBasicValue.value ?? '')
    } as unknown as MaskControl

    mockRight = {
      isRight: vi.fn().mockReturnValue(false)
    } as unknown as MaskRight

    mockSelection = {
      getFirst: vi.fn().mockReturnValue(0),
      getNextKey: vi.fn().mockReturnValue(undefined),
      getShift: vi.fn().mockReturnValue(0)
    } as unknown as MaskSelection

    mockValueBasic = {
      getLength: vi.fn().mockReturnValue(3),
      getSelectionOffset: vi.fn((index: number, value = '') => (
        Array.from(value).slice(0, Math.max(0, index)).join('').length
      )),
      item: computed(() => valueBasicItem.value ?? '')
    } as unknown as MaskValueBasic

    mockEmit = {
      set: vi.fn().mockReturnThis(),
      setType: vi.fn().mockReturnThis(),
      go: vi.fn().mockReturnThis(),
      resetType: vi.fn().mockReturnThis()
    } as unknown as MaskEmit

    mockData = {
      add: vi.fn().mockReturnValue(true),
      pop: vi.fn().mockReturnThis(),
      reset: vi.fn().mockReturnThis(),
      extra: vi.fn((chars: readonly string[]) => [...chars])
    } as unknown as MaskData

    maskEvent = new MaskEvent(
      () => mockBuffer,
      () => mockCharacterLength,
      () => mockControl,
      () => mockData,
      () => mockEmit,
      () => mockFocus,
      () => mockRight,
      () => mockSelection,
      () => mockValueBasic
    )
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should handle onFocus and detect autofill mismatch against valueBasic', () => {
    const focusEvent = new FocusEvent('focus')
    Object.defineProperty(focusEvent, 'target', { value: inputElement })

    maskEvent.onFocus(focusEvent)

    expect(mockFocus.in).toHaveBeenCalled()
    expect(mockEmit.set).toHaveBeenCalledWith('focus', focusEvent)
    expect(mockEmit.go).toHaveBeenCalled()
    expect(mockData.reset).not.toHaveBeenCalled()

    inputElement.value = '999'
    maskEvent.onFocus(focusEvent)
    expect(mockData.reset).toHaveBeenCalledWith('999')
  })

  it('should not treat right-aligned placeholder control.basic value as browser autofill on focus', () => {
    vi.mocked(mockCharacterLength.is).mockReturnValue(false)
    valueBasicItem.value = ''
    controlBasicValue.value = '0.0'
    inputElement.value = '0.0'

    const focusEvent = new FocusEvent('focus')
    Object.defineProperty(focusEvent, 'target', { value: inputElement })

    maskEvent.onFocus(focusEvent)
    expect(mockData.reset).not.toHaveBeenCalled()

    inputElement.value = '123.45'
    maskEvent.onFocus(focusEvent)
    expect(mockData.reset).toHaveBeenCalledWith('123.45')
  })

  it('should handle onBlur and emit blur', () => {
    const blurEvent = new FocusEvent('blur')
    Object.defineProperty(blurEvent, 'target', { value: inputElement })

    maskEvent.onBlur(blurEvent)

    expect(mockFocus.out).toHaveBeenCalled()
    expect(mockEmit.set).toHaveBeenCalledWith('blur', blurEvent)
    expect(mockEmit.go).toHaveBeenCalled()
  })

  it('should handle onKeydown for Backspace and regular single character input including selection replacement', () => {
    inputElement.selectionStart = 2
    inputElement.selectionEnd = 2

    const backspaceEvent = new KeyboardEvent('keydown', { key: 'Backspace' })
    Object.defineProperty(backspaceEvent, 'target', { value: inputElement })
    maskEvent.onKeydown(backspaceEvent)
    expect(mockEmit.set).toHaveBeenCalledWith('keydown', backspaceEvent)
    expect(mockData.pop).toHaveBeenCalledWith(2, 2)

    inputElement.selectionStart = 1
    inputElement.selectionEnd = 1
    const digitEvent = new KeyboardEvent('keydown', { key: '5' })
    Object.defineProperty(digitEvent, 'target', { value: inputElement })
    maskEvent.onKeydown(digitEvent)
    expect(mockBuffer.go).toHaveBeenCalledWith('5')
    expect(mockData.add).toHaveBeenCalledWith(1, '5')

    inputElement.selectionStart = 0
    inputElement.selectionEnd = 2
    vi.mocked(mockSelection.getShift).mockReturnValue(0)
    const replaceEvent = new KeyboardEvent('keydown', { key: '8' })
    Object.defineProperty(replaceEvent, 'target', { value: inputElement })
    maskEvent.onKeydown(replaceEvent)
    expect(mockBuffer.goStart).toHaveBeenCalled()
    expect(mockData.pop).toHaveBeenCalledWith(0, 2)
    const emojiEvent = new KeyboardEvent('keydown', { key: '🚀' })
    Object.defineProperty(emojiEvent, 'target', { value: inputElement })
    inputElement.value = 'a🚀'
    inputElement.selectionStart = 3
    inputElement.selectionEnd = 3
    maskEvent.onKeydown(emojiEvent)
    expect(mockBuffer.go).toHaveBeenCalledWith('🚀')
    expect(mockData.add).toHaveBeenCalledWith(2, '🚀')

    const emojiBackspace = new KeyboardEvent('keydown', { key: 'Backspace' })
    Object.defineProperty(emojiBackspace, 'target', { value: inputElement })
    maskEvent.onKeydown(emojiBackspace)
    expect(mockData.pop).toHaveBeenCalledWith(2, 2)
  })

  it('should handle onKeydown for Delete on selection, before negative sign/prefix, over delimiters, and at end', () => {
    inputElement.selectionStart = 0
    inputElement.selectionEnd = 3
    const rangeDelete = new KeyboardEvent('keydown', { key: 'Delete' })
    Object.defineProperty(rangeDelete, 'target', { value: inputElement })
    maskEvent.onKeydown(rangeDelete)
    expect(mockData.pop).toHaveBeenCalledWith(0, 3)

    vi.mocked(mockData.pop).mockClear()
    vi.mocked(mockSelection.getFirst).mockReturnValue(1)
    inputElement.selectionStart = 0
    inputElement.selectionEnd = 0
    const prefixDelete = new KeyboardEvent('keydown', { key: 'Delete' })
    Object.defineProperty(prefixDelete, 'target', { value: inputElement })
    maskEvent.onKeydown(prefixDelete)
    expect(mockData.pop).toHaveBeenCalledWith(1, 1)

    vi.mocked(mockData.pop).mockClear()
    vi.mocked(mockSelection.getFirst).mockReturnValue(0)
    vi.mocked(mockSelection.getNextKey).mockReturnValueOnce(2)
    vi.mocked(mockValueBasic.getLength).mockReturnValue(3)
    inputElement.selectionStart = 1
    inputElement.selectionEnd = 1
    const forwardDelete = new KeyboardEvent('keydown', { key: 'Delete' })
    Object.defineProperty(forwardDelete, 'target', { value: inputElement })
    maskEvent.onKeydown(forwardDelete)
    expect(mockSelection.getNextKey).toHaveBeenCalledWith(1)
    expect(mockData.pop).toHaveBeenCalledWith(2, 3)

    vi.mocked(mockData.pop).mockClear()
    vi.mocked(mockSelection.getNextKey).mockReturnValueOnce(undefined)
    inputElement.selectionStart = 3
    inputElement.selectionEnd = 3
    const endDelete = new KeyboardEvent('keydown', { key: 'Delete' })
    Object.defineProperty(endDelete, 'target', { value: inputElement })
    maskEvent.onKeydown(endDelete)
    expect(mockData.pop).not.toHaveBeenCalled()
  })

  it('should cut only when a non-empty text selection exists and ignore Cmd+X / Ctrl+X with collapsed caret', async () => {
    const writeSpy = vi.spyOn(functional, 'writeClipboardData').mockResolvedValue(undefined)

    // Collapsed caret (start === end > 0): must NOT delete or overwrite clipboard
    inputElement.selectionStart = 2
    inputElement.selectionEnd = 2
    const collapsedCutEvent = new KeyboardEvent('keydown', { key: 'x', metaKey: true })
    Object.defineProperty(collapsedCutEvent, 'target', { value: inputElement })

    maskEvent.onKeydown(collapsedCutEvent)
    expect(mockData.pop).not.toHaveBeenCalled()
    expect(writeSpy).not.toHaveBeenCalled()

    // Active range selection (start !== end): cuts selected slice
    inputElement.selectionStart = 0
    inputElement.selectionEnd = 2
    const rangeCutEvent = new KeyboardEvent('keydown', { key: 'x', ctrlKey: true })
    Object.defineProperty(rangeCutEvent, 'target', { value: inputElement })

    maskEvent.onKeydown(rangeCutEvent)
    expect(mockData.pop).toHaveBeenCalledWith(0, 2)
    expect(writeSpy).toHaveBeenCalledWith('12')
  })

  it('should handle onKeyup for arrow keys and onClick including right-alignment and start clamping', () => {
    vi.mocked(mockRight.isRight).mockReturnValue(true)
    vi.mocked(mockValueBasic.getLength).mockReturnValue(2)
    vi.mocked(mockSelection.getFirst).mockReturnValue(1)

    inputElement.selectionStart = 3
    inputElement.selectionEnd = 3
    const keyupEvent = new KeyboardEvent('keyup', { key: 'ArrowRight' })
    Object.defineProperty(keyupEvent, 'target', { value: inputElement })

    maskEvent.onKeyup(keyupEvent)
    expect(mockEmit.set).toHaveBeenCalledWith('keyup', keyupEvent)
    expect(inputElement.selectionStart).toBe(2)
    expect(inputElement.selectionEnd).toBe(2)

    inputElement.selectionStart = 0
    inputElement.selectionEnd = 0
    const clickEvent = new MouseEvent('click')
    Object.defineProperty(clickEvent, 'target', { value: inputElement })

    maskEvent.onClick(clickEvent)
    expect(inputElement.selectionStart).toBe(1)
    expect(inputElement.selectionEnd).toBe(1)
  })

  it('should handle onBeforeinput by triggering makeChange and stopping propagation for handled keydowns', () => {
    const keydownEvent = new KeyboardEvent('keydown', { key: '5' })
    Object.defineProperty(keydownEvent, 'target', { value: inputElement })
    maskEvent.onKeydown(keydownEvent)

    const beforeInputEvent = new InputEvent('beforeinput', { cancelable: true, data: '5' })
    Object.defineProperty(beforeInputEvent, 'target', { value: inputElement })
    maskEvent.onBeforeinput(beforeInputEvent)

    expect(beforeInputEvent.defaultPrevented).toBe(true)
    expect(mockEmit.set).toHaveBeenCalledWith('input', beforeInputEvent)
  })

  it('should suppress input emission on beforeinput for no-op Delete/Backspace while still blocking native edit', () => {
    // 1. Delete before non-numeric prefix (pop does not mutate control.basic)
    vi.mocked(mockSelection.getFirst).mockReturnValue(4)
    controlBasicValue.value = '+7 (999)'
    inputElement.selectionStart = 0
    inputElement.selectionEnd = 0
    const prefixDelete = new KeyboardEvent('keydown', { key: 'Delete' })
    Object.defineProperty(prefixDelete, 'target', { value: inputElement })
    maskEvent.onKeydown(prefixDelete)

    vi.mocked(mockEmit.set).mockClear()
    const beforePrefixDelete = new InputEvent('beforeinput', { cancelable: true, inputType: 'deleteContentForward' })
    Object.defineProperty(beforePrefixDelete, 'target', { value: inputElement })
    maskEvent.onBeforeinput(beforePrefixDelete)
    expect(beforePrefixDelete.defaultPrevented).toBe(true)
    expect(mockEmit.set).not.toHaveBeenCalledWith('input', beforePrefixDelete)

    // 2. Backspace at first special key when value does not change
    inputElement.selectionStart = 4
    inputElement.selectionEnd = 4
    const firstBackspace = new KeyboardEvent('keydown', { key: 'Backspace' })
    Object.defineProperty(firstBackspace, 'target', { value: inputElement })
    maskEvent.onKeydown(firstBackspace)

    vi.mocked(mockEmit.set).mockClear()
    const beforeFirstBackspace = new InputEvent('beforeinput', { cancelable: true, inputType: 'deleteContentBackward' })
    Object.defineProperty(beforeFirstBackspace, 'target', { value: inputElement })
    maskEvent.onBeforeinput(beforeFirstBackspace)
    expect(beforeFirstBackspace.defaultPrevented).toBe(true)
    expect(mockEmit.set).not.toHaveBeenCalledWith('input', beforeFirstBackspace)

    // 3. Delete at end of value (nextKey undefined)
    vi.mocked(mockSelection.getFirst).mockReturnValue(0)
    vi.mocked(mockSelection.getNextKey).mockReturnValueOnce(undefined)
    inputElement.selectionStart = 3
    inputElement.selectionEnd = 3
    const endDelete = new KeyboardEvent('keydown', { key: 'Delete' })
    Object.defineProperty(endDelete, 'target', { value: inputElement })
    maskEvent.onKeydown(endDelete)

    vi.mocked(mockEmit.set).mockClear()
    const beforeEndDelete = new InputEvent('beforeinput', { cancelable: true, inputType: 'deleteContentForward' })
    Object.defineProperty(beforeEndDelete, 'target', { value: inputElement })
    maskEvent.onBeforeinput(beforeEndDelete)
    expect(beforeEndDelete.defaultPrevented).toBe(true)
    expect(mockEmit.set).not.toHaveBeenCalledWith('input', beforeEndDelete)

    // 4. Delete before negative sign that DOES mutate control.basic must emit input
    vi.mocked(mockSelection.getFirst).mockReturnValue(1)
    controlBasicValue.value = '-12'
    vi.mocked(mockData.pop).mockImplementationOnce(() => {
      controlBasicValue.value = '12'
      return mockData
    })
    inputElement.selectionStart = 0
    inputElement.selectionEnd = 0
    const minusDelete = new KeyboardEvent('keydown', { key: 'Delete' })
    Object.defineProperty(minusDelete, 'target', { value: inputElement })
    maskEvent.onKeydown(minusDelete)

    vi.mocked(mockEmit.set).mockClear()
    const beforeMinusDelete = new InputEvent('beforeinput', { cancelable: true, inputType: 'deleteContentForward' })
    Object.defineProperty(beforeMinusDelete, 'target', { value: inputElement })
    maskEvent.onBeforeinput(beforeMinusDelete)
    expect(beforeMinusDelete.defaultPrevented).toBe(true)
    expect(mockEmit.set).toHaveBeenCalledWith('input', beforeMinusDelete)
  })

  it('should handle onChange by resetting value and emitting change', () => {
    const changeEvent = new Event('change')
    Object.defineProperty(changeEvent, 'target', { value: inputElement })

    maskEvent.onChange(changeEvent)

    expect(mockData.reset).toHaveBeenCalledWith('123')
    expect(mockEmit.set).toHaveBeenCalledWith('change', changeEvent)
  })

  it('should handle onPaste for collapsed caret, selection replacement, stopped events, and clipboard errors', async () => {
    const stoppedPaste = new Event('paste', { cancelable: true }) as ClipboardEvent
    stoppedPaste.preventDefault()
    maskEvent.onPaste(stoppedPaste)
    expect(mockData.add).not.toHaveBeenCalled()

    const clipboardSpy = vi.spyOn(functional, 'getClipboardData').mockResolvedValue('45')
    inputElement.selectionStart = 1
    inputElement.selectionEnd = 1
    const pasteEvent = new Event('paste', { cancelable: true }) as ClipboardEvent
    Object.defineProperty(pasteEvent, 'target', { value: inputElement })

    maskEvent.onPaste(pasteEvent)
    await Promise.resolve()
    await Promise.resolve()

    expect(mockData.add).toHaveBeenCalledWith(1, ['4', '5'])
    expect(mockEmit.set).toHaveBeenCalledWith('paste', pasteEvent)

    inputElement.selectionStart = 0
    inputElement.selectionEnd = 2
    const replacePaste = new Event('paste', { cancelable: true }) as ClipboardEvent
    Object.defineProperty(replacePaste, 'target', { value: inputElement })
    maskEvent.onPaste(replacePaste)
    await Promise.resolve()
    await Promise.resolve()

    expect(mockData.pop).toHaveBeenCalledWith(0, 2)

    const errorSpy = vi.spyOn(functional.ErrorCenter, 'on').mockImplementation(() => undefined)
    clipboardSpy.mockRejectedValueOnce(new Error('Clipboard denied'))
    const failingPaste = new Event('paste', { cancelable: true }) as ClipboardEvent
    Object.defineProperty(failingPaste, 'target', { value: inputElement })

    maskEvent.onPaste(failingPaste)
    await Promise.resolve()
    await Promise.resolve()

    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'clipboard',
      code: 'error'
    }))

    // Ignore resolved paste when input becomes disabled or readOnly asynchronously
    vi.mocked(mockData.add).mockClear()
    vi.mocked(mockEmit.set).mockClear()
    let resolveClipboard!: (text: string) => void
    clipboardSpy.mockReturnValueOnce(new Promise<string>((resolve) => {
      resolveClipboard = resolve
    }))
    const asyncPaste = new Event('paste', { cancelable: true }) as ClipboardEvent
    Object.defineProperty(asyncPaste, 'target', { value: inputElement })
    maskEvent.onPaste(asyncPaste)
    inputElement.readOnly = true
    resolveClipboard('99')
    await Promise.resolve()
    await Promise.resolve()
    expect(mockData.add).not.toHaveBeenCalled()
    expect(mockEmit.set).not.toHaveBeenCalledWith('paste', asyncPaste)
  })

  it('should handle onAnimationstart for browser autofill', () => {
    const animationEvent = new Event('animationstart') as AnimationEvent
    Object.defineProperty(animationEvent, 'animationName', { value: 'onautofillstart' })
    Object.defineProperty(animationEvent, 'target', { value: inputElement })

    maskEvent.onAnimationstart(animationEvent)

    expect(mockData.reset).toHaveBeenCalledWith('123')
  })

  it('should skip onInput and onAnimationstart when eventStopPropagation() was called on a non-cancelable event', () => {
    const inputEvent = new InputEvent('input', { cancelable: false, inputType: 'insertReplacementText' })
    Object.defineProperty(inputEvent, 'target', { value: inputElement })
    eventStopPropagation(inputEvent)

    maskEvent.onInput(inputEvent)
    expect(mockData.reset).not.toHaveBeenCalled()
    expect(mockEmit.set).not.toHaveBeenCalled()

    const animationEvent = new Event('animationstart', { cancelable: false }) as AnimationEvent
    Object.defineProperty(animationEvent, 'animationName', { value: 'onautofillstart' })
    Object.defineProperty(animationEvent, 'target', { value: inputElement })
    eventStopPropagation(animationEvent)

    maskEvent.onAnimationstart(animationEvent)
    expect(mockData.reset).not.toHaveBeenCalled()
  })

  it('should emit change onBlur after a modification and apply autofill onInput', () => {
    const inputEvent = new InputEvent('input', { inputType: 'insertReplacementText' })
    Object.defineProperty(inputEvent, 'target', { value: inputElement })

    maskEvent.onInput(inputEvent)
    expect(mockData.reset).toHaveBeenCalledWith('123')
    expect(mockEmit.set).toHaveBeenCalledWith('input', inputEvent)

    const blurEvent = new FocusEvent('blur')
    Object.defineProperty(blurEvent, 'target', { value: inputElement })
    maskEvent.onBlur(blurEvent)

    expect(mockEmit.setType).toHaveBeenCalledWith('change')
    expect(mockFocus.out).toHaveBeenCalled()
  })

  it('should handle Unidentified keydown for insertion, Android Backspace without undo reset, and buffered typing without duplication', () => {
    // 1. Standard Android insertion
    inputElement.selectionStart = 1
    inputElement.selectionEnd = 1
    const keydownInsert = new KeyboardEvent('keydown', { key: 'Unidentified' })
    Object.defineProperty(keydownInsert, 'target', { value: inputElement })
    maskEvent.onKeydown(keydownInsert)

    const inputInsert = new InputEvent('input', { data: '7', inputType: 'insertText' })
    Object.defineProperty(inputInsert, 'target', { value: inputElement })
    maskEvent.onInput(inputInsert)

    expect(mockBuffer.go).toHaveBeenCalledWith('7')
    expect(mockData.add).toHaveBeenCalledWith(1, '7')
    expect(mockData.reset).not.toHaveBeenCalled()

    // 2. Android Backspace (data: null, value shrunk): must call pop() and NOT undo via reset()
    vi.mocked(mockData.pop).mockClear()
    vi.mocked(mockData.reset).mockClear()
    inputElement.value = '+7 (999) '
    inputElement.selectionStart = 9
    inputElement.selectionEnd = 9

    const keydownBackspace = new KeyboardEvent('keydown', { key: 'Unidentified' })
    Object.defineProperty(keydownBackspace, 'target', { value: inputElement })
    maskEvent.onKeydown(keydownBackspace)

    inputElement.value = '+7 (999)'
    const inputBackspace = new InputEvent('input', { data: null, inputType: 'deleteContentBackward' })
    Object.defineProperty(inputBackspace, 'target', { value: inputElement })
    maskEvent.onInput(inputBackspace)

    expect(mockData.pop).toHaveBeenCalledWith(9, 9)
    expect(mockData.reset).not.toHaveBeenCalled()

    // 3. Android rapid typing where buffer.go() queues char and returns false: must NOT reset()
    vi.mocked(mockData.add).mockClear()
    vi.mocked(mockData.reset).mockClear()
    vi.mocked(mockBuffer.go).mockReturnValueOnce(false)
    inputElement.value = '123'
    inputElement.selectionStart = 3
    inputElement.selectionEnd = 3

    const keydownBuffered = new KeyboardEvent('keydown', { key: 'Unidentified' })
    Object.defineProperty(keydownBuffered, 'target', { value: inputElement })
    maskEvent.onKeydown(keydownBuffered)

    const inputBuffered = new InputEvent('input', { data: '4', inputType: 'insertText' })
    Object.defineProperty(inputBuffered, 'target', { value: inputElement })
    maskEvent.onInput(inputBuffered)

    expect(mockData.add).not.toHaveBeenCalled()
    expect(mockData.reset).not.toHaveBeenCalled()
  })

  it('should not intercept IME composition events and should apply composed value on compositionend', () => {
    inputElement.selectionStart = 1
    inputElement.selectionEnd = 1

    const processKeydown = new KeyboardEvent('keydown', { key: 'Process', isComposing: true })
    Object.defineProperty(processKeydown, 'target', { value: inputElement })
    maskEvent.onKeydown(processKeydown)

    const composingCharKeydown = new KeyboardEvent('keydown', { key: 'a', isComposing: true })
    Object.defineProperty(composingCharKeydown, 'target', { value: inputElement })
    maskEvent.onKeydown(composingCharKeydown)

    const composingBackspace = new KeyboardEvent('keydown', { key: 'Backspace', isComposing: true })
    Object.defineProperty(composingBackspace, 'target', { value: inputElement })
    maskEvent.onKeydown(composingBackspace)

    const beforeInputEvent = new InputEvent('beforeinput', {
      cancelable: true,
      data: 'â',
      inputType: 'insertCompositionText',
      isComposing: true
    })
    Object.defineProperty(beforeInputEvent, 'target', { value: inputElement })
    maskEvent.onBeforeinput(beforeInputEvent)

    const composingInputEvent = new InputEvent('input', {
      data: 'â',
      inputType: 'insertCompositionText',
      isComposing: true
    })
    Object.defineProperty(composingInputEvent, 'target', { value: inputElement })
    maskEvent.onInput(composingInputEvent)

    expect(beforeInputEvent.defaultPrevented).toBe(false)
    expect(mockData.add).not.toHaveBeenCalled()
    expect(mockData.pop).not.toHaveBeenCalled()
    expect(mockData.reset).not.toHaveBeenCalled()

    inputElement.value = 'việt'
    const compositionEndEvent = new CompositionEvent('compositionend', { data: 'việt' })
    Object.defineProperty(compositionEndEvent, 'target', { value: inputElement })
    maskEvent.onCompositionend(compositionEndEvent)

    expect(mockData.reset).toHaveBeenCalledWith('việt')
    expect(mockEmit.set).toHaveBeenCalledWith('input', compositionEndEvent)
  })

  it.each([
    { state: 'readOnly' as const },
    { state: 'disabled' as const }
  ])('should block all mutating events when target input is $state', async ({ state }) => {
    inputElement[state] = true
    inputElement.selectionStart = 0
    inputElement.selectionEnd = 2
    const writeSpy = vi.spyOn(functional, 'writeClipboardData').mockResolvedValue(undefined)
    const clipboardSpy = vi.spyOn(functional, 'getClipboardData').mockResolvedValue('99')

    const keydownChar = new KeyboardEvent('keydown', { key: '9' })
    Object.defineProperty(keydownChar, 'target', { value: inputElement })
    maskEvent.onKeydown(keydownChar)

    const keydownBackspace = new KeyboardEvent('keydown', { key: 'Backspace' })
    Object.defineProperty(keydownBackspace, 'target', { value: inputElement })
    maskEvent.onKeydown(keydownBackspace)

    const keydownCut = new KeyboardEvent('keydown', { key: 'x', ctrlKey: true })
    Object.defineProperty(keydownCut, 'target', { value: inputElement })
    maskEvent.onKeydown(keydownCut)

    const beforeInputEvent = new InputEvent('beforeinput', { cancelable: true, data: '9' })
    Object.defineProperty(beforeInputEvent, 'target', { value: inputElement })
    maskEvent.onBeforeinput(beforeInputEvent)

    const inputEvent = new InputEvent('input', { data: '9', inputType: 'insertReplacementText' })
    Object.defineProperty(inputEvent, 'target', { value: inputElement })
    maskEvent.onInput(inputEvent)

    const pasteEvent = new Event('paste', { cancelable: true }) as ClipboardEvent
    Object.defineProperty(pasteEvent, 'target', { value: inputElement })
    maskEvent.onPaste(pasteEvent)
    await Promise.resolve()

    const compositionEndEvent = new CompositionEvent('compositionend', { data: '9' })
    Object.defineProperty(compositionEndEvent, 'target', { value: inputElement })
    maskEvent.onCompositionend(compositionEndEvent)

    const changeEvent = new Event('change')
    Object.defineProperty(changeEvent, 'target', { value: inputElement })
    maskEvent.onChange(changeEvent)

    const animationEvent = new Event('animationstart') as AnimationEvent
    Object.defineProperty(animationEvent, 'animationName', { value: 'onautofillstart' })
    Object.defineProperty(animationEvent, 'target', { value: inputElement })
    maskEvent.onAnimationstart(animationEvent)

    inputElement.value = '999'
    const focusEvent = new FocusEvent('focus')
    Object.defineProperty(focusEvent, 'target', { value: inputElement })
    maskEvent.onFocus(focusEvent)

    expect(mockData.add).not.toHaveBeenCalled()
    expect(mockData.pop).not.toHaveBeenCalled()
    expect(mockData.reset).not.toHaveBeenCalled()
    expect(mockBuffer.go).not.toHaveBeenCalled()
    expect(mockBuffer.goStart).not.toHaveBeenCalled()
    expect(writeSpy).not.toHaveBeenCalled()
    expect(clipboardSpy).not.toHaveBeenCalled()
    expect(beforeInputEvent.defaultPrevented).toBe(false)
    expect(pasteEvent.defaultPrevented).toBe(false)
  })

  it('should match public TypeScript handler signatures', () => {
    expectTypeOf(maskEvent.onFocus).toEqualTypeOf<(event: FocusEvent) => void>()
    expectTypeOf(maskEvent.onBlur).toEqualTypeOf<(event: FocusEvent) => void>()
    expectTypeOf(maskEvent.onKeydown).toEqualTypeOf<(event: KeyboardEvent) => void>()
    expectTypeOf(maskEvent.onKeyup).toEqualTypeOf<(event: KeyboardEvent) => void>()
    expectTypeOf(maskEvent.onBeforeinput).toEqualTypeOf<(event: InputEvent) => void>()
    expectTypeOf(maskEvent.onInput).toEqualTypeOf<(event: InputEvent) => void>()
    expectTypeOf(maskEvent.onPaste).toEqualTypeOf<(event: ClipboardEvent) => void>()
    expectTypeOf(maskEvent.onCompositionend).toEqualTypeOf<(event: CompositionEvent) => void>()
    expectTypeOf(maskEvent.onChange).toEqualTypeOf<(event: Event) => void>()
    expectTypeOf(maskEvent.onAnimationstart).toEqualTypeOf<(event: AnimationEvent) => void>()
    expectTypeOf(maskEvent.onClick).toEqualTypeOf<(event: MouseEvent) => void>()
  })
})

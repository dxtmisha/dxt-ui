// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest'
import { shallowRef } from 'vue'
import * as functional from '@dxtmisha/functional'
import { InputCodeItemEvent } from '../InputCodeItemEvent'
import { InputCodeItemGo } from '../InputCodeItemGo'
import { InputCodeItemValue } from '../InputCodeItemValue'

describe('InputCodeItemEvent', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createMocks = (filled: boolean = false) => {
    const mockValue = new InputCodeItemValue(shallowRef())
    const valueIsMock = vi.spyOn(mockValue, 'is').mockReturnValue(filled)
    vi.spyOn(mockValue, 'set')
    const mockGo = new InputCodeItemGo({}, shallowRef())
    vi.spyOn(mockGo, 'selection')
    vi.spyOn(mockGo, 'focusToPreviousEmpty')
    vi.spyOn(mockGo, 'focusToPrevious').mockImplementation(() => undefined)
    vi.spyOn(mockGo, 'focusToNext').mockImplementation(() => undefined)
    vi.spyOn(mockGo, 'focusToNextEmpty')
    vi.spyOn(mockGo, 'next')
    vi.spyOn(mockGo, 'back')

    return { valueIsMock, mockValue, mockGo }
  }

  it('should trigger onFocus and onClick appropriately', () => {
    const { valueIsMock, mockValue, mockGo } = createMocks(true)
    const emits = vi.fn()
    const eventHandler = new InputCodeItemEvent({}, () => mockGo, () => mockValue, emits)

    eventHandler.onFocus()
    expect(emits).toHaveBeenCalledWith('focus', 'none')
    expect(mockGo.selection).toHaveBeenCalledTimes(1)

    valueIsMock.mockReturnValue(false)
    eventHandler.onFocus()
    expect(mockGo.focusToPreviousEmpty).toHaveBeenCalledTimes(1)

    valueIsMock.mockReturnValue(true)
    eventHandler.onClick()
    expect(mockGo.focusToNextEmpty).toHaveBeenCalledTimes(1)
  })

  it('guards IME and clears the current character before navigating back', () => {
    const { mockValue, mockGo } = createMocks(true)
    const emits = vi.fn()
    mockValue.set('7')
    const eventHandler = new InputCodeItemEvent(
      { index: 2, match: /[0-9]/ },
      () => mockGo,
      () => mockValue,
      emits
    )

    // IME composing must exit early
    const composingEvent = new KeyboardEvent('keydown', { key: 'Backspace', isComposing: true })
    eventHandler.onKeydown(composingEvent)
    expect(mockGo.back).not.toHaveBeenCalled()

    // Arrows
    const eventPrev = new KeyboardEvent('keydown', { key: 'ArrowLeft' })
    const prevSpy = vi.spyOn(eventPrev, 'preventDefault')
    eventHandler.onKeydown(eventPrev)
    expect(mockGo.focusToPrevious).toHaveBeenCalledTimes(1)
    expect(prevSpy).toHaveBeenCalledTimes(1)

    const eventNext = new KeyboardEvent('keydown', { key: 'ArrowRight' })
    const nextSpy = vi.spyOn(eventNext, 'preventDefault')
    eventHandler.onKeydown(eventNext)
    expect(mockGo.focusToNext).toHaveBeenCalledTimes(1)
    expect(nextSpy).toHaveBeenCalledTimes(1)

    const deletion = new KeyboardEvent('keydown', { key: 'Backspace', cancelable: true })
    eventHandler.onKeydown(deletion)
    expect(deletion.defaultPrevented).toBe(true)
    expect(mockValue.get()).toBe('')
    expect(emits.mock.calls).toEqual([['backspace', 2], ['input', 2, '']])
    expect(mockGo.back).toHaveBeenCalledOnce()
    expect(emits).toHaveBeenCalledBefore(vi.mocked(mockGo.back))
  })

  it('moves back from an empty cell without deleting a character from the newly focused cell', () => {
    const { mockValue, mockGo } = createMocks()
    const emits = vi.fn()
    const handler = new InputCodeItemEvent({ index: 1 }, () => mockGo, () => mockValue, emits)
    const event = new KeyboardEvent('keydown', { key: 'Backspace', cancelable: true })
    handler.onKeydown(event)
    expect(event.defaultPrevented).toBe(true)
    expect(mockGo.back).toHaveBeenCalledOnce()
    expect(emits).not.toHaveBeenCalled()
  })

  it('should handle single character input, multi-character input as paste, and clipboard paste', async () => {
    const { valueIsMock, mockValue, mockGo } = createMocks(true)
    const emits = vi.fn()
    const eventHandler = new InputCodeItemEvent(
      { index: 0 },
      () => mockGo,
      () => mockValue,
      emits
    )

    const singleInput = document.createElement('input')
    singleInput.addEventListener('input', eventHandler.onInput)
    singleInput.value = '5'
    singleInput.dispatchEvent(new InputEvent('input'))

    expect(mockValue.set).toHaveBeenCalledWith('5')
    expect(emits).toHaveBeenCalledWith('input', 0, '5')
    expect(mockGo.next).toHaveBeenCalledTimes(1)

    valueIsMock.mockReturnValue(false)
    singleInput.value = '1234'
    singleInput.dispatchEvent(new InputEvent('input'))
    expect(singleInput.value).toBe('5')
    expect(mockGo.next).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledWith('paste', 0, '1234')

    vi.spyOn(functional, 'getClipboardData').mockResolvedValue('9876')
    singleInput.addEventListener('paste', eventHandler.onPaste)
    expect(singleInput.dispatchEvent(new Event('paste', { cancelable: true }))).toBe(false)
    await Promise.resolve()
    expect(emits).toHaveBeenCalledWith('paste', 0, '9876')
  })

  it('uses event.data for insertText when a filled cell receives input without selection', () => {
    const { mockValue, mockGo } = createMocks(true)
    const emits = vi.fn()
    const eventHandler = new InputCodeItemEvent(
      { index: 0 },
      () => mockGo,
      () => mockValue,
      emits
    )
    const input = document.createElement('input')
    input.addEventListener('input', eventHandler.onInput)

    mockValue.set('1')
    input.value = '12'
    input.dispatchEvent(new InputEvent('input', { inputType: 'insertText', data: '2' }))
    expect(mockValue.get()).toBe('2')
    expect(input.value).toBe('2')
    expect(emits).toHaveBeenLastCalledWith('input', 0, '2')
    expect(mockGo.next).toHaveBeenCalledTimes(1)

    input.value = '22'
    input.dispatchEvent(new InputEvent('input', { inputType: 'insertText', data: '2' }))
    expect(mockValue.get()).toBe('2')
    expect(input.value).toBe('2')
    expect(emits).toHaveBeenLastCalledWith('input', 0, '2')
    expect(mockGo.next).toHaveBeenCalledTimes(2)

    input.value = '2a'
    input.dispatchEvent(new InputEvent('input', { inputType: 'insertText', data: 'a' }))
    expect(mockValue.get()).toBe('2')
    expect(input.value).toBe('2')
    expect(emits).toHaveBeenCalledTimes(2)

    input.value = '25678'
    input.dispatchEvent(new InputEvent('input', { inputType: 'insertText', data: '5678' }))
    expect(mockValue.get()).toBe('2')
    expect(input.value).toBe('2')
    expect(emits).toHaveBeenLastCalledWith('paste', 0, '5678')
  })

  it.each([/[0-9]/g, /[0-9]/y])('validates repeated input without mutating %s', (match) => {
    const { mockGo } = createMocks()
    const value = new InputCodeItemValue(shallowRef())
    const emits = vi.fn()
    const handler = new InputCodeItemEvent({ match, index: 0 }, () => mockGo, () => value, emits)
    const input = document.createElement('input')
    input.addEventListener('input', handler.onInput)
    match.lastIndex = 1

    for (const text of ['0', '7', 'x', 'á', '中', ' ']) {
      input.value = text
      input.dispatchEvent(new InputEvent('input'))
    }

    expect(value.get()).toBe('7')
    expect(input.value).toBe('7')
    expect(emits.mock.calls).toEqual([['input', 0, '0'], ['input', 0, '7']])
    expect(mockGo.next).toHaveBeenCalledTimes(2)
    expect(match.lastIndex).toBe(1)
    match.lastIndex = 0

    input.value = ''
    input.dispatchEvent(new InputEvent('input'))
    expect(value.is()).toBe(false)
    expect(emits).toHaveBeenLastCalledWith('input', 0, '')
    expect(mockGo.next).toHaveBeenCalledTimes(2)
  })

  it('ignores IME edits and restores cancelled or invalid composition without navigation', () => {
    const { mockGo, mockValue } = createMocks(true)
    const emits = vi.fn()
    const handler = new InputCodeItemEvent({ index: 'pin' }, () => mockGo, () => mockValue, emits)
    const input = document.createElement('input')
    input.addEventListener('input', handler.onInput)
    input.addEventListener('compositionend', handler.onCompositionend)
    mockValue.set('7')

    for (const data of ['', 'á', '文']) {
      input.value = 'a'
      input.dispatchEvent(new InputEvent('input', { isComposing: true }))
      expect(input.value).toBe('a')
      expect(mockValue.get()).toBe('7')
      input.dispatchEvent(new CompositionEvent('compositionend', { data }))
      expect(input.value).toBe('7')
    }

    expect(emits).not.toHaveBeenCalled()
    expect(mockGo.next).not.toHaveBeenCalled()
    input.value = '12'
    input.dispatchEvent(new CompositionEvent('compositionend', { data: '12' }))
    expect(emits.mock.calls).toEqual([['paste', 'pin', '12']])
    expect(input.value).toBe('7')
  })

  it.each(['Tab', 'Enter', 'Escape', 'Backspace', 'ArrowRight', 'ArrowLeft'])('leaves %s to the IME', (key) => {
    const { mockGo, mockValue } = createMocks(true)
    const handler = new InputCodeItemEvent({}, () => mockGo, () => mockValue)
    const event = new KeyboardEvent('keydown', { key, isComposing: true, cancelable: true })
    handler.onKeydown(event)
    expect(event.defaultPrevented).toBe(false)
    expect(mockGo.back).not.toHaveBeenCalled()
    expect(mockGo.focusToNext).not.toHaveBeenCalled()
    expect(mockGo.focusToPrevious).not.toHaveBeenCalled()
  })

  it('reports clipboard failures without emitting a partial paste', async () => {
    const { mockGo, mockValue } = createMocks()
    const emits = vi.fn()
    const handler = new InputCodeItemEvent({}, () => mockGo, () => mockValue, emits)
    const input = document.createElement('input')
    const failure = new Error('unavailable')
    vi.spyOn(functional, 'getClipboardData').mockRejectedValue(failure)
    const report = vi.spyOn(functional.ErrorCenter, 'on').mockImplementation(() => undefined)
    input.addEventListener('paste', handler.onPaste)
    input.dispatchEvent(new Event('paste'))
    await Promise.resolve()
    await Promise.resolve()
    expect(report).toHaveBeenCalledWith({ group: 'clipboard', code: 'error', details: failure })
    expect(emits).not.toHaveBeenCalled()
  })

  it('should handle Backspace, ArrowLeft, ArrowRight, and ignore multi-character keys like F1 under alphanumeric match', () => {
    const { mockValue, mockGo } = createMocks(true)
    const emits = vi.fn()

    const eventHandler = new InputCodeItemEvent(
      { index: 1, match: /[a-zA-Z0-9]/ },
      () => mockGo,
      () => mockValue,
      emits
    )

    eventHandler.onKeydown(new KeyboardEvent('keydown', { key: 'Backspace' }))
    expect(mockGo.back).toHaveBeenCalledTimes(1)

    const leftEvent = new KeyboardEvent('keydown', { key: 'ArrowLeft' })
    const leftPreventSpy = vi.spyOn(leftEvent, 'preventDefault')
    eventHandler.onKeydown(leftEvent)
    expect(mockGo.focusToPrevious).toHaveBeenCalledTimes(1)
    expect(leftPreventSpy).toHaveBeenCalledTimes(1)

    const rightEvent = new KeyboardEvent('keydown', { key: 'ArrowRight' })
    const rightPreventSpy = vi.spyOn(rightEvent, 'preventDefault')
    eventHandler.onKeydown(rightEvent)
    expect(mockGo.focusToNext).toHaveBeenCalledTimes(1)
    expect(rightPreventSpy).toHaveBeenCalledTimes(1)

    const f1Event = new KeyboardEvent('keydown', { key: 'F1', cancelable: true })
    const f1PreventSpy = vi.spyOn(f1Event, 'preventDefault')
    eventHandler.onKeydown(f1Event)
    expect(f1PreventSpy).toHaveBeenCalledTimes(1)

    const validCharEvent = new KeyboardEvent('keydown', { key: 'A', cancelable: true })
    const validCharPreventSpy = vi.spyOn(validCharEvent, 'preventDefault')
    eventHandler.onKeydown(validCharEvent)
    expect(validCharPreventSpy).not.toHaveBeenCalled()
  })
})

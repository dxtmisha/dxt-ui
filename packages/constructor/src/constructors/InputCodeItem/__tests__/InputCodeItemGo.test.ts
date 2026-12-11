// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ref } from 'vue'
import { InputCodeItemGo } from '../InputCodeItemGo'

describe('InputCodeItemGo', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  const createCell = (value: string = '') => {
    const container = document.createElement('div')
    const input = document.createElement('input')
    input.setAttribute('data-code', '')
    input.value = value
    container.appendChild(input)
    return { container, input }
  }

  it('should respect move changes and never focus an unrelated sibling input', () => {
    const parent = document.createElement('div')
    const current = createCell('0')
    const next = createCell()
    const props = { move: false }
    const focus = vi.spyOn(next.input, 'focus')
    const go = new InputCodeItemGo(props, ref(current.container))
    parent.append(current.container, next.container)
    go.focusToNext()
    props.move = true
    next.input.removeAttribute('data-code')
    go.focusToNext()
    expect(focus).not.toHaveBeenCalled()
    next.input.setAttribute('data-code', '1')
    go.focusToNext()
    expect(focus).toHaveBeenCalledOnce()
    go.onUnmounted()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('should navigate next, back, focusToPrevious, focusToNext, and select text after delay', () => {
    const parent = document.createElement('div')
    const cell1 = createCell('1')
    const cell2 = createCell('')
    const cell3 = createCell('')

    parent.append(cell1.container, cell2.container, cell3.container)

    const focusSpy1 = vi.spyOn(cell1.input, 'focus')
    const focusSpy2 = vi.spyOn(cell2.input, 'focus')

    const go1 = new InputCodeItemGo({ move: true }, ref(cell1.container))
    expect(go1.getKey()).toBe('data-code')

    go1.next()
    expect(focusSpy2).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(32)
    expect(cell2.input.selectionStart).toBe(0)
    expect(cell2.input.selectionEnd).toBe(0)

    const go2 = new InputCodeItemGo({ move: true }, ref(cell2.container))
    go2.back()
    expect(focusSpy1).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(32)
    expect(cell1.input.selectionStart).toBe(0)
    expect(cell1.input.selectionEnd).toBe(1)

    go2.focusToPrevious()
    expect(focusSpy1).toHaveBeenCalledTimes(2)

    go1.focusToNext()
    expect(focusSpy2).toHaveBeenCalledTimes(2)
  })

  it('should focus previous empty or next empty cell properly', () => {
    const parent = document.createElement('div')
    const cell1 = createCell('1')
    const cell2 = createCell('')
    const cell3 = createCell('')

    parent.append(cell1.container, cell2.container, cell3.container)

    const focusSpy2 = vi.spyOn(cell2.input, 'focus')
    const focusSpy3 = vi.spyOn(cell3.input, 'focus')

    const go3 = new InputCodeItemGo({ move: true }, ref(cell3.container))
    go3.focusToPreviousEmpty()
    expect(focusSpy2).toHaveBeenCalledTimes(1)

    const go1 = new InputCodeItemGo({ move: true }, ref(cell1.container))
    go1.focusToNextEmpty()
    expect(focusSpy2).toHaveBeenCalledTimes(2)

    cell2.input.value = '2'
    go1.focusToNextEmpty()
    expect(focusSpy3).toHaveBeenCalledTimes(1)
  })

  it('should not move focus when move is false and should clear timer on unmount', () => {
    const parent = document.createElement('div')
    const cell1 = createCell('1')
    const cell2 = createCell('2')
    parent.append(cell1.container, cell2.container)

    const focusSpy2 = vi.spyOn(cell2.input, 'focus')
    const goDisabled = new InputCodeItemGo({ move: false }, ref(cell1.container))

    goDisabled.next()
    goDisabled.focusToNext()
    goDisabled.focusToPrevious()
    goDisabled.focusToNextEmpty()
    goDisabled.focusToPreviousEmpty()
    expect(focusSpy2).not.toHaveBeenCalled()

    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
    goDisabled.selection()
    goDisabled.onUnmounted()
    expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)
  })

  it('should replace overlapping selection timeout and clean up via stopAll', () => {
    const parent = document.createElement('div')
    const cell1 = createCell('12')
    const cell2 = createCell('345')
    parent.append(cell1.container, cell2.container)

    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
    const go = new InputCodeItemGo({ move: true }, ref(cell1.container))

    cell1.input.selectionStart = 2
    cell1.input.selectionEnd = 2
    go.selection(cell1.container)
    go.selection(cell2.container)

    expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(32)
    expect(cell1.input.selectionStart).toBe(2)
    expect(cell2.input.selectionStart).toBe(0)
    expect(cell2.input.selectionEnd).toBe(3)

    go.selection(cell1.container)
    go.stopAll()
    expect(clearTimeoutSpy).toHaveBeenCalledTimes(2)

    vi.advanceTimersByTime(64)
    expect(cell1.input.selectionStart).toBe(2)
  })

  it('should handle boundary cells, filled current cell, missing inputs, and undefined element safely', () => {
    const parent = document.createElement('div')
    const cell1 = createCell('')
    const cell2 = createCell('')
    const cell3 = createCell('9')
    parent.append(cell1.container, cell2.container, cell3.container)

    const focusSpy1 = vi.spyOn(cell1.input, 'focus')
    const focusSpy2 = vi.spyOn(cell2.input, 'focus')
    const focusSpy3 = vi.spyOn(cell3.input, 'focus')

    // All previous cells empty -> focuses first cell
    const go2 = new InputCodeItemGo({ move: true }, ref(cell2.container))
    go2.focusToPreviousEmpty()
    expect(focusSpy1).toHaveBeenCalledTimes(1)

    // Current cell filled -> focusToPreviousEmpty is a no-op
    const go3 = new InputCodeItemGo({ move: true }, ref(cell3.container))
    go3.focusToPreviousEmpty()
    expect(focusSpy1).toHaveBeenCalledTimes(1)
    expect(focusSpy2).not.toHaveBeenCalled()

    // Last cell -> next() and focusToNextEmpty() do not crash or self-focus
    go3.next()
    go3.focusToNext()
    go3.focusToNextEmpty()
    expect(focusSpy3).not.toHaveBeenCalled()

    // All remaining cells filled -> focusToNextEmpty focuses last cell
    cell2.input.value = '8'
    const go1 = new InputCodeItemGo({ move: true }, ref(cell1.container))
    go1.focusToNextEmpty()
    expect(focusSpy3).toHaveBeenCalledTimes(1)

    // Undefined element and idempotent onUnmounted without active timers
    const goEmpty = new InputCodeItemGo({ move: true }, ref(undefined))
    expect(() => {
      goEmpty.next()
      goEmpty.back()
      goEmpty.focusToPrevious()
      goEmpty.focusToPreviousEmpty()
      goEmpty.focusToNext()
      goEmpty.focusToNextEmpty()
      goEmpty.selection()
      goEmpty.onUnmounted()
    }).not.toThrow()
  })
})

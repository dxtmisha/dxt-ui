// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { writeClipboardData } from '@dxtmisha/functional'

import { SnippetEvent } from '../SnippetEvent'

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual<typeof import('@dxtmisha/functional')>('@dxtmisha/functional')

  return {
    ...actual,
    writeClipboardData: vi.fn()
  }
})

describe('SnippetEvent', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.mocked(writeClipboardData).mockReset().mockResolvedValue(true)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([undefined, ''])('should ignore an empty value %j', async (value) => {
    const emits = vi.fn()
    const event = new SnippetEvent({ value }, emits)

    await event.copy()

    expect(writeClipboardData).not.toHaveBeenCalled()
    expect(event.isCopied()).toBe(false)
    expect(emits).not.toHaveBeenCalled()
  })

  it('should not report success when the value was not written to the clipboard', async () => {
    vi.mocked(writeClipboardData).mockResolvedValue(false)
    const emits = vi.fn()
    const event = new SnippetEvent({ value: 'text' }, emits)

    await event.copy()

    expect(event.isCopied()).toBe(false)
    expect(event.getCount()).toBe(0)
    expect(emits).not.toHaveBeenCalled()
  })

  it('should drop the copied state as soon as the value changes', async () => {
    const props = { value: 'first', delayHide: 100 }
    const event = new SnippetEvent(props)

    await event.copy()
    props.value = 'second'

    expect(event.isCopied()).toBe(false)
  })

  it('should not mark a value that changed while it was being copied', async () => {
    const props = { value: 'first' }
    const emits = vi.fn()
    const event = new SnippetEvent(props, emits)
    const promise = event.copy()

    props.value = 'second'
    await promise

    expect(emits).toHaveBeenCalledWith('copy', 'first')
    expect(event.isCopied()).toBe(false)
  })

  it('should count every successful copy and copy zero', async () => {
    const event = new SnippetEvent({ value: 0 })

    await event.copy()
    await event.copy()

    expect(writeClipboardData).toHaveBeenLastCalledWith('0')
    expect(event.getCount()).toBe(2)
    expect(event.isCopied()).toBe(true)
  })

  it('should clear the pending timer and ignore copying after unmount', async () => {
    const event = new SnippetEvent({ value: 'text', delayHide: 100 })

    await event.copy()
    expect(event.isCopied()).toBe(true)

    event.stopAll()
    event.onUnmounted()
    expect(vi.getTimerCount()).toBe(0)

    await event.copy()
    expect(writeClipboardData).toHaveBeenCalledOnce()
  })
})

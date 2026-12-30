// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional'

import { DescriptionsCopy } from '../DescriptionsCopy'
import type { DescriptionsItem } from '../basicTypes'

class InspectableDescriptionsCopy extends DescriptionsCopy {
  hasCopiedTimeout(): boolean {
    return this.hasTimeout('copied')
  }
}

const setClipboardMock = (writeText: ReturnType<typeof vi.fn>) => {
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText },
    configurable: true
  })
}

describe('DescriptionsCopy', () => {
  const originalClipboard = navigator.clipboard

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    ErrorCenter.setIsConsole(true)
    Object.defineProperty(navigator, 'clipboard', {
      value: originalClipboard,
      configurable: true
    })
  })

  it('writes to clipboard, emits copy payload, marks item copied, and resets after 1800ms', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    setClipboardMock(writeText)

    const emits = vi.fn()
    const copy = new DescriptionsCopy(emits)
    const item: DescriptionsItem = { key: 'sku', label: 'SKU', value: 'APL-4092', copyable: true }

    expect(copy.isCopied('sku')).toBe(false)

    await copy.copy('sku', item)

    expect(writeText).toHaveBeenCalledTimes(1)
    expect(writeText).toHaveBeenCalledWith('APL-4092')
    expect(copy.isCopied('sku')).toBe(true)
    expect(copy.copiedKey.value).toBe('sku')
    expect(emits).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledWith('copy', 'APL-4092', item)

    vi.advanceTimersByTime(1799)
    expect(copy.isCopied('sku')).toBe(true)

    vi.advanceTimersByTime(1)
    expect(copy.isCopied('sku')).toBe(false)
    expect(copy.copiedKey.value).toBeUndefined()
  })

  it('preserves numeric 0 and empty string values while ignoring undefined and runtime null', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    setClipboardMock(writeText)

    const emits = vi.fn()
    const copy = new DescriptionsCopy(emits)

    await copy.copy('missing', { label: 'Missing' })
    await copy.copy('nullish', { label: 'Nullish', value: null as unknown as string })

    expect(writeText).not.toHaveBeenCalled()
    expect(emits).not.toHaveBeenCalled()
    expect(copy.copiedKey.value).toBeUndefined()

    const zeroItem: DescriptionsItem = { label: 'Stock', value: 0, copyable: true }
    await copy.copy('zero', zeroItem)

    expect(writeText).toHaveBeenLastCalledWith('0')
    expect(emits).toHaveBeenLastCalledWith('copy', '0', zeroItem)
    expect(copy.isCopied('zero')).toBe(true)

    const emptyItem: DescriptionsItem = { label: 'Empty', value: '', copyable: true }
    await copy.copy('empty', emptyItem)

    expect(writeText).toHaveBeenLastCalledWith('')
    expect(emits).toHaveBeenLastCalledWith('copy', '', emptyItem)
    expect(copy.isCopied('empty')).toBe(true)
  })

  it('restarts reset timer when copying another key before previous timer expires', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    setClipboardMock(writeText)

    const copy = new DescriptionsCopy()

    await copy.copy('first', { label: 'First', value: 'A' })
    expect(copy.isCopied('first')).toBe(true)

    vi.advanceTimersByTime(1000)

    await copy.copy('second', { label: 'Second', value: 'B' })
    expect(copy.isCopied('first')).toBe(false)
    expect(copy.isCopied('second')).toBe(true)

    // Previous timer deadline passes without clearing the second key
    vi.advanceTimersByTime(1000)
    expect(copy.isCopied('second')).toBe(true)

    vi.advanceTimersByTime(800)
    expect(copy.isCopied('second')).toBe(false)
  })

  it('does not update copied state or emit when clipboard write fails and fallback fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Permission denied'))
    setClipboardMock(writeText)
    ErrorCenter.setIsConsole(false)

    const originalExecCommand = document.execCommand
    document.execCommand = vi.fn().mockReturnValue(false)

    try {
      const emits = vi.fn()
      const copy = new InspectableDescriptionsCopy(emits)

      await copy.copy('sku', { label: 'SKU', value: 'APL-4092', copyable: true })

      expect(writeText).toHaveBeenCalledWith('APL-4092')
      expect(copy.isCopied('sku')).toBe(false)
      expect(copy.copiedKey.value).toBeUndefined()
      expect(emits).not.toHaveBeenCalled()
      expect(copy.hasCopiedTimeout()).toBe(false)
    } finally {
      document.execCommand = originalExecCommand
    }
  })

  it('cancels active timers on stopAll and blocks stale async updates after onUnmounted', async () => {
    let resolveWrite!: () => void
    const writeText = vi.fn().mockImplementation(() => new Promise<void>((resolve) => {
      resolveWrite = resolve
    }))
    setClipboardMock(writeText)

    const emits = vi.fn()
    const copy = new DescriptionsCopy(emits)
    const item: DescriptionsItem = { label: 'Order', value: 'ORD-1', copyable: true }

    // Unmount while clipboard write is still pending
    const pendingCopy = copy.copy('order', item)
    copy.stopAll()
    copy.onUnmounted()

    resolveWrite()
    await pendingCopy

    expect(copy.isCopied('order')).toBe(false)
    expect(emits).not.toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)

    // Subsequent copy attempts while unmounted are ignored
    await copy.copy('order', item)
    expect(writeText).toHaveBeenCalledTimes(1)

    // Remount resets the guard and active timers are cleared by stopAll
    writeText.mockResolvedValueOnce(undefined)
    copy.onMounted()
    await copy.copy('order', item)
    expect(copy.isCopied('order')).toBe(true)
    expect(vi.getTimerCount()).toBe(1)

    copy.stopAll()
    expect(vi.getTimerCount()).toBe(0)
  })
})

// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import { writeClipboardData } from '@dxtmisha/functional'

import { cleanups, mountSnippet } from './snippetTestHost'
import type { SnippetSlotData } from '../basicTypes'

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual<typeof import('@dxtmisha/functional')>('@dxtmisha/functional')

  return {
    ...actual,
    writeClipboardData: vi.fn()
  }
})

/** Waits for the clipboard promise and the render queue / Ожидает промис буфера обмена и очередь рендера */
async function flush(): Promise<void> {
  await vi.advanceTimersByTimeAsync(0)
  await nextTick()
}

describe('Snippet (integration)', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.mocked(writeClipboardData).mockReset().mockResolvedValue(true)
  })

  afterEach(() => {
    cleanups.splice(0).reverse().forEach(cleanup => cleanup())
    vi.useRealTimers()
  })

  it('should render the value as plain text with a named copy button and an empty live region', () => {
    const { content, button, status } = mountSnippet({ value: 'Order 1024' })

    expect(content().tagName).toBe('DIV')
    expect(content().textContent).toBe('Order 1024')
    expect(button()?.getAttribute('type')).toBe('button')
    expect(button()?.getAttribute('aria-label')).toBe('Copy')
    expect(button()?.getAttribute('data-icon')).toBe('content_copy')
    expect(button()?.classList.contains('d1-snippet__button')).toBe(true)
    expect(status().textContent).toBe('')
  })

  it('should render code in a focusable left-to-right pre element that keeps line breaks', () => {
    const { content } = mountSnippet({ value: 'npm i\nnpm run dev', code: true })

    expect(content().tagName).toBe('PRE')
    expect(content().getAttribute('dir')).toBe('ltr')
    expect(content().getAttribute('translate')).toBe('no')
    expect(content().getAttribute('tabindex')).toBe('0')
    expect(content().querySelector('code')?.textContent).toBe('npm i\nnpm run dev')
  })

  it('should copy the value, show the copied state, announce it and reset after the delay', async () => {
    const onCopy = vi.fn()
    const { button, status } = mountSnippet({ value: 'token', delayHide: 500 }, {}, { onCopy })

    button()?.click()
    await flush()

    expect(writeClipboardData).toHaveBeenCalledExactlyOnceWith('token')
    expect(onCopy).toHaveBeenCalledExactlyOnceWith('token')
    expect(button()?.getAttribute('data-icon')).toBe('check')
    expect(status().textContent).toBe('Copied to the clipboard')

    await vi.advanceTimersByTimeAsync(499)
    await nextTick()
    expect(button()?.getAttribute('data-icon')).toBe('check')

    await vi.advanceTimersByTimeAsync(1)
    await nextTick()
    expect(button()?.getAttribute('data-icon')).toBe('content_copy')
    expect(status().textContent).toBe('')
  })

  it('should restart the delay when copied again', async () => {
    const { button } = mountSnippet({ value: 'token', delayHide: 500 })

    button()?.click()
    await flush()
    await vi.advanceTimersByTimeAsync(400)
    button()?.click()
    await flush()
    await vi.advanceTimersByTimeAsync(400)
    await nextTick()

    expect(button()?.getAttribute('data-icon')).toBe('check')
  })

  it('should copy numeric zero as text', async () => {
    const { button, content } = mountSnippet({ value: 0 })

    button()?.click()
    await flush()

    expect(content().textContent).toBe('0')
    expect(writeClipboardData).toHaveBeenCalledExactlyOnceWith('0')
  })

  it('should hide the button without a value and follow value updates', async () => {
    const { button, content, props } = mountSnippet()

    expect(button()).toBeNull()

    props.value = 'later'
    await nextTick()

    expect(content().textContent).toBe('later')
    expect(button()).not.toBeNull()
  })

  it('should pass custom texts, icons and button attributes', async () => {
    const { button, status } = mountSnippet({
      value: 'id',
      textCopy: 'Sao chép',
      textCopiedClipboard: 'Đã sao chép',
      iconCopy: 'copy_all',
      iconCopied: 'done',
      buttonAttrs: { 'data-test': 'copy' } as never
    })

    expect(button()?.getAttribute('aria-label')).toBe('Sao chép')
    expect(button()?.getAttribute('data-icon')).toBe('copy_all')
    expect(button()?.getAttribute('data-test')).toBe('copy')

    button()?.click()
    await flush()

    expect(button()?.getAttribute('data-icon')).toBe('done')
    expect(status().textContent).toBe('Đã sao chép')
  })

  it('should render the default slot with data while copying the original value', async () => {
    const slot = vi.fn((data: SnippetSlotData) => h('b', `${data.value}!`))
    const { button, content } = mountSnippet({ value: 'raw', code: true }, { default: slot })

    expect(slot).toHaveBeenCalledWith({ code: true, value: 'raw' })
    expect(content().querySelector('code > b')?.textContent).toBe('raw!')

    button()?.click()
    await flush()

    expect(writeClipboardData).toHaveBeenCalledExactlyOnceWith('raw')
  })

  it('should copy through the exposed method', async () => {
    const { exposed, status } = mountSnippet({ value: 'exposed' })

    await exposed.copy()
    await nextTick()

    expect(writeClipboardData).toHaveBeenCalledExactlyOnceWith('exposed')
    expect(status().textContent).toBe('Copied to the clipboard')
  })

  it('should mark the content and the button as skeleton', () => {
    const { button, content } = mountSnippet({ value: 'loading', isSkeleton: true })

    expect(button()?.getAttribute('data-skeleton')).toBe('true')
    expect(content().classList.length).toBeGreaterThan(1)
  })

  it('should toggle the skeleton background of the root element', async () => {
    const { props, root } = mountSnippet({ value: 'loading', isSkeleton: true })

    expect(root().classList.contains('d1-skeleton__background')).toBe(true)

    props.isSkeleton = false
    await nextTick()

    expect(root().classList.contains('d1-skeleton__background')).toBe(false)
  })

  it('should return to the copy icon when the value changes after copying', async () => {
    const { props, button, status } = mountSnippet({ value: 'first' })

    button()?.click()
    await flush()
    expect(button()?.getAttribute('data-icon')).toBe('check')

    props.value = 'second'
    await nextTick()

    expect(button()?.getAttribute('data-icon')).toBe('content_copy')
    expect(status().textContent).toBe('')
  })

  it('should remove the copy button when the value is cleared and bring it back', async () => {
    const { props, button } = mountSnippet({ value: 'first' })

    props.value = ''
    await nextTick()
    expect(button()).toBeNull()

    props.value = 'second'
    await nextTick()
    expect(button()).not.toBeNull()
  })

  it('should not report copying that finishes after unmount', async () => {
    let resolveCopy!: (isCopied: boolean) => void
    vi.mocked(writeClipboardData).mockReturnValue(new Promise<boolean>((resolve) => {
      resolveCopy = resolve
    }))
    const onCopy = vi.fn()
    const { button } = mountSnippet({ value: 'late' }, {}, { onCopy })

    button()?.click()
    cleanups.splice(0).forEach(cleanup => cleanup())
    resolveCopy(true)
    await flush()

    expect(onCopy).not.toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)
  })
})

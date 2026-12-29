// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, nextTick, reactive } from 'vue'

import { ChatComposerDesign } from '../ChatComposerDesign'
import { defaultsChatComposer, type ChatComposerProps } from '../props'
import type { ChatComposerClasses, ChatComposerComponents, ChatComposerExpose } from '../types'

const cleanups: (() => void)[] = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
})

function mountChatComposer(
  initialProps: ChatComposerProps = {},
  emits: Record<string, (...args: unknown[]) => void> = {}
) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const props = reactive<ChatComposerProps>({ ...defaultsChatComposer, ...initialProps })
  let exposedApi: ChatComposerExpose | undefined

  const app = createApp(defineComponent({
    setup() {
      const design = new ChatComposerDesign<ChatComposerComponents, ChatComposerExpose, ChatComposerClasses, ChatComposerProps>(
        'd1.chatComposer',
        props,
        {
          emits: (type: string, ...args: unknown[]) => {
            emits[type]?.(...args)
          }
        }
      )

      exposedApi = design.expose() as ChatComposerExpose
      return design.render()
    }
  }))

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return { host, props, exposedApi }
}

describe('ChatComposer (unit & integration)', () => {
  it('submits text on Enter, keeps newline on Shift+Enter, and clears input', async () => {
    const onSubmit = vi.fn()
    const onUpdate = vi.fn()
    const { host, exposedApi } = mountChatComposer(
      {},
      { 'submit': onSubmit, 'update:modelValue': onUpdate }
    )

    const textarea = host.querySelector<HTMLTextAreaElement>('textarea')
    expect(textarea).not.toBeNull()

    if (textarea) {
      textarea.value = 'Hello assistant'
      textarea.dispatchEvent(new Event('input'))
    }
    await nextTick()

    expect(exposedApi?.getValue()).toBe('Hello assistant')

    textarea?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true }))
    expect(onSubmit).not.toHaveBeenCalled()

    textarea?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    await nextTick()

    expect(onSubmit).toHaveBeenCalledWith({
      text: 'Hello assistant',
      quotes: [],
      attachments: []
    })
    expect(exposedApi?.getValue()).toBe('')
  })

  it('switches submit button to stop button while streaming', async () => {
    const onStop = vi.fn()
    const onSubmit = vi.fn()
    const { host } = mountChatComposer(
      { streaming: true, value: 'Still typing' },
      { stop: onStop, submit: onSubmit }
    )

    const submitButton = host.querySelector<HTMLButtonElement>('.d1-chatComposer__submitButton')
    expect(submitButton?.getAttribute('aria-label')).toBe('Stop')

    submitButton?.click()
    await nextTick()

    expect(onStop).toHaveBeenCalledTimes(1)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('renders inline quotes and removes last quote on Backspace at caret 0', async () => {
    const onRemoveQuote = vi.fn()
    const { host } = mountChatComposer(
      {
        quoteInline: true,
        quotes: [
          { id: 'q1', text: 'First quoted text' },
          { id: 'q2', text: 'Second quoted text' }
        ]
      },
      { removeQuote: onRemoveQuote }
    )

    const editor = host.querySelector('.d1-chatComposer__editor')
    expect(editor?.querySelector('.d1-chatComposer__quotes')).not.toBeNull()

    const textarea = host.querySelector<HTMLTextAreaElement>('textarea')
    if (textarea) {
      textarea.selectionStart = 0
      textarea.selectionEnd = 0
      textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
    }

    expect(onRemoveQuote).toHaveBeenCalledWith({ id: 'q2', text: 'Second quoted text' }, 1)
  })

  it('validates file size and count limits and blocks submit while uploading', async () => {
    const onAttach = vi.fn()
    const onAttachReject = vi.fn()
    const onSubmit = vi.fn()
    const { host, props } = mountChatComposer(
      {
        maxFileSize: 10,
        maxFiles: 1,
        attachments: [
          { id: 'f1', name: 'report.pdf', status: 'uploading', progress: 45 }
        ]
      },
      { attach: onAttach, attachReject: onAttachReject, submit: onSubmit }
    )

    const submitButton = host.querySelector<HTMLButtonElement>('.d1-chatComposer__submitButton')
    expect(submitButton?.disabled).toBe(true)

    props.attachments = []
    await nextTick()

    const smallFile = new File(['abc'], 'small.txt', { type: 'text/plain' })
    const secondSmallFile = new File(['def'], 'second.txt', { type: 'text/plain' })
    const largeFile = new File(['0123456789abcdef'], 'large.txt', { type: 'text/plain' })

    const fileInput = host.querySelector<HTMLInputElement>('input[type="file"]')
    Object.defineProperty(fileInput, 'files', {
      value: [smallFile, secondSmallFile, largeFile],
      configurable: true
    })
    fileInput?.dispatchEvent(new Event('change'))

    expect(onAttachReject).toHaveBeenCalledWith([largeFile], 'size')
    expect(onAttachReject).toHaveBeenCalledWith([secondSmallFile], 'count')
    expect(onAttach).toHaveBeenCalledWith([smallFile])
  })

  it('resets drag state on window blur and omits aria-disabled on non-widget root', async () => {
    const { host } = mountChatComposer({ disabled: false })
    const root = host.firstElementChild as HTMLDivElement | null

    expect(root).not.toBeNull()
    root?.dispatchEvent(new Event('dragenter', { bubbles: true }))
    await nextTick()
    expect(root?.classList.contains('d1-chatComposer--enter')).toBe(true)

    window.dispatchEvent(new Event('blur'))
    await nextTick()
    expect(root?.classList.contains('d1-chatComposer--enter')).toBe(false)
    expect(root?.hasAttribute('aria-disabled')).toBe(false)
  })
})

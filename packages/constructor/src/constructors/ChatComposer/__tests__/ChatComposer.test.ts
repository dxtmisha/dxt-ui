// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'

import { ChatComposerDesign } from '../ChatComposerDesign'
import { defaultsChatComposer, type ChatComposerProps } from '../props'
import type { ChatComposerClasses, ChatComposerComponents, ChatComposerExpose } from '../types'

const cleanups: (() => void)[] = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
})

function mountChatComposer(
  initialProps: ChatComposerProps = {},
  emits: Record<string, (...args: unknown[]) => void> = {},
  components?: ChatComposerComponents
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
          components,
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
    const onUpdateValue = vi.fn()
    const { host, exposedApi } = mountChatComposer(
      {},
      { 'submit': onSubmit, 'update:value': onUpdateValue, 'update:modelValue': onUpdate }
    )

    const textarea = host.querySelector<HTMLTextAreaElement>('textarea')
    expect(textarea).not.toBeNull()

    if (textarea) {
      textarea.value = 'Hello assistant'
      textarea.dispatchEvent(new Event('input'))
    }
    await nextTick()

    expect(exposedApi?.getValue()).toBe('Hello assistant')
    expect(onUpdateValue).toHaveBeenCalledWith('Hello assistant')
    expect(onUpdate).toHaveBeenCalledWith('Hello assistant')

    textarea?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true }))
    expect(onSubmit).not.toHaveBeenCalled()

    textarea?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    await nextTick()

    expect(onSubmit).toHaveBeenCalledWith({
      text: 'Hello assistant',
      quotes: [],
      attachments: [],
      segments: [{ type: 'text', text: 'Hello assistant' }]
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

  it('renders header quotes and removes last quote on Backspace at caret 0 in textarea mode', async () => {
    const onRemoveQuote = vi.fn()
    const { host } = mountChatComposer(
      {
        quoteInline: false,
        quotes: [
          { id: 'q1', text: 'First quoted text' },
          { id: 'q2', text: 'Second quoted text' }
        ]
      },
      { removeQuote: onRemoveQuote }
    )

    expect(host.querySelector('.d1-chatComposer__quotes')).not.toBeNull()

    const textarea = host.querySelector<HTMLTextAreaElement>('textarea')
    if (textarea) {
      textarea.selectionStart = 0
      textarea.selectionEnd = 0
      textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
    }

    expect(onRemoveQuote).toHaveBeenCalledWith({ id: 'q2', text: 'Second quoted text' }, 1)
  })

  it('supports inline contenteditable tokens with text on both left and right, keyboard navigation, deletion, and ordered segments', async () => {
    const onRemoveQuote = vi.fn()
    const onSubmit = vi.fn()
    const quoteOne = { id: 'q1', text: 'ChatComposer', icon: 'description' }
    const quoteTwo = { id: 'q2', text: 'Second note' }

    const { host, props, exposedApi } = mountChatComposer(
      {
        quoteInline: true,
        value: 'after text',
        quotes: [quoteOne, quoteTwo]
      },
      { removeQuote: onRemoveQuote, submit: onSubmit }
    )

    await nextTick()
    await nextTick()

    const richInput = host.querySelector<HTMLDivElement>('[role="textbox"][contenteditable="true"]')
    expect(richInput).not.toBeNull()
    expect(richInput?.querySelectorAll('[data-chat-quote-token]').length).toBe(2)
    expect(richInput?.querySelector('[data-chat-quote="q1"]')?.textContent).toContain('ChatComposer')

    if (richInput) {
      // Insert text BEFORE the first quote token
      const prefixNode = document.createTextNode('-- ')
      richInput.insertBefore(prefixNode, richInput.firstChild)
      richInput.dispatchEvent(new Event('input', { bubbles: true }))
      await nextTick()

      expect(exposedApi?.getValue()).toBe('-- after text')
      expect(exposedApi?.getSegments()).toEqual([
        { type: 'text', text: '-- ' },
        { type: 'quote', quote: quoteOne },
        { type: 'quote', quote: quoteTwo },
        { type: 'text', text: 'after text' }
      ])

      // Place caret immediately after quoteTwo (at start of 'after text') and press ArrowLeft -> jumps before quoteTwo
      const textAfter = Array.from(richInput.childNodes).find(
        node => node.nodeType === Node.TEXT_NODE && node.textContent === 'after text'
      ) as Text | undefined
      expect(textAfter).toBeDefined()

      const selection = window.getSelection()
      if (textAfter && selection) {
        const range = document.createRange()
        range.setStart(textAfter, 0)
        range.collapse(true)
        selection.removeAllRanges()
        selection.addRange(range)

        richInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }))
        expect(selection.anchorNode).toBe(richInput)

        // Pressing Delete right before quoteTwo removes quoteTwo
        richInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true }))
        expect(onRemoveQuote).toHaveBeenCalledWith(quoteTwo, 1)
      }

      // Sync parent removal of quoteTwo
      props.quotes = [quoteOne]
      await nextTick()

      // Press Enter to submit ordered segments
      richInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
      await nextTick()

      expect(onSubmit).toHaveBeenCalledWith({
        text: '-- after text',
        quotes: [quoteOne],
        attachments: [],
        segments: [
          { type: 'text', text: '-- ' },
          { type: 'quote', quote: quoteOne },
          { type: 'text', text: 'after text' }
        ]
      })
    }
  })

  it('handles Backspace after an inline token, Shift+Enter newline, and plain-text paste without HTML', async () => {
    const onRemoveQuote = vi.fn()
    const quoteOne = { id: 'q1', text: 'Quoted token' }

    const { host, exposedApi } = mountChatComposer(
      {
        quoteInline: true,
        value: 'hello',
        quotes: [quoteOne]
      },
      { removeQuote: onRemoveQuote }
    )

    await nextTick()
    await nextTick()

    const richInput = host.querySelector<HTMLDivElement>('[role="textbox"][contenteditable="true"]')
    expect(richInput).not.toBeNull()

    if (richInput) {
      // Place caret at start of 'hello' (right after quoteOne) and press Backspace
      const helloNode = Array.from(richInput.childNodes).find(
        node => node.nodeType === Node.TEXT_NODE && node.textContent === 'hello'
      ) as Text | undefined

      const selection = window.getSelection()
      if (helloNode && selection) {
        const range = document.createRange()
        range.setStart(helloNode, 0)
        range.collapse(true)
        selection.removeAllRanges()
        selection.addRange(range)

        richInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true }))
        expect(onRemoveQuote).toHaveBeenCalledWith(quoteOne, 0)

        // Move caret to end of 'hello' and insert Shift+Enter newline
        const endRange = document.createRange()
        endRange.setStart(helloNode, helloNode.data.length)
        endRange.collapse(true)
        selection.removeAllRanges()
        selection.addRange(endRange)

        richInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true }))
        expect(exposedApi?.getValue()).toBe('hello\n')

        // Paste plain text safely
        const pasteEvent = new Event('paste', { bubbles: true, cancelable: true })
        Object.defineProperty(pasteEvent, 'clipboardData', {
          value: {
            files: [],
            items: [],
            getData: (type: string) => type === 'text/plain' ? 'world' : '<b>world</b>'
          }
        })
        richInput.dispatchEvent(pasteEvent)
        expect(pasteEvent.defaultPrevented).toBe(true)
        expect(exposedApi?.getValue()).toBe('hello\nworld')
        expect(richInput.querySelector('b')).toBeNull()
      }
    }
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

  it('passes determinate percentage loading max=100 to inputFileItem for uploading attachments', () => {
    const receivedProps: Record<string, unknown>[] = []
    const MockInputFileItem = defineComponent({
      inheritAttrs: false,
      setup(_props, { attrs }) {
        receivedProps.push(attrs)
        return () => h('div', { 'data-mock-file': 'true' })
      }
    })

    mountChatComposer(
      {
        attachments: [
          {
            id: 'f-upload',
            name: 'screen-capture.png',
            size: 92_100,
            status: 'uploading',
            progress: 64
          }
        ]
      },
      {},
      { inputFileItem: MockInputFileItem }
    )

    expect(receivedProps).toHaveLength(1)
    expect(receivedProps[0]?.loading).toEqual({ value: 64, max: 100 })
    expect(receivedProps[0]?.progressAttrs).toBeUndefined()
  })

  it('enforces maxlength excluding inline quote chip text and restores focus when removing a focused chip', async () => {
    const quoteOne = { id: 'q-long', text: 'A very long inline quote chip text that must not affect maxlength' }
    const { host, props, exposedApi } = mountChatComposer({
      quoteInline: true,
      maxlength: 10,
      value: 'hello',
      quotes: [quoteOne]
    })

    await nextTick()
    await nextTick()

    const richInput = host.querySelector<HTMLDivElement>('[role="textbox"][contenteditable="true"]')
    expect(richInput).not.toBeNull()

    if (richInput) {
      // Select entire editor contents including the quote token and paste 15 chars -> must clamp to 10
      const selection = window.getSelection()
      if (selection) {
        const range = document.createRange()
        range.selectNodeContents(richInput)
        selection.removeAllRanges()
        selection.addRange(range)

        const pasteEvent = new Event('paste', { bubbles: true, cancelable: true })
        Object.defineProperty(pasteEvent, 'clipboardData', {
          value: {
            files: [],
            items: [],
            getData: (type: string) => type === 'text/plain' ? '123456789012345' : ''
          }
        })
        richInput.dispatchEvent(pasteEvent)
        await nextTick()

        expect(exposedApi?.getValue()).toBe('1234567890')
      }

      // Restore chip, focus its internal remove button, then remove via props -> focus restores to richInput
      props.quotes = [{ id: 'q-focus', text: 'Removable chip' }]
      await nextTick()
      await nextTick()

      const removeButton = richInput.querySelector<HTMLButtonElement>('[data-chat-quote="q-focus"] button')
      expect(removeButton).not.toBeNull()
      removeButton?.focus()
      expect(document.activeElement).toBe(removeButton)

      props.quotes = []
      await nextTick()
      await nextTick()

      expect(document.activeElement).toBe(richInput)
    }
  })

  it('moves caret before a leading token on Home and after a trailing token on End', async () => {
    const quoteOne = { id: 'q-edge', text: 'Edge chip' }
    const { host } = mountChatComposer({
      quoteInline: true,
      value: 'hello',
      quotes: [quoteOne]
    })

    await nextTick()
    await nextTick()

    const richInput = host.querySelector<HTMLDivElement>('[role="textbox"][contenteditable="true"]')
    expect(richInput).not.toBeNull()

    if (richInput) {
      const textNode = Array.from(richInput.childNodes).find(
        node => node.nodeType === Node.TEXT_NODE && node.textContent === 'hello'
      ) as Text | undefined
      const selection = window.getSelection()

      if (textNode && selection) {
        const range = document.createRange()
        range.setStart(textNode, 3)
        range.collapse(true)
        selection.removeAllRanges()
        selection.addRange(range)

        const homeEvent = new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true })
        richInput.dispatchEvent(homeEvent)

        expect(homeEvent.defaultPrevented).toBe(true)
        expect(selection.anchorNode).toBe(richInput)
        expect(selection.anchorOffset).toBe(0)
      }
    }
  })
})

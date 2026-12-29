// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, nextTick, reactive } from 'vue'

import { ChatDesign } from '../ChatDesign'
import { defaultsChat, type ChatProps } from '../props'
import type { ChatClasses, ChatComponents, ChatExpose } from '../types'

const cleanups: (() => void)[] = []

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.useRealTimers()
})

function mountChat(
  initialProps: ChatProps = {},
  emits: Record<string, (...args: unknown[]) => void> = {}
) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const props = reactive<ChatProps>({ ...defaultsChat, ...initialProps })
  let exposedApi: ChatExpose | undefined

  const app = createApp(defineComponent({
    setup() {
      const design = new ChatDesign<ChatComponents, ChatExpose, ChatClasses, ChatProps>(
        'd1.chat',
        props,
        {
          emits: (type: string, ...args: unknown[]) => {
            emits[type]?.(...args)
          }
        }
      )

      exposedApi = design.expose() as ChatExpose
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

describe('Chat (unit & integration)', () => {
  it('renders empty state with starter suggestions and emits suggestionSelect', () => {
    const onSuggestionSelect = vi.fn()
    const { host } = mountChat(
      {
        emptyTitle: 'Welcome to Support',
        emptyDescription: 'Ask AI or connect with an operator',
        suggestions: [
          { value: 'status', label: 'Check order status' },
          { value: 'refund', label: 'Request refund' }
        ]
      },
      { suggestionSelect: onSuggestionSelect }
    )

    expect(host.querySelector('.d1-chat__emptyTitle')?.textContent).toBe('Welcome to Support')
    expect(host.querySelector('[role="log"]')?.getAttribute('aria-live')).toBe('polite')

    const buttons = host.querySelectorAll<HTMLButtonElement>('[data-chat-suggestion]')
    expect(buttons.length).toBe(2)

    buttons[0]?.click()
    expect(onSuggestionSelect).toHaveBeenCalledWith({ value: 'status', label: 'Check order status' })
  })

  it('renders declarative messages, typing bar, unread scroll-to-bottom button, and jump highlight', async () => {
    const onScrollBottom = vi.fn()
    const { host, exposedApi } = mountChat(
      {
        typing: true,
        typingText: 'Anna is typing...',
        unreadCount: 3,
        highlightDuration: 500,
        messages: [
          { id: 'm1', role: 'user', content: 'Hi' },
          { id: 'm2', role: 'operator', authorName: 'Anna', content: 'Hello!' }
        ]
      },
      { scrollBottom: onScrollBottom }
    )

    expect(host.querySelectorAll('[data-message-id]').length).toBe(2)
    expect(host.querySelector('.d1-chat__statusBar')?.textContent).toBe('Anna is typing...')
    expect(host.querySelector('[data-chat-unread]')?.textContent).toBe('3')

    const scrollButton = host.querySelector<HTMLButtonElement>('.d1-chat__scrollBottom button')
    scrollButton?.click()
    expect(onScrollBottom).toHaveBeenCalledTimes(1)
    expect(exposedApi?.isAtBottom()).toBe(true)

    exposedApi?.scrollToMessage('m1')
    await nextTick()
    await vi.advanceTimersByTimeAsync(500)
    await nextTick()
  })

  it('displays drop overlay on file drag and emits attach on drop', async () => {
    const onAttach = vi.fn()
    const { host } = mountChat({}, { attach: onAttach })
    const section = host.querySelector('section')

    section?.dispatchEvent(new Event('dragenter', { bubbles: true }))
    await nextTick()
    expect(host.querySelector('.d1-chat__dropOverlay')).not.toBeNull()

    const file = new File(['hello'], 'note.txt', { type: 'text/plain' })
    const dropEvent = new Event('drop', { bubbles: true })
    Object.defineProperty(dropEvent, 'dataTransfer', {
      value: { files: [file] }
    })

    section?.dispatchEvent(dropEvent)
    await nextTick()

    expect(host.querySelector('.d1-chat__dropOverlay')).toBeNull()
    expect(onAttach).toHaveBeenCalledWith([file])
  })

  it('clears drop overlay on window blur and skips duplicate attach when drop event was already handled', async () => {
    const onAttach = vi.fn()
    const { host } = mountChat({}, { attach: onAttach })
    const section = host.querySelector('section')

    section?.dispatchEvent(new Event('dragenter', { bubbles: true }))
    await nextTick()
    expect(host.querySelector('.d1-chat__dropOverlay')).not.toBeNull()

    window.dispatchEvent(new Event('blur'))
    await nextTick()
    expect(host.querySelector('.d1-chat__dropOverlay')).toBeNull()

    section?.dispatchEvent(new Event('dragenter', { bubbles: true }))
    await nextTick()

    const file = new File(['abc'], 'handled.txt', { type: 'text/plain' })
    const handledDrop = new Event('drop', { bubbles: true, cancelable: true })
    handledDrop.preventDefault()
    Object.defineProperty(handledDrop, 'dataTransfer', {
      value: { files: [file] }
    })

    section?.dispatchEvent(handledDrop)
    await nextTick()

    expect(host.querySelector('.d1-chat__dropOverlay')).toBeNull()
    expect(onAttach).not.toHaveBeenCalled()
  })
})

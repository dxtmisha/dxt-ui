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

  it('scrolls to the bottom immediately on mount when autoScroll is enabled and preserves top when disabled', async () => {
    const originalResizeObserver = globalThis.ResizeObserver
    let observerCallback: ResizeObserverCallback | undefined
    const disconnectMock = vi.fn()
    const observeMock = vi.fn()

    class MockResizeObserver {
      constructor(callback: ResizeObserverCallback) {
        observerCallback = callback
      }

      observe = observeMock
      unobserve = vi.fn()
      disconnect = disconnectMock
    }

    globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver

    try {
      const { host, exposedApi } = mountChat({
        autoScroll: true,
        messages: [
          { id: 'm1', role: 'user', content: 'First message' },
          { id: 'm2', role: 'assistant', content: 'Latest message' }
        ]
      })

      const body = host.querySelector<HTMLDivElement>('.d1-chat__body')
      expect(body).not.toBeNull()

      if (body) {
        Object.defineProperty(body, 'scrollHeight', { value: 900, configurable: true })
        Object.defineProperty(body, 'clientHeight', { value: 300, configurable: true })

        await vi.advanceTimersToNextFrame()
        expect(body.scrollTop).toBe(900)
        expect(exposedApi?.isAtBottom()).toBe(true)

        Object.defineProperty(body, 'scrollHeight', { value: 1050, configurable: true })
        observerCallback?.([], {} as ResizeObserver)
        expect(body.scrollTop).toBe(1050)

        body.scrollTop = 100
        body.dispatchEvent(new Event('scroll'))
        expect(exposedApi?.isAtBottom()).toBe(false)

        Object.defineProperty(body, 'scrollHeight', { value: 1200, configurable: true })
        observerCallback?.([], {} as ResizeObserver)
        expect(body.scrollTop).toBe(100)
      }

      const { host: disabledHost, exposedApi: disabledApi } = mountChat({
        autoScroll: false,
        messages: [
          { id: 'm1', role: 'user', content: 'First message' },
          { id: 'm2', role: 'assistant', content: 'Latest message' }
        ]
      })

      const disabledBody = disabledHost.querySelector<HTMLDivElement>('.d1-chat__body')
      if (disabledBody) {
        Object.defineProperty(disabledBody, 'scrollHeight', { value: 800, configurable: true })
        Object.defineProperty(disabledBody, 'clientHeight', { value: 300, configurable: true })
        disabledBody.scrollTop = 0
        disabledBody.dispatchEvent(new Event('scroll'))

        expect(disabledBody.scrollTop).toBe(0)
        expect(disabledApi?.isAtBottom()).toBe(false)
      }

      expect(observeMock).toHaveBeenCalled()
    } finally {
      globalThis.ResizeObserver = originalResizeObserver
    }
  })
})

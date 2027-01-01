// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive } from 'vue'
import { writeClipboardData } from '@dxtmisha/functional'

import { ChatMessageDesign } from '../ChatMessageDesign'
import { defaultsChatMessage, type ChatMessageProps } from '../props'
import type { ChatMessageClasses, ChatMessageComponents, ChatMessageExpose } from '../types'

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual<typeof import('@dxtmisha/functional')>('@dxtmisha/functional')

  return {
    ...actual,
    writeClipboardData: vi.fn()
  }
})

const cleanups: (() => void)[] = []

beforeEach(() => {
  vi.useFakeTimers()
  vi.mocked(writeClipboardData).mockReset().mockResolvedValue(true)
})

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.useRealTimers()
})

function mountChatMessage(
  initialProps: ChatMessageProps = {},
  emits: Record<string, (...args: unknown[]) => void> = {},
  components: ChatMessageComponents = {}
) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const props = reactive<ChatMessageProps>({ ...defaultsChatMessage, ...initialProps })
  let exposedApi: ChatMessageExpose | undefined

  const app = createApp(defineComponent({
    setup() {
      const design = new ChatMessageDesign<ChatMessageComponents, ChatMessageExpose, ChatMessageClasses, ChatMessageProps>(
        'd1.chatMessage',
        props,
        {
          components,
          emits: (type: string, ...args: unknown[]) => {
            emits[type]?.(...args)
          }
        }
      )

      exposedApi = design.expose() as ChatMessageExpose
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

describe('ChatMessage (unit & integration)', () => {
  it('resolves alignment from role and renders author, badge, quotes, attachments, and delivery status', () => {
    const onQuoteClick = vi.fn()
    const { host, props } = mountChatMessage(
      {
        id: 'm1',
        role: 'operator',
        authorName: 'Anna',
        authorBadge: 'Operator',
        content: 'I checked your order.',
        time: '12:04',
        status: 'read',
        quotes: [{ id: 'q1', messageId: 'm0', author: 'User', text: 'Where is order #12?' }],
        attachments: [{ id: 'a1', name: 'receipt.pdf', status: 'uploaded' }]
      },
      { quoteClick: onQuoteClick }
    )

    const root = host.querySelector('article')
    expect(root?.classList.contains('d1-chatMessage--align--incoming')).toBe(true)
    expect(host.querySelector('.d1-chatMessage__author')?.textContent).toBe('Anna')
    expect(host.querySelector('.d1-chatMessage__badge')?.textContent).toBe('Operator')
    expect(host.querySelector('.d1-chatMessage__deliveryStatus')?.textContent).toBe('✓✓')
    expect(host.querySelector('.d1-chatMessage__attachments')?.textContent).toContain('receipt.pdf')

    host.querySelector<HTMLButtonElement>('.d1-chatMessage__quotes button')?.click()
    expect(onQuoteClick).toHaveBeenCalledTimes(1)

    props.role = 'user'
    expect(props.role).toBe('user')
  })

  it('copies text with live status announcement and triggers quote, regenerate, feedback, edit, and retry actions', async () => {
    const onCopy = vi.fn()
    const onQuote = vi.fn()
    const onRegenerate = vi.fn()
    const onFeedback = vi.fn()
    const onEdit = vi.fn()
    const onRetry = vi.fn()

    const { host } = mountChatMessage(
      {
        id: 'ai-1',
        role: 'assistant',
        authorName: 'AI',
        content: 'Generated answer',
        time: '24m ago',
        copyable: true,
        quotable: true,
        regeneratable: true,
        feedbackable: true,
        editable: true,
        retryable: true,
        delayHide: 500
      },
      {
        copy: onCopy,
        quote: onQuote,
        regenerate: onRegenerate,
        feedback: onFeedback,
        edit: onEdit,
        retry: onRetry
      }
    )

    host.querySelector<HTMLButtonElement>('[data-chat-action="copy"]')?.click()
    await vi.advanceTimersByTimeAsync(0)
    await nextTick()

    expect(writeClipboardData).toHaveBeenCalledExactlyOnceWith('Generated answer')
    expect(onCopy).toHaveBeenCalledWith('Generated answer', 'ai-1')
    expect(host.querySelector('.d1-chatMessage__liveStatus')?.textContent).toBe('Copied to the clipboard')

    await vi.advanceTimersByTimeAsync(500)
    await nextTick()
    expect(host.querySelector('.d1-chatMessage__liveStatus')?.textContent).toBe('')

    host.querySelector<HTMLButtonElement>('[data-chat-action="quote"]')?.click()
    expect(onQuote).toHaveBeenCalledWith({ messageId: 'ai-1', author: 'AI', text: 'Generated answer' })

    host.querySelector<HTMLButtonElement>('[data-chat-action="regenerate"]')?.click()
    expect(onRegenerate).toHaveBeenCalledWith('ai-1')

    host.querySelector<HTMLButtonElement>('[data-chat-action="like"]')?.click()
    expect(onFeedback).toHaveBeenCalledWith('like', 'ai-1')

    host.querySelector<HTMLButtonElement>('[data-chat-action="edit"]')?.click()
    expect(onEdit).toHaveBeenCalledWith('ai-1')

    host.querySelector<HTMLButtonElement>('[data-chat-action="retry"]')?.click()
    expect(onRetry).toHaveBeenCalledWith('ai-1')
  })

  it('renders thinking dots when status is thinking without content and supports text-selection quoting', async () => {
    const onQuote = vi.fn()
    const { host, props } = mountChatMessage(
      {
        id: 'ai-2',
        role: 'assistant',
        authorName: 'Gemini',
        status: 'thinking',
        content: ''
      },
      { quote: onQuote }
    )

    expect(host.querySelector('.d1-chatMessage__typing')).not.toBeNull()
    expect(host.querySelector('article')?.getAttribute('aria-busy')).toBe('true')

    props.status = 'sent'
    props.content = 'Select this specific phrase to quote it.'
    await nextTick()

    const contentElement = host.querySelector<HTMLDivElement>('.d1-chatMessage__content')
    expect(contentElement?.firstChild).not.toBeNull()

    const range = document.createRange()
    if (contentElement?.firstChild) {
      range.setStart(contentElement.firstChild, 7)
      range.setEnd(contentElement.firstChild, 27)
    }

    const selection = window.getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)
    document.dispatchEvent(new Event('selectionchange'))
    await nextTick()

    const selectionButton = host.querySelector<HTMLButtonElement>('.d1-chatMessage__selectionAction')
    expect(selectionButton).not.toBeNull()
    selectionButton?.click()
    await nextTick()

    expect(onQuote).toHaveBeenCalledWith({
      messageId: 'ai-2',
      author: 'Gemini',
      text: 'this specific phrase'
    })
  })

  it('does not clear an unrelated external browser selection on clearSelection()', () => {
    const externalParagraph = document.createElement('p')
    externalParagraph.textContent = 'External selected text'
    document.body.appendChild(externalParagraph)
    cleanups.push(() => externalParagraph.remove())

    const { exposedApi } = mountChatMessage({
      id: 'm-ext',
      content: 'Message content'
    })

    const range = document.createRange()
    if (externalParagraph.firstChild) {
      range.setStart(externalParagraph.firstChild, 0)
      range.setEnd(externalParagraph.firstChild, 8)
    }

    const selection = window.getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)

    exposedApi?.clearSelection()
    expect(selection?.toString()).toBe('External')
  })

  it('applies layout-aware skeleton classes across avatar, meta, bubble, content, and footer and clears them when disabled', async () => {
    const { host, props } = mountChatMessage({
      id: 'm-sk',
      role: 'assistant',
      layout: 'bubbles',
      avatar: { label: 'AI' },
      authorName: 'Gemini Neon',
      authorBadge: 'AI',
      content: 'Loading message skeleton placeholder...',
      time: '24m ago',
      status: 'read',
      copyable: true,
      quotes: [{ id: 'q1', author: 'User', text: 'Quoted text' }],
      attachments: [{ id: 'a1', name: 'report.pdf', status: 'uploaded' }],
      isSkeleton: true
    })

    expect(host.querySelector('.d1-chatMessage__avatar')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chatMessage__author')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(host.querySelector('.d1-chatMessage__badge')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chatMessage__bubble')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chatMessage__content')?.classList.contains('d1-skeleton__textVariant')).toBe(false)
    expect(host.querySelector('.d1-chatMessage__time')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(host.querySelector('.d1-chatMessage__deliveryStatus')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(host.querySelector('[data-chat-action="copy"]')?.classList.contains('d1-skeleton__background')).toBe(true)

    props.layout = 'feed'
    await nextTick()

    expect(host.querySelector('.d1-chatMessage__bubble')?.classList.contains('d1-skeleton__background')).toBe(false)
    expect(host.querySelector('.d1-chatMessage__content')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(host.querySelector('.d1-chatMessage__quotes > div')?.classList.contains('d1-skeleton__background')).toBe(true)
    expect(host.querySelector('.d1-chatMessage__attachment')?.classList.contains('d1-skeleton__background')).toBe(true)

    props.isSkeleton = false
    await nextTick()

    expect(host.querySelector('.d1-skeleton__background')).toBeNull()
    expect(host.querySelector('.d1-skeleton__text')).toBeNull()
    expect(host.querySelector('.d1-skeleton__textVariant')).toBeNull()
  })

  it('names a photo avatar by the author without passing a label that would cover the photo', () => {
    const avatar = defineComponent({
      props: { ariaLabel: String, image: String, label: String },
      setup: componentProps => () => h('span', {
        'data-stub': 'avatar',
        'aria-label': componentProps.ariaLabel,
        'data-image': componentProps.image,
        'data-label': componentProps.label
      })
    })
    const { host } = mountChatMessage({ avatar: 'anna.png', authorName: 'Anna' }, {}, { avatar })
    const element = host.querySelector('[data-stub="avatar"]')

    expect(element?.getAttribute('data-image')).toBe('anna.png')
    expect(element?.getAttribute('aria-label')).toBe('Anna')
    expect(element?.hasAttribute('data-label')).toBe(false)
  })
})

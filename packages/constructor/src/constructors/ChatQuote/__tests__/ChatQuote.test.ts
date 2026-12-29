// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, effectScope, h, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChatQuote } from '../ChatQuote'
import { ChatQuoteDesign } from '../ChatQuoteDesign'
import { ChatQuoteInclude } from '../ChatQuoteInclude'
import { defaultsChatQuote, type ChatQuoteProps } from '../props'
import type { ChatQuoteClasses, ChatQuoteComponents, ChatQuoteExpose } from '../types'

const cleanups: (() => void)[] = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
})

function mountChatQuote(
  initialProps: ChatQuoteProps = {},
  emits: Record<string, (...args: unknown[]) => void> = {}
) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const props = reactive<ChatQuoteProps>({ ...defaultsChatQuote, ...initialProps })
  let exposedApi: ChatQuoteExpose | undefined

  const MockButton = defineComponent({
    props: {
      icon: { type: [String, Object], default: undefined },
      disabled: { type: Boolean, default: false }
    },
    emits: ['click'],
    setup(buttonProps, { attrs, emit }) {
      return () => h('button', {
        ...attrs,
        'type': 'button',
        'disabled': buttonProps.disabled || undefined,
        'data-mock-button': 'true',
        'onClick': (event: MouseEvent) => emit('click', event)
      })
    }
  })

  const MockIcon = defineComponent({
    props: { icon: { type: [String, Object], default: undefined } },
    setup(iconProps, { attrs }) {
      return () => h('span', { ...attrs, 'data-mock-icon': String(iconProps.icon ?? '') })
    }
  })

  const app = createApp(defineComponent({
    setup() {
      const design = new ChatQuoteDesign<ChatQuoteComponents, ChatQuoteExpose, ChatQuoteClasses, ChatQuoteProps>(
        'd1.chatQuote',
        props,
        {
          emits: (type: string, ...args: unknown[]) => {
            emits[type]?.(...args)
          },
          components: {
            button: MockButton,
            icon: MockIcon
          }
        }
      )

      exposedApi = design.expose() as ChatQuoteExpose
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

describe('ChatQuote (unit, integration & include)', () => {
  it('truncates long text and builds normalized quote item lazily', () => {
    const scope = effectScope()
    const props = reactive<ChatQuoteProps>({
      ...defaultsChatQuote,
      id: 'q1',
      messageId: 'm1',
      author: 'Assistant',
      text: 'This is a very long quoted passage for testing truncation',
      maxLength: 20
    })
    const element = ref<HTMLDivElement | undefined>(undefined)
    const naming = new DesignName('d1.chatQuote')

    scope.run(() => {
      const quote = new ChatQuote(props, element, naming)
      expect(quote.hasInstance('button')).toBe(false)
      expect(quote.i('quoteText').getDisplayText()).toBe('This is a very long…')
      expect(quote.i('quoteText').getItem()).toEqual({
        id: 'q1',
        messageId: 'm1',
        author: 'Assistant',
        text: 'This is a very long quoted passage for testing truncation'
      })
    })

    scope.stop()
  })

  it('renders inline clickable quote with separate non-nested remove button', async () => {
    const onClick = vi.fn()
    const onRemove = vi.fn()
    const { host, exposedApi } = mountChatQuote(
      {
        id: 'q-inline',
        messageId: 'msg-42',
        author: 'Gemini',
        text: 'считан и обновлён 00-constructors-dependencies.md',
        maxLength: 28,
        inline: true,
        clickable: true,
        removable: true
      },
      { click: onClick, remove: onRemove }
    )

    const bodyButton = host.querySelector<HTMLButtonElement>('.d1-chatQuote__body')
    const removeButton = host.querySelector<HTMLButtonElement>('[data-mock-button]')

    expect(bodyButton?.tagName).toBe('BUTTON')
    expect(bodyButton?.contains(removeButton)).toBe(false)
    expect(host.querySelector('.d1-chatQuote__text')?.textContent).toBe('считан и обновлён 00-constru…')
    expect(exposedApi?.getItem().messageId).toBe('msg-42')

    bodyButton?.click()
    await nextTick()
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onRemove).not.toHaveBeenCalled()

    removeButton?.click()
    await nextTick()
    expect(onRemove).toHaveBeenCalledTimes(1)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('blocks click and remove when disabled without placing aria-disabled on non-widget root', () => {
    const onClick = vi.fn()
    const onRemove = vi.fn()
    const { host } = mountChatQuote(
      {
        text: 'Disabled quote',
        clickable: true,
        removable: true,
        disabled: true
      },
      { click: onClick, remove: onRemove }
    )

    const root = host.firstElementChild as HTMLDivElement | null
    expect(root).not.toBeNull()
    expect(root?.hasAttribute('aria-disabled')).toBe(false)

    host.querySelector<HTMLButtonElement>('.d1-chatQuote__body')?.click()
    host.querySelector<HTMLButtonElement>('[data-mock-button]')?.click()

    expect(onClick).not.toHaveBeenCalled()
    expect(onRemove).not.toHaveBeenCalled()
  })

  it('truncates text safely without splitting emoji surrogate pairs', () => {
    const { host } = mountChatQuote({
      text: 'Hello 😀😀😀 world',
      maxLength: 8
    })

    expect(host.querySelector('.d1-chatQuote__text')?.textContent).toBe('Hello 😀😀…')
  })

  it('verifies ChatQuoteInclude truthiness boundaries', () => {
    const scope = effectScope()
    const naming = new DesignName('d1.parent')

    scope.run(() => {
      const emptyInclude = new ChatQuoteInclude({}, naming, undefined, { text: '' })
      expect(emptyInclude.is).toBe(false)

      const filledInclude = new ChatQuoteInclude({}, naming, undefined, { text: 'Quoted' })
      expect(filledInclude.is).toBe(true)
    })

    scope.stop()
  })
})

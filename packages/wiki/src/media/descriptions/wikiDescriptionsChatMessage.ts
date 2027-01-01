import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChatMessage component properties
 *
 * Описания свойств компонента ChatMessage
 */
export const wikiDescriptionsChatMessage: StorybookComponentsDescriptionItem = {
  name: 'ChatMessage',
  description: {
    en: 'Universal chat message supporting AI, user, operator, and system roles with quotes, attachments, choices, and actions.',
    ru: 'Универсальное сообщение чата для ИИ, пользователя, оператора и системных событий с цитатами, вложениями, вариантами ответа и действиями.'
  },
  possibilities: {
    en: [
      'roles (`user`, `assistant`, `operator`, `system`) and layouts (`bubbles`, `feed`)',
      'embedded quotes, file attachments, and structured `ChatChoices` prompts',
      'streaming cursor, thinking dots, error retry, delivery status, and skeleton states',
      'footer action bar (copy, quote/reply, regenerate, like/dislike, edit, retry) and selection quoting'
    ],
    ru: [
      'роли (`user`, `assistant`, `operator`, `system`) и раскладки (`bubbles`, `feed`)',
      'встроенные цитаты, вложения и блок готовых ответов `ChatChoices`',
      'курсор стриминга, индикатор размышления, повтор при ошибке, статусы доставки и скелетон',
      'панель действий (копирование, цитирование, регенерация, лайк/дизлайк, правка, повтор) и цитирование выделения'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      :author-name="args.authorName ?? 'Gemini'"
      :author-badge="args.authorBadge ?? 'AI'"
      :content="args.content ?? 'Hello! Your parcel is on the way and arrives tomorrow. Can I help with anything else?'"
      :time="args.time ?? '10:24'"
      copyable
      quotable
      regeneratable
      feedbackable
    />
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { ChatQuoteItem } from \'@dxtmisha/constructor/ChatQuote\''
  ],
  stories: [
    {
      id: 'ChatMessageRoles',
      name: {
        en: 'Roles, layouts and statuses',
        ru: 'Роли, раскладки и статусы'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent role="system" content="Today"/>
          <DesignComponent
            role="assistant"
            author-name="Gemini"
            author-badge="AI"
            content="Hello! How can I assist you?"
            time="2m ago"
            copyable
            quotable
            regeneratable
            feedbackable
          />
          <DesignComponent
            role="user"
            content="Check my last invoice please."
            time="1m ago"
            status="read"
          />
          <DesignComponent
            role="operator"
            author-name="Anna"
            author-badge="Operator"
            status="thinking"
          />
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(4)
await expect(items[0]).toHaveClass('design-component--role--system')
await expect(items[2]).toHaveClass('design-component--align--outgoing')
await expect(items[3]).toHaveClass('design-component--status--thinking')
      `
    },
    {
      id: 'ChatMessageEventQuote',
      name: {
        en: 'Event: quote',
        ru: 'Событие: quote'
      },
      setup: `
      const quoted = ref('')
      const onQuote = (item: ChatQuoteItem) => {
        quoted.value = item.text
      }

      return { quoted, onQuote }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            id="m-quote"
            author-name="Assistant"
            content="Quote this reply into the composer."
            quotable
            @quote="onQuote"
          />
          <div class="wiki-storybook-card">Quoted: <span data-testid="quoted">{{ quoted }}</span></div>
        </div>
      `,
      play: `
const quoteButton = canvasElement.querySelector('[aria-label="Reply"], [data-chat-action="quote"]') as HTMLElement
await userEvent.click(quoteButton)
await expect(canvasElement.querySelector('[data-testid="quoted"]')).toHaveTextContent('Quote this reply into the composer.')
      `
    },
    {
      id: 'ChatMessageTestStates',
      name: {
        en: 'Test: Feed layout, grouped, highlighted and error states',
        ru: 'Тест: Лента, группировка, подсветка и ошибка'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent layout="feed" status="streaming" content="Streaming response tokens"/>
          <DesignComponent grouped highlighted status="error" content="Failed to send message"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(2)
await expect(items[0]).toHaveClass('design-component--layout--feed')
await expect(items[0]).toHaveClass('design-component--status--streaming')
await expect(items[1]).toHaveClass('design-component--grouped')
await expect(items[1]).toHaveClass('design-component--highlighted')
await expect(items[1]).toHaveClass('design-component--status--error')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChatMessage'} type={'chatMessage'}/>

<StorybookDescriptions componentName={'ChatMessage'} type={'roles'}/>
<Canvas of={Component.ChatMessageRoles}/>
    `,
    events: `
<StorybookDescriptions componentName={'ChatMessage'} type={'event.quote'}/>
<Canvas of={Component.ChatMessageEventQuote}/>
    `
  },
  ai: {
    description: 'Displays a single chat message supporting AI, user, operator, and system roles, bubbles or feed layouts, quotes, attachments, choices, streaming/thinking states, and message actions.',
    render: `
<div :class="classDemo.item">
  <DesignComponent
    role="assistant"
    author-name="Assistant"
    author-badge="AI"
    content="Ready to help with your workspace."
    time="Just now"
    copyable
    quotable
  />
</div>
    `
  }
}

import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChatMessage from './D1ChatMessage.vue'
import { ChatMessageWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { ChatQuoteItem } from '@dxtmisha/constructor/ChatQuote'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChatMessage',
  component: D1ChatMessage,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChatMessageWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChatMessageWikiStorybook.getWiki(),
  args: ChatMessageWikiStorybook.getValues()
} satisfies Meta<typeof D1ChatMessage>

export default meta

type Story = StoryObj<typeof meta>

export const ChatMessage: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatMessage },
    setup: () => ({ args }),
    template: `
      <D1ChatMessage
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
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatMessage')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChatMessageRoles: Story = {
  name: 'Роли, раскладки и статусы',
  render: () => ({
    components: { D1ChatMessage },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatMessage role="system" content="Today"/>
          <D1ChatMessage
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
          <D1ChatMessage
            role="user"
            content="Check my last invoice please."
            time="1m ago"
            status="read"
          />
          <D1ChatMessage
            role="operator"
            author-name="Anna"
            author-badge="Operator"
            status="thinking"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatMessage')
    await expect(items.length).toBe(4)
    await expect(items[0]).toHaveClass('d1-chatMessage--role--system')
    await expect(items[2]).toHaveClass('d1-chatMessage--align--outgoing')
    await expect(items[3]).toHaveClass('d1-chatMessage--status--thinking')
  }
}
export const ChatMessageEventQuote: Story = {
  name: 'Событие: quote',
  render: () => ({
    components: { D1ChatMessage },
    setup() {
      const quoted = ref('')
      const onQuote = (item: ChatQuoteItem) => {
        quoted.value = item.text
      }

      return { quoted, onQuote }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatMessage
            id="m-quote"
            author-name="Assistant"
            content="Quote this reply into the composer."
            quotable
            @quote="onQuote"
          />
          <div class="wiki-storybook-card">Quoted: <span data-testid="quoted">{{ quoted }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const quoteButton = canvasElement.querySelector('[aria-label="Reply"], [data-chat-action="quote"]') as HTMLElement
    await userEvent.click(quoteButton)
    await expect(canvasElement.querySelector('[data-testid="quoted"]')).toHaveTextContent('Quote this reply into the composer.')
  }
}
export const ChatMessageTestStates: Story = {
  name: 'Тест: Лента, группировка, подсветка и ошибка',
  render: () => ({
    components: { D1ChatMessage },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatMessage layout="feed" status="streaming" content="Streaming response tokens"/>
          <D1ChatMessage grouped highlighted status="error" content="Failed to send message"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatMessage')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chatMessage--layout--feed')
    await expect(items[0]).toHaveClass('d1-chatMessage--status--streaming')
    await expect(items[1]).toHaveClass('d1-chatMessage--grouped')
    await expect(items[1]).toHaveClass('d1-chatMessage--highlighted')
    await expect(items[1]).toHaveClass('d1-chatMessage--status--error')
  }
}
// :story-items [!] System label / Системная метка

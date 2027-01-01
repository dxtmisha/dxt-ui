import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Chat from './D1Chat.vue'
import { ChatWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { ChatChoiceOption } from '@dxtmisha/constructor/ChatChoices'
import type { ChatMessageItem } from '@dxtmisha/constructor/ChatMessage'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Chat',
  component: D1Chat,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChatWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChatWikiStorybook.getWiki(),
  args: ChatWikiStorybook.getValues()
} satisfies Meta<typeof D1Chat>

export default meta

type Story = StoryObj<typeof meta>

export const Chat: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Chat },
    setup: () => ({ args }),
    template: `
      <D1Chat
      style="height: 480px;"
      v-bind="args"
      show-composer
      :messages="args.messages ?? [
        { id: '1', role: 'system', content: 'Today' },
        { id: '2', role: 'user', content: 'Hello! Where is my order?' },
        { id: '3', role: 'operator', authorName: 'Anna', authorBadge: 'Operator', content: 'Hi! Let me check that for you.' },
        { id: '4', role: 'operator', authorName: 'Anna', authorBadge: 'Operator', content: 'Your parcel is on the way and arrives tomorrow.' },
        { id: '5', role: 'user', content: 'Great, thank you!' }
      ]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chat')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('[role="log"]')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChatEmpty: Story = {
  name: 'Пустое состояние и стартовые подсказки',
  render: () => ({
    components: { D1Chat },
    setup() {
      const suggestions: ChatChoiceOption[] = [
        { value: 'summary', label: 'Summarize this document' },
        { value: 'operator', label: 'Connect to live support' }
      ]

      return { suggestions }
    },
    template: `
        
        <D1Chat
          style="height: 360px;"
          empty-title="How can we help today?"
          empty-description="Ask our AI assistant or switch to a live operator anytime."
          :suggestions="suggestions"
        />
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-chat__emptyTitle')).toHaveTextContent('How can we help today?')
    await expect(canvasElement.querySelectorAll('[data-chat-suggestion]').length).toBe(2)
  }
}
export const ChatEventSuggestionSelect: Story = {
  name: 'Событие: suggestionSelect',
  render: () => ({
    components: { D1Chat },
    setup() {
      const selectedPrompt = ref('')
      const suggestions: ChatChoiceOption[] = [
        { value: 'summary', label: 'Summarize this document' },
        { value: 'operator', label: 'Connect to live support' }
      ]
      const onSuggestionSelect = (option: ChatChoiceOption) => {
        selectedPrompt.value = option.label
      }

      return { suggestions, selectedPrompt, onSuggestionSelect }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Chat
            style="height: 360px;"
            empty-title="Start with a quick prompt"
            :suggestions="suggestions"
            @suggestion-select="onSuggestionSelect"
          />
          <div class="wiki-storybook-card">Selected: <span data-testid="selected">{{ selectedPrompt }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const suggestionButton = canvasElement.querySelector('[data-chat-suggestion="summary"]') as HTMLElement
    await userEvent.click(suggestionButton)
    await expect(canvasElement.querySelector('[data-testid="selected"]')).toHaveTextContent('Summarize this document')
  }
}
export const ChatTestLayouts: Story = {
  name: 'Тест: Режимы feed и bubbles со статусом набора и бейджем непрочитанных',
  render: () => ({
    components: { D1Chat },
    setup() {
      const messages: ChatMessageItem[] = [
        { id: '1', role: 'system', content: 'Today' },
        { id: '2', role: 'user', content: 'Hello!' },
        { id: '3', role: 'operator', authorName: 'Anna', authorBadge: 'Operator', content: 'Hi! How can I help?' }
      ]

      return { messages }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Chat
            style="height: 320px;"
            layout="bubbles"
            :messages="messages"
            typing
            typing-text="Anna is typing..."
            :unread-count="2"
          />
          <D1Chat
            style="height: 320px;"
            layout="feed"
            compact
            :messages="messages"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chat')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chat--layout--bubbles')
    await expect(items[1]).toHaveClass('d1-chat--layout--feed')
    await expect(items[1]).toHaveClass('d1-chat--compact')
  }
}
// :story-items [!] System label / Системная метка

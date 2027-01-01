import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Chat component properties
 *
 * Описания свойств компонента Chat
 */
export const wikiDescriptionsChat: StorybookComponentsDescriptionItem = {
  name: 'Chat',
  description: {
    en: 'Complete chat workspace container for AI assistants and live support operators.',
    ru: 'Полноценный контейнер рабочего пространства чата для ИИ-ассистентов и операторов поддержки.'
  },
  possibilities: {
    en: [
      'bubbles and feed layouts (`layout`) with automatic consecutive author grouping',
      'smart auto-scroll, floating scroll-to-bottom button with `unreadCount`, and `scrollToMessage` highlight',
      'empty state with clickable starter `suggestions` and live `typingText` status bar',
      'full-chat drag-and-drop file overlay and accessible `role="log"` thread semantics'
    ],
    ru: [
      'раскладки `bubbles` и `feed` с автогруппировкой подряд идущих сообщений одного автора',
      'умный автоскролл, кнопка возврата вниз с `unreadCount` и подсветка при `scrollToMessage`',
      'пустое состояние со стартовыми подсказками `suggestions` и строкой статуса `typingText`',
      'оверлей перетаскивания файлов поверх всего чата и доступная семантика `role="log"`'
    ]
  },
  render: `
    <DesignComponent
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
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.querySelector('[role="log"]')).toBeInTheDocument()
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { ChatChoiceOption } from \'@dxtmisha/constructor/ChatChoices\'',
    'import type { ChatMessageItem } from \'@dxtmisha/constructor/ChatMessage\''
  ],
  stories: [
    {
      id: 'ChatEmpty',
      name: {
        en: 'Empty state and starter suggestions',
        ru: 'Пустое состояние и стартовые подсказки'
      },
      setup: `
      const suggestions: ChatChoiceOption[] = [
        { value: 'summary', label: 'Summarize this document' },
        { value: 'operator', label: 'Connect to live support' }
      ]

      return { suggestions }
      `,
      template: `
        <DesignComponent
          style="height: 360px;"
          empty-title="How can we help today?"
          empty-description="Ask our AI assistant or switch to a live operator anytime."
          :suggestions="suggestions"
        />
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__emptyTitle')).toHaveTextContent('How can we help today?')
await expect(canvasElement.querySelectorAll('[data-chat-suggestion]').length).toBe(2)
      `
    },
    {
      id: 'ChatEventSuggestionSelect',
      name: {
        en: 'Event: suggestionSelect',
        ru: 'Событие: suggestionSelect'
      },
      setup: `
      const selectedPrompt = ref('')
      const suggestions: ChatChoiceOption[] = [
        { value: 'summary', label: 'Summarize this document' },
        { value: 'operator', label: 'Connect to live support' }
      ]
      const onSuggestionSelect = (option: ChatChoiceOption) => {
        selectedPrompt.value = option.label
      }

      return { suggestions, selectedPrompt, onSuggestionSelect }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            style="height: 360px;"
            empty-title="Start with a quick prompt"
            :suggestions="suggestions"
            @suggestion-select="onSuggestionSelect"
          />
          <div class="wiki-storybook-card">Selected: <span data-testid="selected">{{ selectedPrompt }}</span></div>
        </div>
      `,
      play: `
const suggestionButton = canvasElement.querySelector('[data-chat-suggestion="summary"]') as HTMLElement
await userEvent.click(suggestionButton)
await expect(canvasElement.querySelector('[data-testid="selected"]')).toHaveTextContent('Summarize this document')
      `
    },
    {
      id: 'ChatTestLayouts',
      name: {
        en: 'Test: Feed and bubbles layouts with typing status and unread badge',
        ru: 'Тест: Режимы feed и bubbles со статусом набора и бейджем непрочитанных'
      },
      setup: `
      const messages: ChatMessageItem[] = [
        { id: '1', role: 'system', content: 'Today' },
        { id: '2', role: 'user', content: 'Hello!' },
        { id: '3', role: 'operator', authorName: 'Anna', authorBadge: 'Operator', content: 'Hi! How can I help?' }
      ]

      return { messages }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            style="height: 320px;"
            layout="bubbles"
            :messages="messages"
            typing
            typing-text="Anna is typing..."
            :unread-count="2"
          />
          <DesignComponent
            style="height: 320px;"
            layout="feed"
            compact
            :messages="messages"
          />
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(2)
await expect(items[0]).toHaveClass('design-component--layout--bubbles')
await expect(items[1]).toHaveClass('design-component--layout--feed')
await expect(items[1]).toHaveClass('design-component--compact')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Chat'} type={'chat'}/>

<StorybookDescriptions componentName={'Chat'} type={'empty'}/>
<Canvas of={Component.ChatEmpty}/>
    `,
    events: `
<StorybookDescriptions componentName={'Chat'} type={'event.suggestionSelect'}/>
<Canvas of={Component.ChatEventSuggestionSelect}/>
    `
  },
  ai: {
    description: 'Provides a complete chat workspace container for AI assistants and live operators with bubbles/feed layouts, auto-scroll, unread scroll-to-bottom button, drag-and-drop overlay, starter suggestions, and composer footer.',
    render: `
<div :class="classDemo.item">
  <DesignComponent
    empty-title="Start a conversation"
    :suggestions="[{ value: 'help', label: 'Explain architecture' }]"
  />
</div>
    `
  }
}

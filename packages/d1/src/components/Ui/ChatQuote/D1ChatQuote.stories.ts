import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChatQuote from './D1ChatQuote.vue'
import { ChatQuoteWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { ChatQuoteItem } from '@dxtmisha/constructor/ChatQuote'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChatQuote',
  component: D1ChatQuote,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChatQuoteWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChatQuoteWikiStorybook.getWiki(),
  args: ChatQuoteWikiStorybook.getValues()
} satisfies Meta<typeof D1ChatQuote>

export default meta

type Story = StoryObj<typeof meta>

export const ChatQuote: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatQuote },
    setup: () => ({ args }),
    template: `
      <D1ChatQuote
      v-bind="args"
      :author="args.author ?? 'Assistant'"
      :text="args.text ?? 'Your parcel is on the way and arrives tomorrow.'"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatQuote')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChatQuoteInline: Story = {
  name: 'Строчный и блочный режимы',
  render: () => ({
    components: { D1ChatQuote },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatQuote
            author="Assistant"
            text="Check the token schema before regenerating design styles."
            clickable
          />
          <D1ChatQuote
            text="Updated 00-constructors-dependencies.md with new coverage metrics"
            inline
            removable
            :max-length="34"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatQuote')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chatQuote--clickable')
    await expect(items[1]).toHaveClass('d1-chatQuote--inline')
  }
}
export const ChatQuoteEventRemove: Story = {
  name: 'Событие: remove',
  render: () => ({
    components: { D1ChatQuote },
    setup() {
      const removedText = ref('')
      const onRemove = (item: ChatQuoteItem) => {
        removedText.value = item.text
      }

      return { removedText, onRemove }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatQuote
            text="Selected fragment to remove"
            inline
            removable
            @remove="onRemove"
          />
          <div class="wiki-storybook-card">Removed: <span data-testid="removed">{{ removedText }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const removeButton = canvasElement.querySelector('.d1-chatQuote__remove') as HTMLElement
    await userEvent.click(removeButton)
    await expect(canvasElement.querySelector('[data-testid="removed"]')).toHaveTextContent('Selected fragment to remove')
  }
}
export const ChatQuoteTestStates: Story = {
  name: 'Тест: Отключённое, кликабельное состояния и усечение',
  render: () => ({
    components: { D1ChatQuote },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatQuote text="Disabled quote" clickable removable disabled/>
          <D1ChatQuote text="Long text that gets truncated cleanly" :max-length="12"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatQuote')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chatQuote--disabled')
    await expect(items[1]?.querySelector('.d1-chatQuote__text')?.textContent).toBe('Long text th…')
  }
}
// :story-items [!] System label / Системная метка

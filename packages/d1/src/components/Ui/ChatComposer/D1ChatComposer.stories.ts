import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChatComposer from './D1ChatComposer.vue'
import { ChatComposerWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { ChatAttachmentItem, ChatComposerSubmitData } from '@dxtmisha/constructor/ChatComposer'
import type { ChatQuoteItem } from '@dxtmisha/constructor/ChatQuote'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChatComposer',
  component: D1ChatComposer,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChatComposerWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChatComposerWikiStorybook.getWiki(),
  args: ChatComposerWikiStorybook.getValues()
} satisfies Meta<typeof D1ChatComposer>

export default meta

type Story = StoryObj<typeof meta>

export const ChatComposer: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatComposer },
    setup: () => ({ args }),
    template: `
      <D1ChatComposer v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatComposer')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChatComposerContext: Story = {
  name: 'Цитаты, вложения и стриминг',
  render: () => ({
    components: { D1ChatComposer },
    setup() {
      const quotes: ChatQuoteItem[] = [
        { id: 'q1', messageId: 'm1', author: 'Assistant', text: 'Updated 00-constructors-dependencies.md' }
      ]
      const attachments: ChatAttachmentItem[] = [
        { id: 'a1', name: 'architecture.pdf', size: 245000, status: 'uploaded' },
        { id: 'a2', name: 'screenshot.png', size: 84200, status: 'uploading', progress: 65 }
      ]

      return { quotes, attachments }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatComposer quote-inline :quotes="quotes" value="Please check this section"/>
          <D1ChatComposer :attachments="attachments" streaming value="Generating reply..."/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatComposer')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chatComposer--quoteInline')
    await expect(items[1]).toHaveClass('d1-chatComposer--streaming')
  }
}
export const ChatComposerEventSubmit: Story = {
  name: 'Событие: submit',
  render: () => ({
    components: { D1ChatComposer },
    setup() {
      const submittedText = ref('')
      const onSubmit = (data: ChatComposerSubmitData) => {
        submittedText.value = data.text
      }

      return { submittedText, onSubmit }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatComposer value="Hello chat" @submit="onSubmit"/>
          <div class="wiki-storybook-card">Submitted: <span data-testid="submitted">{{ submittedText }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const submitButton = canvasElement.querySelector('.d1-chatComposer__submitButton') as HTMLElement
    await userEvent.click(submitButton)
    await expect(canvasElement.querySelector('[data-testid="submitted"]')).toHaveTextContent('Hello chat')
  }
}
export const ChatComposerTestStates: Story = {
  name: 'Тест: Отключённое и readonly состояния',
  render: () => ({
    components: { D1ChatComposer },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatComposer disabled value="Disabled composer"/>
          <D1ChatComposer readonly value="Readonly composer"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatComposer')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chatComposer--disabled')
    await expect(items[1]).toHaveClass('d1-chatComposer--readonly')
  }
}
// :story-items [!] System label / Системная метка

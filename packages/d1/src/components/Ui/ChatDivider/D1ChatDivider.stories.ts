import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChatDivider from './D1ChatDivider.vue'
import { ChatDividerWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChatDivider',
  component: D1ChatDivider,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChatDividerWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChatDividerWikiStorybook.getWiki(),
  args: ChatDividerWikiStorybook.getValues()
} satisfies Meta<typeof D1ChatDivider>

export default meta

type Story = StoryObj<typeof meta>

export const ChatDivider: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatDivider },
    setup: () => ({ args }),
    template: `
      <D1ChatDivider v-bind="args" label="Today"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatDivider')
    await expect(component).toHaveAttribute('role', 'separator')
    await expect(component).toHaveTextContent('Today')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChatDividerType: Story = {
  name: 'Дата и непрочитанные',
  render: () => ({
    components: { D1ChatDivider },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatDivider label="Yesterday"/>
          <D1ChatDivider type="unread"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatDivider')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveTextContent('Yesterday')
    await expect(items[1]).toHaveClass('d1-chatDivider--type--unread')
    await expect(items[1]).toHaveTextContent('New messages')
  }
}
export const ChatDividerSlots: Story = {
  name: 'Слот',
  render: () => ({
    components: { D1ChatDivider },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatDivider>
            <strong>Chat started</strong>
          </D1ChatDivider>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatDivider')
    await expect(component?.querySelector('strong')).toHaveTextContent('Chat started')
  }
}
export const ChatDividerTestLabel: Story = {
  name: 'Тест: Свой текст непрочитанных и пустой разделитель',
  render: () => ({
    components: { D1ChatDivider },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatDivider type="unread" label="5 new messages"/>
          <D1ChatDivider/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatDivider')
    await expect(items[0]).toHaveTextContent('5 new messages')
    await expect(items[1]?.querySelector('.d1-chatDivider__label')).not.toBeInTheDocument()
  }
}
// :story-items [!] System label / Системная метка

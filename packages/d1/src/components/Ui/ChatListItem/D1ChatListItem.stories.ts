import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChatListItem from './D1ChatListItem.vue'
import { ChatListItemWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChatListItem',
  component: D1ChatListItem,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChatListItemWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChatListItemWikiStorybook.getWiki(),
  args: ChatListItemWikiStorybook.getValues()
} satisfies Meta<typeof D1ChatListItem>

export default meta

type Story = StoryObj<typeof meta>

export const ChatListItem: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatListItem },
    setup: () => ({ args }),
    template: `
      <D1ChatListItem v-bind="args" name="Anna" message="See you tomorrow!" time="12:30"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatListItem')
    await expect(component).toHaveTextContent('Anna')
    await expect(component).toHaveTextContent('See you tomorrow!')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChatListItemUnread: Story = {
  name: 'Непрочитанные и набор текста',
  render: () => ({
    components: { D1ChatListItem },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Boris" message="Invoice attached" time="11:02" :unread="3"/>
          <D1ChatListItem name="Chi" time="10:00" typing/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatListItem')
    await expect(items[0]).toHaveClass('d1-chatListItem--unread')
    await expect(items[0]).toHaveTextContent('3')
    await expect(items[1]).toHaveClass('d1-chatListItem--typing')
    await expect(items[1]).toHaveTextContent('Typing')
  }
}
export const ChatListItemSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1ChatListItem },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Anna" time="12:00">
            <template #default>
              <span data-testid="preview">Photo</span>
            </template>
            <template #meta>
              <span data-testid="meta">Pinned</span>
            </template>
          </D1ChatListItem>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="preview"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-testid="meta"]')).toBeInTheDocument()
  }
}
export const ChatListItemTestStates: Story = {
  name: 'Тест: Выбранный, отключённый и ссылка',
  render: () => ({
    components: { D1ChatListItem },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Selected" selected/>
          <D1ChatListItem name="Disabled" disabled/>
          <D1ChatListItem name="Link" href="#chat"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatListItem')
    await expect(items[0]).toHaveClass('d1-chatListItem--selected')
    await expect(items[1]).toBeDisabled()
    await expect(items[2]?.tagName).toBe('A')
  }
}
export const ChatListItemTestClick: Story = {
  name: 'Тест: Клик',
  render: () => ({
    components: { D1ChatListItem },
    setup() {
      const count = ref(0)
      const onClick = () => {
        count.value++
      }

      return { count, onClick }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Anna" @click="onClick"/>
          <div class="wiki-storybook-card">Clicks: <span data-testid="result">{{ count }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-chatListItem') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}
// :story-items [!] System label / Системная метка

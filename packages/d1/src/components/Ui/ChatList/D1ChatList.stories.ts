import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChatList from './D1ChatList.vue'
import { ChatListWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChatList',
  component: D1ChatList,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChatListWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChatListWikiStorybook.getWiki(),
  args: ChatListWikiStorybook.getValues()
} satisfies Meta<typeof D1ChatList>

export default meta

type Story = StoryObj<typeof meta>

export const ChatList: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatList },
    setup: () => ({ args }),
    template: `
      <D1ChatList v-bind="args" :list="[{ id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 }, { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' }]"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatList')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelectorAll('li').length).toBe(2)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChatListSelected: Story = {
  name: 'Выбранный диалог',
  render: () => ({
    components: { D1ChatList },
    setup() {
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      const selected = ref('anna')

      return { list, selected }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="list" v-model:selected="selected"/>
          <div class="wiki-storybook-card">Selected: <span data-testid="result">{{ selected }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll('.d1-chatList li > *')
    await userEvent.click(buttons[1] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('boris')
  }
}
export const ChatListEventSelect: Story = {
  name: 'Событие: select',
  render: () => ({
    components: { D1ChatList },
    setup() {
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      const result = ref('')
      const onSelect = (id: string | number) => {
        result.value = String(id)
      }

      return { list, result, onSelect }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="list" @select="onSelect"/>
          <div class="wiki-storybook-card">Opened: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll('.d1-chatList li > *')
    await userEvent.click(buttons[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('anna')
  }
}
export const ChatListSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1ChatList },
    setup() {
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="list">
            <template #meta>
              <span data-testid="meta">Pinned</span>
            </template>
            <span data-testid="after">Load more</span>
          </D1ChatList>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-testid="meta"]').length).toBe(3)
    await expect(canvasElement.querySelector('[data-testid="after"]')).toBeInTheDocument()
  }
}
export const ChatListTestEmpty: Story = {
  name: 'Тест: Пустой список и отключённая строка',
  render: () => ({
    components: { D1ChatList },
    setup() {
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="[]"/>
          <D1ChatList :list="list"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatList')
    await expect(items[0]).toHaveTextContent('No conversations yet')
    await expect(items[1]?.querySelectorAll('li > *')[2]).toBeDisabled()
  }
}
// :story-items [!] System label / Системная метка

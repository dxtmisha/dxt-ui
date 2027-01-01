import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChatReactions from './D1ChatReactions.vue'
import { ChatReactionsWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChatReactions',
  component: D1ChatReactions,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChatReactionsWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChatReactionsWikiStorybook.getWiki(),
  args: ChatReactionsWikiStorybook.getValues()
} satisfies Meta<typeof D1ChatReactions>

export default meta

type Story = StoryObj<typeof meta>

export const ChatReactions: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatReactions },
    setup: () => ({ args }),
    template: `
      <D1ChatReactions v-bind="args" :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatReactions')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelectorAll('.d1-chatReactions__item').length).toBe(2)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChatReactionsAddable: Story = {
  name: 'Кнопка добавления',
  render: () => ({
    components: { D1ChatReactions },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" addable/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-chatReactions__add')).toBeInTheDocument()
  }
}
export const ChatReactionsEventSelect: Story = {
  name: 'Событие: select',
  render: () => ({
    components: { D1ChatReactions },
    setup() {
      const result = ref('')
      const onSelect = (value: string, selected: boolean) => {
        result.value = `${value} ${selected}`
      }

      return { result, onSelect }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" @select="onSelect"/>
          <div class="wiki-storybook-card">Selected: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatReactions__item')
    await userEvent.click(items[1] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('❤️ true')
  }
}
export const ChatReactionsEventAdd: Story = {
  name: 'Событие: add',
  render: () => ({
    components: { D1ChatReactions },
    setup() {
      const count = ref(0)
      const onAdd = () => {
        count.value++
      }

      return { count, onAdd }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" addable @add="onAdd"/>
          <div class="wiki-storybook-card">Pressed: <span data-testid="result">{{ count }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-chatReactions__add') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}
export const ChatReactionsSlots: Story = {
  name: 'Слот',
  render: () => ({
    components: { D1ChatReactions },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]">
            <span data-testid="slot">Who reacted</span>
          </D1ChatReactions>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="slot"]')).toBeInTheDocument()
  }
}
export const ChatReactionsTestStates: Story = {
  name: 'Тест: Нулевой счётчик, отключение и пустой список',
  render: () => ({
    components: { D1ChatReactions },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatReactions :list="[{ value: '👍', count: 1 }, { value: '😢', count: 0 }]" addable disabled/>
          <D1ChatReactions :list="[]"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatReactions')
    await expect(items[0]?.querySelectorAll('.d1-chatReactions__item').length).toBe(1)
    await expect(items[0]?.querySelector('.d1-chatReactions__add')).toBeDisabled()
    await expect(items[1]?.querySelectorAll('.d1-chatReactions__item').length ?? 0).toBe(0)
  }
}
// :story-items [!] System label / Системная метка

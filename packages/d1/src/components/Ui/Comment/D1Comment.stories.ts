import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Comment from './D1Comment.vue'
import { CommentWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Comment',
  component: D1Comment,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CommentWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CommentWikiStorybook.getWiki(),
  args: CommentWikiStorybook.getValues()
} satisfies Meta<typeof D1Comment>

export default meta

type Story = StoryObj<typeof meta>

export const Comment: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Comment },
    setup: () => ({ args }),
    template: `
      <D1Comment v-bind="args" author-name="Anna" time="2 hours ago" content="Fast delivery, thank you!"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-comment')
    await expect(component).toHaveTextContent('Anna')
    await expect(component).toHaveTextContent('Fast delivery, thank you!')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CommentRating: Story = {
  name: 'Отзыв с оценкой',
  render: () => ({
    components: { D1Comment },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Boris" content="Good quality." :rating="4"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-comment__rating')).toBeInTheDocument()
  }
}
export const CommentActions: Story = {
  name: 'Действия',
  render: () => ({
    components: { D1Comment },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Anna" content="All actions." likeable replyable editable removable liked :likes="15"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.d1-comment__action').length).toBe(4)
    await expect(canvasElement.querySelector('.d1-comment__actions')).toHaveTextContent('15')
  }
}
export const CommentEventLike: Story = {
  name: 'Событие: like',
  render: () => ({
    components: { D1Comment },
    setup() {
      const result = ref('')
      const onLike = (liked: boolean, id: string | number) => {
        result.value = `${liked} ${id}`
      }

      return { result, onLike }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Like me." likeable @like="onLike"/>
          <div class="wiki-storybook-card">Like: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('.d1-comment__action')[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('true 1')
  }
}
export const CommentEventReply: Story = {
  name: 'Событие: reply',
  render: () => ({
    components: { D1Comment },
    setup() {
      const result = ref('')
      const onReply = (id: string | number) => {
        result.value = `${id}`
      }

      return { result, onReply }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Reply to me." replyable @reply="onReply"/>
          <div class="wiki-storybook-card">Reply: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('.d1-comment__action')[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}
export const CommentEventEdit: Story = {
  name: 'Событие: edit',
  render: () => ({
    components: { D1Comment },
    setup() {
      const result = ref('')
      const onEdit = (id: string | number) => {
        result.value = `${id}`
      }

      return { result, onEdit }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Edit me." editable @edit="onEdit"/>
          <div class="wiki-storybook-card">Edit: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('.d1-comment__action')[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}
export const CommentEventRemove: Story = {
  name: 'Событие: remove',
  render: () => ({
    components: { D1Comment },
    setup() {
      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = `${id}`
      }

      return { result, onRemove }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Comment id="1" author-name="Anna" content="Delete me." removable @remove="onRemove"/>
          <div class="wiki-storybook-card">Remove: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('.d1-comment__action')[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}
export const CommentSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1Comment },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Anna">
            <template #actions>
              <span data-testid="actions">Share</span>
            </template>
            <template #replies>
              <D1Comment author-name="Support" content="Thank you!"/>
            </template>
          </D1Comment>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="actions"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.d1-comment__replies .d1-comment')).toHaveTextContent('Support')
  }
}
export const CommentTestDisabled: Story = {
  name: 'Тест: Отключённые действия и отсутствие действий',
  render: () => ({
    components: { D1Comment },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Comment author-name="Anna" content="Disabled." likeable replyable disabled/>
          <D1Comment author-name="Boris" content="No actions."/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-comment')
    await expect(items[0]?.querySelector('.d1-comment__action')).toBeDisabled()
    await expect(items[1]?.querySelector('.d1-comment__actions')).not.toBeInTheDocument()
  }
}
// :story-items [!] System label / Системная метка

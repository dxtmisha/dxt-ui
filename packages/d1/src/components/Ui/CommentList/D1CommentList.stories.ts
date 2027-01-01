import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CommentList from './D1CommentList.vue'
import { CommentListWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CommentList',
  component: D1CommentList,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CommentListWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CommentListWikiStorybook.getWiki(),
  args: CommentListWikiStorybook.getValues()
} satisfies Meta<typeof D1CommentList>

export default meta

type Story = StoryObj<typeof meta>

export const CommentList: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CommentList },
    setup: () => ({ args }),
    template: `
      <D1CommentList v-bind="args" :list="[{ id: 1, authorName: 'Anna', content: 'Great product.', replies: [{ id: 2, authorName: 'Support', content: 'Thank you!' }] }]"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-commentList')
    await expect(component).toHaveTextContent('Great product.')
    await expect(component).toHaveTextContent('Thank you!')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CommentListMaxDepth: Story = {
  name: 'Глубина вложенности',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" :max-depth="1"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.d1-commentList__replies').length).toBe(1)
    await expect(canvasElement.querySelector('.d1-commentList__replies')).toHaveTextContent('Agree.')
  }
}
export const CommentListEventLike: Story = {
  name: 'Событие: like',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      const result = ref('')
      const onLike = (liked: boolean, id: string | number) => {
        result.value = `${liked} ${id}`
      }

      return { list, result, onLike }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @like="onLike"/>
          <div class="wiki-storybook-card">Like: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('li button')[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('true 1')
  }
}
export const CommentListEventReply: Story = {
  name: 'Событие: reply',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      const result = ref('')
      const onReply = (id: string | number) => {
        result.value = `${id}`
      }

      return { list, result, onReply }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @reply="onReply"/>
          <div class="wiki-storybook-card">Reply: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('li button')[1] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}
export const CommentListEventEdit: Story = {
  name: 'Событие: edit',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      const result = ref('')
      const onEdit = (id: string | number) => {
        result.value = `${id}`
      }

      return { list, result, onEdit }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @edit="onEdit"/>
          <div class="wiki-storybook-card">Edit: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('li button')[2] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}
export const CommentListEventRemove: Story = {
  name: 'Событие: remove',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = `${id}`
      }

      return { list, result, onRemove }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list" @remove="onRemove"/>
          <div class="wiki-storybook-card">Remove: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll('li button')[3] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}
export const CommentListSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1CommentList },
    setup() {
      const list = [
        {
          id: 1,
          authorName: 'Anna',
          content: 'Great product.',
          likeable: true,
          replyable: true,
          editable: true,
          removable: true,
          replies: [
            { id: 2, authorName: 'Support', content: 'Thank you!', replies: [{ id: 3, authorName: 'Boris', content: 'Agree.' }] }
          ]
        }
      ]

      return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="list">
            <template #reply="{ id }">
              <span data-testid="reply">Form {{ id }}</span>
            </template>
            <span data-testid="after">Show more</span>
          </D1CommentList>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-testid="reply"]').length).toBe(3)
    await expect(canvasElement.querySelector('[data-testid="after"]')).toBeInTheDocument()
  }
}
export const CommentListTestEmpty: Story = {
  name: 'Тест: Пустой список',
  render: () => ({
    components: { D1CommentList },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CommentList :list="[]"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-commentList')
    await expect(component).toHaveTextContent('No comments yet')
  }
}
// :story-items [!] System label / Системная метка

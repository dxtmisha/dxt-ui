import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CommentList component properties
 *
 * Описания свойств компонента CommentList
 */
export const wikiDescriptionsCommentList: StorybookComponentsDescriptionItem = {
  name: 'CommentList',
  description: {
    en: 'Comments and reviews with nested replies.',
    ru: 'Комментарии и отзывы с вложенными ответами.'
  },
  possibilities: {
    en: [
      'comment tree from `list` with `replies`',
      'limit of nesting (`maxDepth`)',
      'empty state with text or a slot',
      'events of every comment with its data'
    ],
    ru: [
      'дерево комментариев из `list` с `replies`',
      'ограничение вложенности (`maxDepth`)',
      'пустое состояние с текстом или слотом',
      'события каждого комментария вместе с его данными'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :list="[{ id: 1, authorName: 'Anna', content: 'Great product.', replies: [{ id: 2, authorName: 'Support', content: 'Thank you!' }] }]"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toHaveTextContent('Great product.')
await expect(component).toHaveTextContent('Thank you!')
  `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation.*)
    // =========================================================================
    {
      id: 'CommentListMaxDepth',
      name: {
        en: 'Nesting depth',
        ru: 'Глубина вложенности'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" :max-depth="1"/>
        </div>
      `,
      play: `
await expect(canvasElement.querySelectorAll('.design-component__replies').length).toBe(1)
await expect(canvasElement.querySelector('.design-component__replies')).toHaveTextContent('Agree.')
      `
    },
    {
      id: 'CommentListEventLike',
      name: {
        en: 'Event: like',
        ru: 'Событие: like'
      },
      setup: `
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
        result.value = \`\${liked} \${id}\`
      }

      return { list, result, onLike }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" @like="onLike"/>
          <div class="wiki-storybook-card">Like: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelectorAll('li button')[0] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('true 1')
      `
    },
    {
      id: 'CommentListEventReply',
      name: {
        en: 'Event: reply',
        ru: 'Событие: reply'
      },
      setup: `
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
        result.value = \`\${id}\`
      }

      return { list, result, onReply }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" @reply="onReply"/>
          <div class="wiki-storybook-card">Reply: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelectorAll('li button')[1] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
      `
    },
    {
      id: 'CommentListEventEdit',
      name: {
        en: 'Event: edit',
        ru: 'Событие: edit'
      },
      setup: `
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
        result.value = \`\${id}\`
      }

      return { list, result, onEdit }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" @edit="onEdit"/>
          <div class="wiki-storybook-card">Edit: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelectorAll('li button')[2] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
      `
    },
    {
      id: 'CommentListEventRemove',
      name: {
        en: 'Event: remove',
        ru: 'Событие: remove'
      },
      setup: `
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
        result.value = \`\${id}\`
      }

      return { list, result, onRemove }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" @remove="onRemove"/>
          <div class="wiki-storybook-card">Remove: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelectorAll('li button')[3] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
      `
    },
    {
      id: 'CommentListSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list">
            <template #reply="{ id }">
              <span data-testid="reply">Form {{ id }}</span>
            </template>
            <span data-testid="after">Show more</span>
          </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelectorAll('[data-testid="reply"]').length).toBe(3)
await expect(canvasElement.querySelector('[data-testid="after"]')).toBeInTheDocument()
      `
    },
    // =========================================================================
    // TIER 2: TEST STORIES (NOT in documentation)
    // =========================================================================
    {
      id: 'CommentListTestEmpty',
      name: {
        en: 'Test: Empty list',
        ru: 'Тест: Пустой список'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="[]"/>
        </div>
      `,
      play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toHaveTextContent('No comments yet')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CommentList'} type={'commentList'}/>

<StorybookDescriptions componentName={'CommentList'} type={'maxDepth'}/>
<Canvas of={Component.CommentListMaxDepth}/>
    `,
    events: `
<StorybookDescriptions componentName={'CommentList'} type={'event.like'}/>
<Canvas of={Component.CommentListEventLike}/>

<StorybookDescriptions componentName={'CommentList'} type={'event.reply'}/>
<Canvas of={Component.CommentListEventReply}/>

<StorybookDescriptions componentName={'CommentList'} type={'event.edit'}/>
<Canvas of={Component.CommentListEventEdit}/>

<StorybookDescriptions componentName={'CommentList'} type={'event.remove'}/>
<Canvas of={Component.CommentListEventRemove}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'CommentList'} type={'slots'}/>
<Canvas of={Component.CommentListSlots}/>
    `
  },
  ai: {
    description: 'Tree of comments or reviews with nesting limit, per-comment actions and an empty state.',
    render: `
<div :class="classDemo.item">
  <DesignComponent :list="[{ id: 1, authorName: 'Anna', content: 'Great product.', replies: [{ id: 2, authorName: 'Support', content: 'Thank you!' }] }]"/>
</div>
    `
  }
}

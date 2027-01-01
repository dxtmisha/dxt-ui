import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Comment component properties
 *
 * Описания свойств компонента Comment
 */
export const wikiDescriptionsComment: StorybookComponentsDescriptionItem = {
  name: 'Comment',
  description: {
    en: 'One comment or review with a rating and actions.',
    ru: 'Один комментарий или отзыв с оценкой и действиями.'
  },
  possibilities: {
    en: [
      'author, avatar, time and text',
      'rating of a review (`rating`)',
      'like, reply, edit and delete buttons, each enabled separately',
      'place for replies'
    ],
    ru: [
      'автор, аватар, время и текст',
      'оценка отзыва (`rating`)',
      'кнопки «нравится», «ответить», «изменить» и «удалить», включаются по отдельности',
      'место для ответов'
    ]
  },
  render: `
    <DesignComponent v-bind="args" author-name="Anna" time="2 hours ago" content="Fast delivery, thank you!"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toHaveTextContent('Anna')
await expect(component).toHaveTextContent('Fast delivery, thank you!')
  `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation.*)
    // =========================================================================
    {
      id: 'CommentRating',
      name: {
        en: 'Review with rating',
        ru: 'Отзыв с оценкой'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent author-name="Boris" content="Good quality." :rating="4"/>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__rating')).toBeInTheDocument()
      `
    },
    {
      id: 'CommentActions',
      name: {
        en: 'Actions',
        ru: 'Действия'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent author-name="Anna" content="All actions." likeable replyable editable removable liked :likes="15"/>
        </div>
      `,
      play: `
await expect(canvasElement.querySelectorAll('.design-component__action').length).toBe(4)
await expect(canvasElement.querySelector('.design-component__actions')).toHaveTextContent('15')
      `
    },
    {
      id: 'CommentEventLike',
      name: {
        en: 'Event: like',
        ru: 'Событие: like'
      },
      setup: `
      const result = ref('')
      const onLike = (liked: boolean, id: string | number) => {
        result.value = \`\${liked} \${id}\`
      }

      return { result, onLike }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent id="1" author-name="Anna" content="Like me." likeable @like="onLike"/>
          <div class="wiki-storybook-card">Like: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelectorAll('.design-component__action')[0] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('true 1')
      `
    },
    {
      id: 'CommentEventReply',
      name: {
        en: 'Event: reply',
        ru: 'Событие: reply'
      },
      setup: `
      const result = ref('')
      const onReply = (id: string | number) => {
        result.value = \`\${id}\`
      }

      return { result, onReply }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent id="1" author-name="Anna" content="Reply to me." replyable @reply="onReply"/>
          <div class="wiki-storybook-card">Reply: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelectorAll('.design-component__action')[0] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
      `
    },
    {
      id: 'CommentEventEdit',
      name: {
        en: 'Event: edit',
        ru: 'Событие: edit'
      },
      setup: `
      const result = ref('')
      const onEdit = (id: string | number) => {
        result.value = \`\${id}\`
      }

      return { result, onEdit }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent id="1" author-name="Anna" content="Edit me." editable @edit="onEdit"/>
          <div class="wiki-storybook-card">Edit: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelectorAll('.design-component__action')[0] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
      `
    },
    {
      id: 'CommentEventRemove',
      name: {
        en: 'Event: remove',
        ru: 'Событие: remove'
      },
      setup: `
      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = \`\${id}\`
      }

      return { result, onRemove }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent id="1" author-name="Anna" content="Delete me." removable @remove="onRemove"/>
          <div class="wiki-storybook-card">Remove: <span data-testid="result">{{ result }}</span></div>
        </div>
      `,
      play: `
await userEvent.click(canvasElement.querySelectorAll('.design-component__action')[0] as HTMLElement)
await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
      `
    },
    {
      id: 'CommentSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent author-name="Anna">
            <template #actions>
              <span data-testid="actions">Share</span>
            </template>
            <template #replies>
              <DesignComponent author-name="Support" content="Thank you!"/>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="actions"]')).toBeInTheDocument()
await expect(canvasElement.querySelector('.design-component__replies .design-component')).toHaveTextContent('Support')
      `
    },
    // =========================================================================
    // TIER 2: TEST STORIES (NOT in documentation)
    // =========================================================================
    {
      id: 'CommentTestDisabled',
      name: {
        en: 'Test: Disabled actions and no actions',
        ru: 'Тест: Отключённые действия и отсутствие действий'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent author-name="Anna" content="Disabled." likeable replyable disabled/>
          <DesignComponent author-name="Boris" content="No actions."/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items[0]?.querySelector('.design-component__action')).toBeDisabled()
await expect(items[1]?.querySelector('.design-component__actions')).not.toBeInTheDocument()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Comment'} type={'comment'}/>

<StorybookDescriptions componentName={'Comment'} type={'rating'}/>
<Canvas of={Component.CommentRating}/>

<StorybookDescriptions componentName={'Comment'} type={'actions'}/>
<Canvas of={Component.CommentActions}/>
    `,
    events: `
<StorybookDescriptions componentName={'Comment'} type={'event.like'}/>
<Canvas of={Component.CommentEventLike}/>

<StorybookDescriptions componentName={'Comment'} type={'event.reply'}/>
<Canvas of={Component.CommentEventReply}/>

<StorybookDescriptions componentName={'Comment'} type={'event.edit'}/>
<Canvas of={Component.CommentEventEdit}/>

<StorybookDescriptions componentName={'Comment'} type={'event.remove'}/>
<Canvas of={Component.CommentEventRemove}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Comment'} type={'slots'}/>
<Canvas of={Component.CommentSlots}/>
    `
  },
  ai: {
    description: 'Comment or product review with author, rating, like, reply, edit and delete actions and a place for replies.',
    render: `
<div :class="classDemo.item">
  <DesignComponent author-name="Anna" content="Fast delivery!" :rating="5" likeable replyable/>
</div>
    `
  }
}

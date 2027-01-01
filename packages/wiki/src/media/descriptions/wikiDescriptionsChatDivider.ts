import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChatDivider component properties
 *
 * Описания свойств компонента ChatDivider
 */
export const wikiDescriptionsChatDivider: StorybookComponentsDescriptionItem = {
  name: 'ChatDivider',
  description: {
    en: 'Separator between chat messages: a date or the beginning of unread messages.',
    ru: 'Разделитель между сообщениями чата: дата или начало непрочитанных сообщений.'
  },
  possibilities: {
    en: [
      'date and unread separator types (`type`)',
      'text through `label` or the default slot',
      'default text for the unread separator',
      'separator semantics for screen readers'
    ],
    ru: [
      'типы разделителя: дата и непрочитанные (`type`)',
      'текст через `label` или слот по умолчанию',
      'текст по умолчанию для разделителя непрочитанных',
      'семантика разделителя для программ чтения с экрана'
    ]
  },
  render: `
    <DesignComponent v-bind="args" label="Today"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toHaveAttribute('role', 'separator')
await expect(component).toHaveTextContent('Today')
  `,
  import: [],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation.*)
    // =========================================================================
    {
      id: 'ChatDividerType',
      name: {
        en: 'Date and unread',
        ru: 'Дата и непрочитанные'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent label="Yesterday"/>
          <DesignComponent type="unread"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(2)
await expect(items[0]).toHaveTextContent('Yesterday')
await expect(items[1]).toHaveClass('design-component--type--unread')
await expect(items[1]).toHaveTextContent('New messages')
      `
    },
    {
      id: 'ChatDividerSlots',
      name: {
        en: 'Slot',
        ru: 'Слот'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent>
            <strong>Chat started</strong>
          </DesignComponent>
        </div>
      `,
      play: `
const component = canvasElement.querySelector('.design-component')
await expect(component?.querySelector('strong')).toHaveTextContent('Chat started')
      `
    },
    // =========================================================================
    // TIER 2: TEST STORIES (NOT in documentation)
    // =========================================================================
    {
      id: 'ChatDividerTestLabel',
      name: {
        en: 'Test: Custom unread text and empty separator',
        ru: 'Тест: Свой текст непрочитанных и пустой разделитель'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent type="unread" label="5 new messages"/>
          <DesignComponent/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items[0]).toHaveTextContent('5 new messages')
await expect(items[1]?.querySelector('.design-component__label')).not.toBeInTheDocument()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChatDivider'} type={'chatDivider'}/>

<StorybookDescriptions componentName={'ChatDivider'} type={'type'}/>
<Canvas of={Component.ChatDividerType}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'ChatDivider'} type={'slots'}/>
<Canvas of={Component.ChatDividerSlots}/>
    `
  },
  ai: {
    description: 'Separator of a message feed showing a date or the start of unread messages.',
    render: `
<div :class="classDemo.item">
  <DesignComponent type="unread"/>
</div>
    `
  }
}

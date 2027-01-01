import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChatQuote component properties
 *
 * Описания свойств компонента ChatQuote
 */
export const wikiDescriptionsChatQuote: StorybookComponentsDescriptionItem = {
  name: 'ChatQuote',
  description: {
    en: 'Compact quoted reference for chat messages and inline composer context.',
    ru: 'Компактная цитата для сообщений чата и строчного контекста в поле ввода.'
  },
  possibilities: {
    en: [
      'block message preview with optional author or single-line inline pill (`inline`)',
      'character truncation with `maxLength`',
      'clickable navigation (`clickable`) and independent removal trigger (`removable`)',
      'disabled state and skeleton placeholder support'
    ],
    ru: [
      'блочный предпросмотр с автором или однострочный чип (`inline`)',
      'усечение текста по длине через `maxLength`',
      'кликабельный переход (`clickable`) и независимая кнопка удаления (`removable`)',
      'поддержка отключённого состояния и скелетона'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      :author="args.author ?? 'Assistant'"
      :text="args.text ?? 'Your parcel is on the way and arrives tomorrow.'"
    />
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { ChatQuoteItem } from \'@dxtmisha/constructor/ChatQuote\''
  ],
  stories: [
    {
      id: 'ChatQuoteInline',
      name: {
        en: 'Inline and block modes',
        ru: 'Строчный и блочный режимы'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            author="Assistant"
            text="Check the token schema before regenerating design styles."
            clickable
          />
          <DesignComponent
            text="Updated 00-constructors-dependencies.md with new coverage metrics"
            inline
            removable
            :max-length="34"
          />
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(2)
await expect(items[0]).toHaveClass('design-component--clickable')
await expect(items[1]).toHaveClass('design-component--inline')
      `
    },
    {
      id: 'ChatQuoteEventRemove',
      name: {
        en: 'Event: remove',
        ru: 'Событие: remove'
      },
      setup: `
      const removedText = ref('')
      const onRemove = (item: ChatQuoteItem) => {
        removedText.value = item.text
      }

      return { removedText, onRemove }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            text="Selected fragment to remove"
            inline
            removable
            @remove="onRemove"
          />
          <div class="wiki-storybook-card">Removed: <span data-testid="removed">{{ removedText }}</span></div>
        </div>
      `,
      play: `
const removeButton = canvasElement.querySelector('.design-component__remove') as HTMLElement
await userEvent.click(removeButton)
await expect(canvasElement.querySelector('[data-testid="removed"]')).toHaveTextContent('Selected fragment to remove')
      `
    },
    {
      id: 'ChatQuoteTestStates',
      name: {
        en: 'Test: Disabled, clickable and truncation states',
        ru: 'Тест: Отключённое, кликабельное состояния и усечение'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent text="Disabled quote" clickable removable disabled/>
          <DesignComponent text="Long text that gets truncated cleanly" :max-length="12"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(2)
await expect(items[0]).toHaveClass('design-component--disabled')
await expect(items[1]?.querySelector('.design-component__text')?.textContent).toBe('Long text th…')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChatQuote'} type={'chatQuote'}/>

<StorybookDescriptions componentName={'ChatQuote'} type={'inline'}/>
<Canvas of={Component.ChatQuoteInline}/>
    `,
    events: `
<StorybookDescriptions componentName={'ChatQuote'} type={'event.remove'}/>
<Canvas of={Component.ChatQuoteEventRemove}/>
    `
  },
  ai: {
    description: 'Displays a quoted chat excerpt in block or compact inline pill form with optional clickable navigation and remove action.',
    render: `
<div :class="classDemo.item">
  <DesignComponent text="Selected excerpt from reply" inline removable/>
</div>
    `
  }
}

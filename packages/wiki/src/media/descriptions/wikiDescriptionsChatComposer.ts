import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChatComposer component properties
 *
 * Описания свойств компонента ChatComposer
 */
export const wikiDescriptionsChatComposer: StorybookComponentsDescriptionItem = {
  name: 'ChatComposer',
  description: {
    en: 'Chat input card with autosize textarea, inline/block quotes, file attachments, and send/stop toggle.',
    ru: 'Поле ввода чата с автовысотой, строчными/блочными цитатами, вложениями и переключением «Отправить» / «Стоп».'
  },
  possibilities: {
    en: [
      'multi-line auto-growing input with Enter-to-send and Shift+Enter newline',
      'inline (`quoteInline`) or stacked quote tokens with Backspace dismissal',
      'file attachments via picker, drag-and-drop, and clipboard paste with validation',
      'automatic Send to Stop transition while `streaming` is active'
    ],
    ru: [
      'многострочный ввод с автовысотой, отправкой по Enter и переносом по Shift+Enter',
      'строчные (`quoteInline`) или верхние цитаты с удалением по Backspace',
      'прикрепление файлов через диалог, Drag & Drop и вставку из буфера с валидацией',
      'автоматическое переключение кнопки отправки в «Стоп» при `streaming`'
    ]
  },
  render: `
    <DesignComponent v-bind="args"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { ChatAttachmentItem, ChatComposerSubmitData } from \'@dxtmisha/constructor/ChatComposer\'',
    'import type { ChatQuoteItem } from \'@dxtmisha/constructor/ChatQuote\''
  ],
  stories: [
    {
      id: 'ChatComposerContext',
      name: {
        en: 'Quotes, attachments and streaming',
        ru: 'Цитаты, вложения и стриминг'
      },
      setup: `
      const quotes: ChatQuoteItem[] = [
        { id: 'q1', messageId: 'm1', author: 'Assistant', text: 'Updated 00-constructors-dependencies.md' }
      ]
      const attachments: ChatAttachmentItem[] = [
        { id: 'a1', name: 'architecture.pdf', size: 245000, status: 'uploaded' },
        { id: 'a2', name: 'screenshot.png', size: 84200, status: 'uploading', progress: 65 }
      ]

      return { quotes, attachments }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent quote-inline :quotes="quotes" value="Please check this section"/>
          <DesignComponent :attachments="attachments" streaming value="Generating reply..."/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(2)
await expect(items[0]).toHaveClass('design-component--quoteInline')
await expect(items[1]).toHaveClass('design-component--streaming')
      `
    },
    {
      id: 'ChatComposerEventSubmit',
      name: {
        en: 'Event: submit',
        ru: 'Событие: submit'
      },
      setup: `
      const submittedText = ref('')
      const onSubmit = (data: ChatComposerSubmitData) => {
        submittedText.value = data.text
      }

      return { submittedText, onSubmit }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent value="Hello chat" @submit="onSubmit"/>
          <div class="wiki-storybook-card">Submitted: <span data-testid="submitted">{{ submittedText }}</span></div>
        </div>
      `,
      play: `
const submitButton = canvasElement.querySelector('.design-component__submitButton') as HTMLElement
await userEvent.click(submitButton)
await expect(canvasElement.querySelector('[data-testid="submitted"]')).toHaveTextContent('Hello chat')
      `
    },
    {
      id: 'ChatComposerTestStates',
      name: {
        en: 'Test: Disabled and readonly states',
        ru: 'Тест: Отключённое и readonly состояния'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent disabled value="Disabled composer"/>
          <DesignComponent readonly value="Readonly composer"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(2)
await expect(items[0]).toHaveClass('design-component--disabled')
await expect(items[1]).toHaveClass('design-component--readonly')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChatComposer'} type={'chatComposer'}/>

<StorybookDescriptions componentName={'ChatComposer'} type={'context'}/>
<Canvas of={Component.ChatComposerContext}/>
    `,
    events: `
<StorybookDescriptions componentName={'ChatComposer'} type={'event.submit'}/>
<Canvas of={Component.ChatComposerEventSubmit}/>
    `
  },
  ai: {
    description: 'Provides a chat input card with auto-growing textarea, inline or stacked quote chips, file attachment picker/drop/paste, toolbar slots, and send/stop button.',
    render: `
<div :class="classDemo.item">
  <DesignComponent quote-inline :quotes="[{ id: 'q1', text: 'Quoted context' }]" placeholder="Ask anything..."/>
</div>
    `
  }
}

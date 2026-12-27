import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Start of a play function that needs a successful copy: the test browser may deny clipboard access
 *
 * Начало play-функции, которой нужно успешное копирование: тестовый браузер может запретить доступ к буферу обмена
 */
const PLAY_CLIPBOARD_MOCK = `
const hasClipboard = Boolean(navigator.clipboard)
if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

try {`

/**
 * End of a play function that restores the clipboard of the page
 *
 * Конец play-функции, возвращающий буфер обмена страницы
 */
const PLAY_CLIPBOARD_RESTORE = `
} finally {
  writeText.mockRestore()
  if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
}
`

/**
 * Descriptions for Snippet component properties
 *
 * Описания свойств компонента Snippet
 */
export const wikiDescriptionsSnippet: StorybookComponentsDescriptionItem = {
  name: 'Snippet',
  description: {
    en: 'Text or code with a button that copies it to the clipboard.',
    ru: 'Текст или код с кнопкой копирования в буфер обмена.'
  },
  possibilities: {
    en: [
      'two views of the value: wrapping text or preformatted code (`code`)',
      'copying of the exact `value` with the `copy` event and the `copy()` method',
      'configurable feedback: icons, labels and reset delay (`delayHide`)',
      'accessible copy button, live status announcement and keyboard scrollable code block'
    ],
    ru: [
      'два вида значения: текст с переносом или блок кода (`code`)',
      'копирование точного значения `value` с событием `copy` и методом `copy()`',
      'настраиваемая обратная связь: иконки, подписи и задержка сброса (`delayHide`)',
      'доступная кнопка копирования, объявление результата и блок кода с прокруткой с клавиатуры'
    ]
  },
  render: `
    <DesignComponent v-bind="args"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.querySelector('.design-component__content')).toBeInTheDocument()
  `,
  import: [
    'import { ref, useTemplateRef } from \'vue\''
  ],
  stories: [
    {
      id: 'SnippetCode',
      name: {
        en: 'Code view',
        ru: 'Вид кода'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent value="npm install @dxtmisha/constructor"/>
          <DesignComponent code value="npm install @dxtmisha/constructor"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(2)
await expect(items[0]).not.toHaveClass('design-component--code')
await expect(items[0]?.querySelector('.design-component__content')?.tagName).toBe('DIV')
await expect(items[0]?.querySelector('.design-component__content')).toHaveAttribute('dir', 'auto')
await expect(items[1]).toHaveClass('design-component--code')

const content = items[1]?.querySelector('.design-component__content')
await expect(content?.tagName).toBe('PRE')
await expect(content).toHaveAttribute('dir', 'ltr')
await expect(content).toHaveAttribute('tabindex', '0')
await expect(content).toHaveAttribute('translate', 'no')
await expect(content).toHaveAttribute('role', 'group')
await expect(content).toHaveAttribute('aria-label', 'Code sample')
      `
    },
    {
      id: 'SnippetMultiline',
      name: {
        en: 'Multiline and long values',
        ru: 'Многострочные и длинные значения'
      },
      setup: `
      const value = [
        'const message = "Hello"',
        'console.log(message) // https://example.com/a-very-long-address-without-any-spaces/0123456789-abcdefghijklmnopqrstuvwxyz'
      ].join(String.fromCharCode(10))

      return { value }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :value="value"/>
          <DesignComponent code :value="value"/>
        </div>
      `,
      play: `
const contents = canvasElement.querySelectorAll('.design-component__content')
await expect(contents.length).toBe(2)
await expect(contents[0]?.textContent?.split(String.fromCharCode(10)).length).toBe(2)
await expect(contents[0]?.tagName).toBe('DIV')
await expect(contents[1]?.querySelector('code')?.textContent).toBe(contents[0]?.textContent)
      `
    },
    {
      id: 'SnippetFeedback',
      name: {
        en: 'Copy feedback',
        ru: 'Обратная связь при копировании'
      },
      template: `
        <DesignComponent
          value="TOKEN-42"
          icon-copy="assignment"
          icon-copied="done_all"
          text-copy="Copy token"
          text-copied-clipboard="Token copied"
          :delay-hide="1000"
        />
      `,
      play: `${PLAY_CLIPBOARD_MOCK}
  const button = canvasElement.querySelector('.design-component__button') as HTMLElement
  const status = canvasElement.querySelector('[role="status"]') as HTMLElement

  await expect(button).toHaveAttribute('aria-label', 'Copy token')
  await expect(status).toHaveTextContent('')

  await userEvent.click(button)
  await waitFor(() => expect(status).toHaveTextContent('Token copied'))
  await waitFor(() => expect(status.textContent).toBe(''), { timeout: 3000 })${PLAY_CLIPBOARD_RESTORE}`
    },
    {
      id: 'SnippetSlot',
      name: {
        en: 'Default slot',
        ru: 'Слот по умолчанию'
      },
      setup: `
      const copied = ref('')
      const onCopy = (value: string) => {
        copied.value = value
      }

      return { copied, onCopy }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent code value="npm run dev" @copy="onCopy">
            <template #default="{ value }"><span aria-hidden="true">$ </span>{{ value }}</template>
          </DesignComponent>
          <div class="wiki-storybook-card">Copied: <span data-testid="copied">{{ copied }}</span></div>
        </div>
      `,
      play: `${PLAY_CLIPBOARD_MOCK}
  await expect(canvasElement.querySelector('.design-component__content')).toHaveTextContent('$ npm run dev')
  await userEvent.click(canvasElement.querySelector('.design-component__button') as HTMLElement)
  await waitFor(() => expect(canvasElement.querySelector('[data-testid="copied"]')?.textContent).toBe('npm run dev'))${PLAY_CLIPBOARD_RESTORE}`
    },
    {
      id: 'SnippetEventCopy',
      name: {
        en: 'Event: copy',
        ru: 'Событие: copy'
      },
      setup: `
      const copied = ref('')
      const onCopy = (value: string) => {
        copied.value = value
      }

      return { copied, onCopy }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent value="https://example.com/invite" @copy="onCopy"/>
          <div class="wiki-storybook-card">Copied: <span data-testid="copied">{{ copied }}</span></div>
        </div>
      `,
      play: `${PLAY_CLIPBOARD_MOCK}
  await userEvent.click(canvasElement.querySelector('.design-component__button') as HTMLElement)
  await waitFor(() => expect(canvasElement.querySelector('[data-testid="copied"]')).toHaveTextContent('https://example.com/invite'))${PLAY_CLIPBOARD_RESTORE}`
    },
    {
      id: 'SnippetExpose',
      name: {
        en: 'Expose: copy()',
        ru: 'Метод: copy()'
      },
      setup: `
      const snippet = useTemplateRef<{ copy(): Promise<void> }>('snippet')
      const copy = () => {
        snippet.value?.copy()
      }

      return { copy }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="copy">copy()</button>
          <DesignComponent ref="snippet" value="ID-1024"/>
        </div>
      `,
      play: `${PLAY_CLIPBOARD_MOCK}
  await userEvent.click(within(canvasElement).getByText('copy()'))
  await waitFor(() => expect(canvasElement.querySelector('[role="status"]')).toHaveTextContent('Copied to the clipboard'))${PLAY_CLIPBOARD_RESTORE}`
    },
    {
      id: 'SnippetTestData',
      name: {
        en: 'Test: Number, zero, empty and markup values',
        ru: 'Тест: Число, ноль, пустое значение и разметка'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :value="1234.5"/>
          <DesignComponent code :value="0"/>
          <DesignComponent value=""/>
          <DesignComponent code value="<img src=x onerror=alert(1)>"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(4)
await expect(items[0]?.querySelector('.design-component__content')).toHaveTextContent('1234.5')
await expect(items[1]?.querySelector('.design-component__content')).toHaveTextContent('0')
await expect(items[1]?.querySelector('.design-component__button')).toBeInTheDocument()
await expect(items[2]?.querySelector('.design-component__button')).not.toBeInTheDocument()
await expect(items[3]?.querySelector('img')).not.toBeInTheDocument()
await expect(items[3]?.querySelector('.design-component__content')).toHaveTextContent('<img src=x onerror=alert(1)>')
      `
    },
    {
      id: 'SnippetTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: Состояние скелетона'
      },
      propsName: ['isSkeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent value="npm run dev" is-skeleton/>
          <DesignComponent code value="npm run dev" is-skeleton/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(2)

for (const item of Array.from(items)) {
  await expect(item.className).toContain('skeleton__background')
  await expect(item.querySelector('.design-component__content')?.className).toContain('skeleton__textVariant')
}
      `
    },
    {
      id: 'SnippetTestState',
      name: {
        en: 'Test: Value change after copying, button attributes and code block name',
        ru: 'Тест: Смена значения после копирования, атрибуты кнопки и имя блока кода'
      },
      setup: `
      const value = ref('first')
      const change = () => {
        value.value = 'second'
      }

      return { value, change }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="change">change</button>
          <DesignComponent
            code
            :value="value"
            text-code-sample="Terminal command"
            :button-attrs="{ 'data-testid': 'copy' }"
            :delay-hide="10000"
          />
        </div>
      `,
      play: `${PLAY_CLIPBOARD_MOCK}
  const canvas = within(canvasElement)
  const status = canvasElement.querySelector('[role="status"]') as HTMLElement

  await expect(canvasElement.querySelector('.design-component__content')).toHaveAttribute('aria-label', 'Terminal command')

  await userEvent.click(canvas.getByTestId('copy'))
  await waitFor(() => expect(status).toHaveTextContent('Copied to the clipboard'))
  await expect(writeText).toHaveBeenLastCalledWith('first')

  await userEvent.click(canvas.getByText('change'))
  await waitFor(() => expect(status.textContent).toBe(''))
  await expect(canvasElement.querySelector('.design-component__content')).toHaveTextContent('second')${PLAY_CLIPBOARD_RESTORE}`
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Snippet'} type={'snippet'}/>

<StorybookDescriptions componentName={'Snippet'} type={'code'}/>
<Canvas of={Component.SnippetCode}/>

<StorybookDescriptions componentName={'Snippet'} type={'multiline'}/>
<Canvas of={Component.SnippetMultiline}/>

<StorybookDescriptions componentName={'Snippet'} type={'feedback'}/>
<Canvas of={Component.SnippetFeedback}/>
    `,
    events: `
<StorybookDescriptions componentName={'Snippet'} type={'event.copy'}/>
<Canvas of={Component.SnippetEventCopy}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Snippet'} type={'expose.copy'}/>
<Canvas of={Component.SnippetExpose}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<Canvas of={Component.SnippetSlot}/>
    `
  },
  ai: {
    description: `
Displays a value with a button that copies it to the clipboard. The code prop switches the value from wrapping text to a preformatted pre/code block for commands and code samples.
The value prop (string or number) is copied exactly; the default slot can change only the presentation. The copy button uses iconCopy and iconCopied icons and resets after delayHide; textCopy and textCopiedClipboard set the accessible label and the announced status; textCodeSample names the code block. The copied state is cleared when value changes and is not shown if writing to the clipboard fails. Emits copy and exposes copy().
    `,
    render: `
<div :class="classDemo.item">
  <DesignComponent code value="npm install @dxtmisha/constructor"/>
</div>
    `
  }
}

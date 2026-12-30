import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for FormattedName component properties
 *
 * Описания свойств компонента FormattedName
 */
export const wikiDescriptionsFormattedName: StorybookComponentsDescriptionItem = {
  name: 'FormattedName',
  description: {
    en: 'Inline text component that displays a full name in the order accepted in the country',
    ru: 'Строчный компонент, который показывает полное имя в порядке, принятом в стране'
  },
  possibilities: {
    en: [
      'The order of first name, middle name and last name follows the locale',
      'short shortens the first and middle names to initials',
      'An empty or invalid value is replaced with the valueInvalid text (-- by default)',
      'When formatting is false, the value is shown without formatting',
      'On the server and until mounted on the client the value is shown as it is, so the markup matches',
      'The language prop fixes the locale, otherwise the global one is followed reactively'
    ],
    ru: [
      'Порядок имени, отчества и фамилии определяется локалью',
      'short сокращает имя и отчество до инициалов',
      'Пустое или неверное значение заменяется текстом valueInvalid (по умолчанию --)',
      'При formatting равном false значение выводится без форматирования',
      'На сервере и до монтирования на клиенте значение выводится как есть, чтобы разметка совпадала',
      'Свойство language задаёт локаль, без него реактивно используется глобальная'
    ]
  },
  render: `
    <DesignComponent v-bind="args"/>
  `,
  play: `
const formatted = canvasElement.querySelector('.design-component')
await expect(formatted).toBeInTheDocument()
await expect(formatted?.tagName).toBe('SPAN')
  `,
  import: [],
  stories: [
    // =========================================================================
    // TIER 2: TEST STORIES (NOT in documentation)
    // =========================================================================
    {
      id: 'FormattedNameTestValues',
      name: {
        en: 'Test: Formatting, invalid values and raw mode',
        ru: 'Тест: Форматирование, неверные значения и сырой режим'
      },
      propsName: ['last', 'first', 'surname', 'short', 'language', 'formatting', 'valueInvalid'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <DesignComponent first="John" last="Doe" language="en-US" data-testid="case-0"/>
            <DesignComponent first="Иван" surname="Сергеевич" last="Петров" language="ru-RU" data-testid="case-1"/>
            <DesignComponent first="John" last="Smith" short language="en-US" data-testid="case-2"/>
            <DesignComponent last="Doe" language="en-US" data-testid="case-3"/>
            <DesignComponent language="en-US" data-testid="case-4"/>
            <DesignComponent first="John" last="Doe" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await expect(canvas.getByTestId('case-0')).toHaveTextContent('John Doe')
await expect(canvas.getByTestId('case-1')).toHaveTextContent('Петров Сергеевич Иван')
await expect(canvas.getByTestId('case-2')).toHaveTextContent('J. Smith')
await expect(canvas.getByTestId('case-3')).toHaveTextContent('Doe')
await expect(canvas.getByTestId('case-4')).toHaveTextContent('--')
await expect(canvas.getByTestId('case-5')).toHaveTextContent('John Doe')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'FormattedName'} type={'formattedName'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent first="John" last="Doe" language="en-US" v-bind="args"/>
</div>
    `,
    description: `
Low-level inline component that displays a full name in the order accepted in the country according to the locale.
    `
  }
}

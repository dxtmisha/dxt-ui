import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for FormattedFileSize component properties
 *
 * Описания свойств компонента FormattedFileSize
 */
export const wikiDescriptionsFormattedFileSize: StorybookComponentsDescriptionItem = {
  name: 'FormattedFileSize',
  description: {
    en: 'Inline text component that displays a file size in a readable unit',
    ru: 'Строчный компонент, который показывает размер файла в удобной единице'
  },
  possibilities: {
    en: [
      'A size above 1024 is converted to the next unit',
      'unit sets the unit of the value, byte by default',
      'An empty or invalid value is replaced with the valueInvalid text (-- by default)',
      'When formatting is false, the value is shown without formatting',
      'On the server and until mounted on the client the value is shown as it is, so the markup matches',
      'The language prop fixes the locale, otherwise the global one is followed reactively'
    ],
    ru: [
      'Размер больше 1024 переводится в следующую единицу',
      'unit задаёт единицу значения, по умолчанию byte',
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
      id: 'FormattedFileSizeTestValues',
      name: {
        en: 'Test: Formatting, invalid values and raw mode',
        ru: 'Тест: Форматирование, неверные значения и сырой режим'
      },
      propsName: ['value', 'unit', 'language', 'formatting', 'valueInvalid'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <DesignComponent :value="512" language="en-US" data-testid="case-0"/>
            <DesignComponent :value="1536" language="en-US" data-testid="case-1"/>
            <DesignComponent :value="3" unit="gigabyte" language="en-US" data-testid="case-2"/>
            <DesignComponent value="abc" data-testid="case-3"/>
            <DesignComponent :value="1536" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await expect(canvas.getByTestId('case-0')).toHaveTextContent('512 byte')
await expect(canvas.getByTestId('case-1')).toHaveTextContent('1.5 kB')
await expect(canvas.getByTestId('case-2')).toHaveTextContent('3 GB')
await expect(canvas.getByTestId('case-3')).toHaveTextContent('--')
await expect(canvas.getByTestId('case-4')).toHaveTextContent('1536')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'FormattedFileSize'} type={'formattedFileSize'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :value="512" language="en-US" v-bind="args"/>
</div>
    `,
    description: `
Low-level inline component that displays a file size in a readable unit according to the locale.
    `
  }
}

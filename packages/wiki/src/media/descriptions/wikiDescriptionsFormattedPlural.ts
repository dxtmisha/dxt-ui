import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for FormattedPlural component properties
 *
 * Описания свойств компонента FormattedPlural
 */
export const wikiDescriptionsFormattedPlural: StorybookComponentsDescriptionItem = {
  name: 'FormattedPlural',
  description: {
    en: 'Inline text component that displays a number with a word in the matching plural form',
    ru: 'Строчный компонент, который показывает число со словом в нужной форме множественного числа'
  },
  possibilities: {
    en: [
      'The form is selected by the rules of the language',
      'words lists the forms separated by | in the order one, two, few, many, other, zero',
      'An empty or invalid value is replaced with the valueInvalid text (-- by default)',
      'When formatting is false, the value is shown without formatting',
      'On the server and until mounted on the client the value is shown as it is, so the markup matches',
      'The language prop fixes the locale, otherwise the global one is followed reactively'
    ],
    ru: [
      'Форма выбирается по правилам языка',
      'words перечисляет формы через | в порядке one, two, few, many, other, zero',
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
      id: 'FormattedPluralTestValues',
      name: {
        en: 'Test: Formatting, invalid values and raw mode',
        ru: 'Тест: Форматирование, неверные значения и сырой режим'
      },
      propsName: ['value', 'words', 'language', 'formatting', 'valueInvalid'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <DesignComponent :value="1" words="file|files" language="en-US" data-testid="case-0"/>
            <DesignComponent :value="5" words="file|files" language="en-US" data-testid="case-1"/>
            <DesignComponent :value="2" words="файл|файла|файлов" language="ru-RU" data-testid="case-2"/>
            <DesignComponent :value="11" words="файл|файла|файлов" language="ru-RU" data-testid="case-3"/>
            <DesignComponent value="abc" words="file|files" data-testid="case-4"/>
            <DesignComponent :value="5" words="file|files" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await expect(canvas.getByTestId('case-0')).toHaveTextContent('1 file')
await expect(canvas.getByTestId('case-1')).toHaveTextContent('5 files')
await expect(canvas.getByTestId('case-2')).toHaveTextContent('2 файла')
await expect(canvas.getByTestId('case-3')).toHaveTextContent('11 файлов')
await expect(canvas.getByTestId('case-4')).toHaveTextContent('--')
await expect(canvas.getByTestId('case-5')).toHaveTextContent('5')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'FormattedPlural'} type={'formattedPlural'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :value="1" words="file|files" language="en-US" v-bind="args"/>
</div>
    `,
    description: `
Low-level inline component that displays a number with a word in the matching plural form according to the locale.
    `
  }
}

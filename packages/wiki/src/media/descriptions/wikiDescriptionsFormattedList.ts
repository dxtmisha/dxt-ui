import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for FormattedList component properties
 *
 * Описания свойств компонента FormattedList
 */
export const wikiDescriptionsFormattedList: StorybookComponentsDescriptionItem = {
  name: 'FormattedList',
  description: {
    en: 'Inline text component that joins items into a list by the rules of the language',
    ru: 'Строчный компонент, который объединяет элементы в перечень по правилам языка'
  },
  possibilities: {
    en: [
      'type selects conjunction (and), disjunction (or) or unit',
      'format sets the length of the conjunctions: long, short or narrow',
      'An empty or invalid value is replaced with the valueInvalid text (-- by default)',
      'When formatting is false, the value is shown without formatting',
      'On the server and until mounted on the client the value is shown as it is, so the markup matches',
      'The language prop fixes the locale, otherwise the global one is followed reactively'
    ],
    ru: [
      'type выбирает conjunction («и»), disjunction («или») или unit',
      'format задаёт длину союзов: long, short или narrow',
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
      id: 'FormattedListTestValues',
      name: {
        en: 'Test: Formatting, invalid values and raw mode',
        ru: 'Тест: Форматирование, неверные значения и сырой режим'
      },
      propsName: ['value', 'type', 'format', 'language', 'formatting', 'valueInvalid'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <DesignComponent :value="['A', 'B', 'C']" language="en-US" data-testid="case-0"/>
            <DesignComponent :value="['A', 'B']" type="disjunction" language="en-US" data-testid="case-1"/>
            <DesignComponent :value="['Ханой', 'Хюэ']" language="ru-RU" data-testid="case-2"/>
            <DesignComponent :value="[]" data-testid="case-3"/>
            <DesignComponent :value="['A', 'B']" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await expect(canvas.getByTestId('case-0')).toHaveTextContent('A, B, and C')
await expect(canvas.getByTestId('case-1')).toHaveTextContent('A or B')
await expect(canvas.getByTestId('case-2')).toHaveTextContent('Ханой и Хюэ')
await expect(canvas.getByTestId('case-3')).toHaveTextContent('--')
await expect(canvas.getByTestId('case-4')).toHaveTextContent('A, B')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'FormattedList'} type={'formattedList'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :value="['A', 'B', 'C']" language="en-US" v-bind="args"/>
</div>
    `,
    description: `
Low-level inline component that joins items into a list by the rules of the language according to the locale.
    `
  }
}

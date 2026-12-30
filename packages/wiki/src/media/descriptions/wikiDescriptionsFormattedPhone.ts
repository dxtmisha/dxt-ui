import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for FormattedPhone component properties
 *
 * Описания свойств компонента FormattedPhone
 */
export const wikiDescriptionsFormattedPhone: StorybookComponentsDescriptionItem = {
  name: 'FormattedPhone',
  description: {
    en: 'Inline text component that displays a phone number by the mask of its country',
    ru: 'Строчный компонент, который показывает номер телефона по маске страны'
  },
  possibilities: {
    en: [
      'The mask is found by the dialing code of the number',
      'An empty or invalid value is replaced with the valueInvalid text (-- by default)',
      'When formatting is false, the value is shown without formatting',
      'On the server and until mounted on the client the value is shown as it is, so the markup matches'
    ],
    ru: [
      'Маска определяется по телефонному коду номера',
      'Пустое или неверное значение заменяется текстом valueInvalid (по умолчанию --)',
      'При formatting равном false значение выводится без форматирования',
      'На сервере и до монтирования на клиенте значение выводится как есть, чтобы разметка совпадала'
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
      id: 'FormattedPhoneTestValues',
      name: {
        en: 'Test: Formatting, invalid values and raw mode',
        ru: 'Тест: Форматирование, неверные значения и сырой режим'
      },
      propsName: ['value', 'formatting', 'valueInvalid'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <DesignComponent value="84912345678" data-testid="case-0"/>
            <DesignComponent value="79991234567" data-testid="case-1"/>
            <DesignComponent value="abc" data-testid="case-2"/>
            <DesignComponent value="" data-testid="case-3"/>
            <DesignComponent value="84912345678" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await expect(canvas.getByTestId('case-0')).toHaveTextContent('+84')
await expect(canvas.getByTestId('case-1')).toHaveTextContent('+7')
await expect(canvas.getByTestId('case-2')).toHaveTextContent('--')
await expect(canvas.getByTestId('case-3')).toHaveTextContent('--')
await expect(canvas.getByTestId('case-4')).toHaveTextContent('84912345678')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'FormattedPhone'} type={'formattedPhone'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent value="84912345678" v-bind="args"/>
</div>
    `,
    description: `
Low-level inline component that displays a phone number by the mask of its country according to the locale.
    `
  }
}

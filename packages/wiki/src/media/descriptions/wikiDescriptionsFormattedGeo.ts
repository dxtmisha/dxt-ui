import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for FormattedGeo component properties
 *
 * Описания свойств компонента FormattedGeo
 */
export const wikiDescriptionsFormattedGeo: StorybookComponentsDescriptionItem = {
  name: 'FormattedGeo',
  description: {
    en: 'Inline text component that displays the name of a country, a language or a currency by its code',
    ru: 'Строчный компонент, показывающий название страны, языка или валюты по коду'
  },
  possibilities: {
    en: [
      'country, language or currency name by code, selected with type',
      'full locale input such as vi-VN',
      'optional formatting toggle (raw value output)',
      'valueInvalid text (-- by default) for a code that has no name',
      'custom language of the name with fallback to the global locale'
    ],
    ru: [
      'название страны, языка или валюты по коду, выбирается через type',
      'полная локаль на входе, например vi-VN',
      'опциональное отключение форматирования (вывод исходного значения)',
      'текст valueInvalid (по умолчанию --) для кода без названия',
      'выбор языка названия с откатом на глобальную локаль'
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
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'FormattedGeoType',
      name: {
        en: 'Country or language',
        ru: 'Страна или язык'
      },
      propsName: ['value', 'type', 'language'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">country</div>
            <DesignComponent value="vi-VN" language="en-US" data-testid="type-country"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">language</div>
            <DesignComponent value="vi-VN" type="language" language="en-US" data-testid="type-language"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await expect(canvas.getByTestId('type-country')).toHaveTextContent('Vietnam')
await expect(canvas.getByTestId('type-language')).toHaveTextContent('Vietnamese')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT in documentation)
    // =========================================================================
    {
      id: 'FormattedGeoTestCodes',
      name: {
        en: 'Test: Code formats, locales, invalid values and raw mode',
        ru: 'Тест: Форматы кодов, локали, неверные значения и сырой режим'
      },
      propsName: ['value', 'type', 'language', 'formatting', 'valueInvalid'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">country</div>
            <DesignComponent value="vn" language="ru-RU" data-testid="lower-case"/>
            <DesignComponent value="zh-Hant-TW" language="en-US" data-testid="script-locale"/>
            <DesignComponent value="DE" language="vi-VN" data-testid="name-vi"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">language</div>
            <DesignComponent value="ca" type="language" language="en-US" data-testid="catalan"/>
            <DesignComponent value="zh-Hant" type="language" language="en-US" data-testid="traditional"/>
            <DesignComponent value="usd" type="currency" language="en-US" data-testid="currency"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">invalid &amp; formatting=false</div>
            <DesignComponent value="" language="en-US" data-testid="empty"/>
            <DesignComponent value="QQ" language="en-US" data-testid="unknown"/>
            <DesignComponent value="qq" type="language" value-invalid="no data" data-testid="custom-invalid"/>
            <DesignComponent value="vi-VN" :formatting="false" data-testid="raw"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await expect(canvas.getByTestId('lower-case')).toHaveTextContent('Вьетнам')
await expect(canvas.getByTestId('script-locale')).toHaveTextContent('Taiwan')
await expect(canvas.getByTestId('name-vi')).toHaveTextContent('Đức')
await expect(canvas.getByTestId('catalan')).toHaveTextContent('Catalan')
await expect(canvas.getByTestId('traditional')).toHaveTextContent('Traditional Chinese')
await expect(canvas.getByTestId('currency')).toHaveTextContent('US Dollar')
await expect(canvas.getByTestId('empty')).toHaveTextContent('--')
await expect(canvas.getByTestId('unknown')).toHaveTextContent('--')
await expect(canvas.getByTestId('custom-invalid')).toHaveTextContent('no data')
await expect(canvas.getByTestId('raw')).toHaveTextContent('vi-VN')
      `
    },
    {
      id: 'FormattedGeoTestReactive',
      name: {
        en: 'Test: Reactive switching',
        ru: 'Тест: Реактивное переключение'
      },
      propsName: ['value', 'type', 'language'],
      setup: `
      const currentValue = ref('DE')
      const currentType = ref<'country' | 'language' | 'currency'>('country')
      const currentLanguage = ref('en-US')

      const switchValue = () => {
        currentValue.value = 'fr-FR'
      }
      const switchType = () => {
        currentType.value = 'language'
      }
      const switchLocale = () => {
        currentLanguage.value = 'ru-RU'
      }

      return { currentValue, currentType, currentLanguage, switchValue, switchType, switchLocale }
      `,
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent
            :value="currentValue"
            :type="currentType"
            :language="currentLanguage"
            data-testid="reactive-geo"
          />
          <button class="wiki-storybook-button" type="button" @click="switchValue">Set fr-FR</button>
          <button class="wiki-storybook-button" type="button" @click="switchType">Switch language</button>
          <button class="wiki-storybook-button" type="button" @click="switchLocale">Switch ru-RU</button>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await expect(canvas.getByTestId('reactive-geo')).toHaveTextContent('Germany')

await step('Switch value', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Set fr-FR' }))
  await waitFor(async () => {
    await expect(canvas.getByTestId('reactive-geo')).toHaveTextContent('France')
  })
})

await step('Switch type to language', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Switch language' }))
  await waitFor(async () => {
    await expect(canvas.getByTestId('reactive-geo')).toHaveTextContent('French')
  })
})

await step('Switch locale to ru-RU', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Switch ru-RU' }))
  await waitFor(async () => {
    await expect(canvas.getByTestId('reactive-geo')).toHaveTextContent('французский')
  })
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'FormattedGeo'} type={'formattedGeo'}/>

<StorybookDescriptions componentName={'FormattedGeo'} type={'type'}/>
<Canvas of={Component.FormattedGeoType}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent value="VN" language="en-US" v-bind="args"/>
</div>
    `,
    description: `
Low-level inline component that displays the name of a country, a language or a currency by its code or locale, in the language of the user. The type prop selects country (default), language or currency.
    `
  }
}

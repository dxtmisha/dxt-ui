import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1FormattedGeo from './D1FormattedGeo.vue'
import { FormattedGeoWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/FormattedGeo',
  component: D1FormattedGeo,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FormattedGeoWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FormattedGeoWikiStorybook.getWiki(),
  args: FormattedGeoWikiStorybook.getValues()
} satisfies Meta<typeof D1FormattedGeo>

export default meta

type Story = StoryObj<typeof meta>

export const FormattedGeo: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedGeo },
    setup: () => ({ args }),
    template: `
      <D1FormattedGeo v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedGeo')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FormattedGeoType: Story = {
  name: 'Страна или язык',
  render: () => ({
    components: { D1FormattedGeo },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">country</div>
            <D1FormattedGeo value="vi-VN" language="en-US" data-testid="type-country"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">language</div>
            <D1FormattedGeo value="vi-VN" type="language" language="en-US" data-testid="type-language"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('type-country')).toHaveTextContent('Vietnam')
    await expect(canvas.getByTestId('type-language')).toHaveTextContent('Vietnamese')
  }
}
export const FormattedGeoTestCodes: Story = {
  name: 'Тест: Форматы кодов, локали, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedGeo },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">country</div>
            <D1FormattedGeo value="vn" language="ru-RU" data-testid="lower-case"/>
            <D1FormattedGeo value="zh-Hant-TW" language="en-US" data-testid="script-locale"/>
            <D1FormattedGeo value="DE" language="vi-VN" data-testid="name-vi"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">language</div>
            <D1FormattedGeo value="ca" type="language" language="en-US" data-testid="catalan"/>
            <D1FormattedGeo value="zh-Hant" type="language" language="en-US" data-testid="traditional"/>
            <D1FormattedGeo value="usd" type="currency" language="en-US" data-testid="currency"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">invalid &amp; formatting=false</div>
            <D1FormattedGeo value="" language="en-US" data-testid="empty"/>
            <D1FormattedGeo value="QQ" language="en-US" data-testid="unknown"/>
            <D1FormattedGeo value="qq" type="language" value-invalid="no data" data-testid="custom-invalid"/>
            <D1FormattedGeo value="vi-VN" :formatting="false" data-testid="raw"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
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
  }
}
export const FormattedGeoTestReactive: Story = {
  name: 'Тест: Реактивное переключение',
  render: () => ({
    components: { D1FormattedGeo },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1FormattedGeo
            :value="currentValue"
            :type="currentType"
            :language="currentLanguage"
            data-testid="reactive-geo"
          />
          <button class="wiki-storybook-button" type="button" @click="switchValue">Set fr-FR</button>
          <button class="wiki-storybook-button" type="button" @click="switchType">Switch language</button>
          <button class="wiki-storybook-button" type="button" @click="switchLocale">Switch ru-RU</button>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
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
  }
}
// :story-items [!] System label / Системная метка

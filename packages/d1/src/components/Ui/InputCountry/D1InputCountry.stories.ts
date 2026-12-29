import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1InputCountry from './D1InputCountry.vue'
import { InputCountryWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { InputCountryExpose } from '@dxtmisha/constructor/InputCountry'
import { expect, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/InputCountry',
  component: D1InputCountry,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: InputCountryWikiStorybook.getDescription()
      }
    }
  },
  argTypes: InputCountryWikiStorybook.getWiki(),
  args: InputCountryWikiStorybook.getValues()
} satisfies Meta<typeof D1InputCountry>

export default meta

type Story = StoryObj<typeof meta>

export const InputCountry: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputCountry },
    setup: () => ({ args }),
    template: `
      <D1InputCountry v-bind="args" />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-inputCountry')
    const comboboxInput = canvasElement.querySelector<HTMLInputElement>('input[role="combobox"]')
    await expect(component).toBeInTheDocument()
    await expect(comboboxInput).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const InputCountryVModel: Story = {
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1InputCountry },
    setup() {
      const singleCountry = ref<string>('VN')
      const multipleCountries = ref<string[]>(['US', 'VN'])
      const countryList = ['US', 'VN', 'GB', 'JP']

      return { singleCountry, multipleCountries, countryList }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="input-country-single-value">Value: <strong>{{ singleCountry }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-set-us" @click="singleCountry = 'US'">US</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-set-vn" @click="singleCountry = 'VN'">VN</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-set-gb" @click="singleCountry = 'GB'">GB</button>
          </div>

          <D1InputCountry
            v-model="singleCountry"
            label="Single country"
            language="en"
            :list="countryList"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="input-country-multiple-value">Value: <strong>{{ multipleCountries }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-set-multiple" @click="multipleCountries = ['US', 'GB']">US, GB</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" data-testid="input-country-clear-multiple" @click="multipleCountries = []">Clear</button>
          </div>

          <D1InputCountry
            v-model="multipleCountries"
            label="Multiple countries"
            language="en"
            multiple
            :list="countryList"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const singleDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="input-country-single-value"]')
    const multipleDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="input-country-multiple-value"]')
    const setUnitedStatesButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-country-set-us"]')
    const clearMultipleButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-country-clear-multiple"]')

    await expect(singleDisplay).toHaveTextContent('Value: VN')
    await step('Update single country v-model', async () => {
      await userEvent.click(setUnitedStatesButton!)
      await expect(singleDisplay).toHaveTextContent('Value: US')
    })
    await step('Clear multiple countries v-model', async () => {
      await userEvent.click(clearMultipleButton!)
      await expect(multipleDisplay).toHaveTextContent('Value: []')
    })
  }
}
export const InputCountryFilterAndPhoneCode: Story = {
  name: 'Фильтрация, локализация и телефонные коды',
  render: () => ({
    components: { D1InputCountry },
    setup() {
      const selectedCountry = ref<string>('VN')
      const displayLanguage = ref<string>('en')

      return { selectedCountry, displayLanguage }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" data-testid="input-country-lang-en" @click="displayLanguage = 'en'">EN</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-lang-ru" @click="displayLanguage = 'ru'">RU</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-lang-vi" @click="displayLanguage = 'vi'">VI</button>
            <span data-testid="input-country-lang-current">Language: {{ displayLanguage }}</span>
          </div>

          <D1InputCountry
            v-model="selectedCountry"
            label="Country with dial codes"
            :list="['VN', 'US', 'GB', 'DO']"
            :language="displayLanguage"
            show-phone-code
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const currentLanguage = canvasElement.querySelector<HTMLElement>('[data-testid="input-country-lang-current"]')
    const vietnameseLanguageButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-country-lang-vi"]')

    await expect(currentLanguage).toHaveTextContent('Language: en')
    await step('Switch representation language to Vietnamese', async () => {
      await userEvent.click(vietnameseLanguageButton!)
      await expect(currentLanguage).toHaveTextContent('Language: vi')
      await waitFor(async () => {
        await expect(canvasElement.textContent ?? '').toContain('Việt Nam')
      })
    })
  }
}
export const InputCountryFlagVisibility: Story = {
  name: 'Отображение иконки флага (iconShow)',
  render: () => ({
    components: { D1InputCountry },
    setup() {
      const countryWithFlag = ref<string>('VN')
      const countryWithoutFlag = ref<string>('US')
      const showFlag = ref<boolean>(true)

      return { countryWithFlag, countryWithoutFlag, showFlag }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" data-testid="input-country-toggle-flag" @click="showFlag = !showFlag">
              Toggle iconShow ({{ showFlag }})
            </button>
          </div>

          <D1InputCountry
            v-model="countryWithFlag"
            label="Toggleable flag icon"
            language="en"
            :list="['VN', 'US']"
            :icon-show="showFlag"
          />

          <D1InputCountry
            v-model="countryWithoutFlag"
            label="Text only (iconShow=false)"
            language="en"
            :list="['VN', 'US']"
            :icon-show="false"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const toggleButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-country-toggle-flag"]')
    await expect(toggleButton).toHaveTextContent('Toggle iconShow (true)')
    await userEvent.click(toggleButton!)
    await expect(toggleButton).toHaveTextContent('Toggle iconShow (false)')
  }
}
export const InputCountrySkeleton: Story = {
  name: 'Скелетон',
  render: () => ({
    components: { D1InputCountry, D1Skeleton },
    template: `
        
        <D1Skeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <D1InputCountry
              is-skeleton
              label="Loading country"
              helper-message="Countries are loading..."
              :list="['VN', 'US']"
            />
          </div>
        </D1Skeleton>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const textContent = canvasElement.textContent ?? ''
    await expect(textContent).toContain('Loading country')
    await expect(textContent).toContain('Countries are loading...')
  }
}
export const InputCountryTestSearchAndDialGroups: Story = {
  name: 'Тест: Поиск, filterMode, highlightLengthStart, editValue и группы телефонных кодов',
  render: () => ({
    components: { D1InputCountry },
    setup() {
      const selectedDialGroup = ref<string>('VN')
      const selectedEditable = ref<string>('US')

      return { selectedDialGroup, selectedEditable }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputCountry
            v-model="selectedDialGroup"
            label="Dial code search"
            language="en"
            :list="['VN', 'US', 'DO']"
            :highlight-length-start="2"
            show-phone-code
            show-search
            filter-mode
          />
          <span data-testid="test-dial-value">{{ selectedDialGroup }}</span>

          <D1InputCountry
            v-model="selectedEditable"
            label="Editable combobox"
            language="en"
            :list="['VN', 'US', 'GB']"
            edit-value
            filter-mode
          />

          <D1InputCountry
            label="Without search"
            language="en"
            :list="['VN', 'US']"
            :show-search="false"
            value="VN"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const dialValue = canvasElement.querySelector<HTMLElement>('[data-testid="test-dial-value"]')
    const comboboxInputs = canvasElement.querySelectorAll<HTMLInputElement>('input[role="combobox"]')
    await expect(comboboxInputs.length).toBe(3)
    await expect(dialValue).toHaveTextContent('VN')
    await expect(comboboxInputs[1]).not.toHaveAttribute('readonly')
    await expect(comboboxInputs[2]).toHaveAttribute('readonly')
  }
}
export const InputCountryTestStatesSlotsAndExpose: Story = {
  name: 'Тест: Состояния, валидация, слоты и методы expose',
  render: () => ({
    components: { D1InputCountry },
    setup() {
      const inputCountryReference = ref<InputCountryExpose | null>(null)
      const selectedCountry = ref<string>('VN')
      const exposedSnapshot = ref<string>('')
      const applyUnitedStates = () => {
        inputCountryReference.value?.setValue('US')
        exposedSnapshot.value = String(inputCountryReference.value?.getValue() ?? '')
      }
      const clearCountry = () => {
        inputCountryReference.value?.clear()
        exposedSnapshot.value = String(inputCountryReference.value?.getValue() ?? 'empty')
      }

      return {
        inputCountryReference,
        selectedCountry,
        exposedSnapshot,
        applyUnitedStates,
        clearCountry
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="input-country-apply-us" @click="applyUnitedStates">Set US</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-clear-expose" @click="clearCountry">Clear via expose</button>
            <span data-testid="input-country-expose-snapshot">{{ exposedSnapshot }}</span>
          </div>

          <D1InputCountry
            ref="inputCountryReference"
            v-model="selectedCountry"
            name="countryField"
            label="Country with slots"
            language="en"
            selection-style="checkbox"
            cancel="always"
            :max="2"
            :list="['VN', 'US', 'GB']"
          >
            <template #leading><span data-testid="input-country-slot-leading">[Lead]</span></template>
            <template #prefix><span data-testid="input-country-slot-prefix">[Pre]</span></template>
            <template #suffix><span data-testid="input-country-slot-suffix">[Suf]</span></template>
            <template #trailing><span data-testid="input-country-slot-trailing">[Trail]</span></template>
          </D1InputCountry>

          <D1InputCountry
            label="Validated country"
            :required="true"
            validation-message="Country is required"
            force-show-message
            :list="['VN', 'US']"
          />
          <D1InputCountry label="Disabled country" :disabled="true" value="US" :list="['VN', 'US']" />
          <D1InputCountry label="Readonly country" :readonly="true" value="VN" :list="['VN', 'US']" />
          <D1InputCountry label="Hidden list country" :hide-list="true" :list="['VN', 'US']" />
          <D1InputCountry label="Arrow carousel country" arrow="carousel" value="VN" :list="['VN', 'US']" />
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const snapshotElement = canvasElement.querySelector<HTMLElement>('[data-testid="input-country-expose-snapshot"]')
    const applyUnitedStatesButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-country-apply-us"]')
    const clearButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-country-clear-expose"]')

    await step('Verify Field slots and validation message render', async () => {
      await expect(canvasElement.querySelector('[data-testid="input-country-slot-leading"]')).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="input-country-slot-prefix"]')).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="input-country-slot-suffix"]')).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="input-country-slot-trailing"]')).toBeInTheDocument()
      await expect(canvasElement.textContent).toContain('Country is required')
    })

    await step('Verify setValue and clear via expose API', async () => {
      await userEvent.click(applyUnitedStatesButton!)
      await expect(snapshotElement).toHaveTextContent('US')
      await userEvent.click(clearButton!)
      await expect(snapshotElement).toHaveTextContent('empty')
    })
  }
}
// :story-items [!] System label / Системная метка

import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1InputLanguage from './D1InputLanguage.vue'
import { InputLanguageWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { InputLanguageExpose } from '@dxtmisha/constructor/InputLanguage'
import { expect, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/InputLanguage',
  component: D1InputLanguage,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: InputLanguageWikiStorybook.getDescription()
      }
    }
  },
  argTypes: InputLanguageWikiStorybook.getWiki(),
  args: InputLanguageWikiStorybook.getValues()
} satisfies Meta<typeof D1InputLanguage>

export default meta

type Story = StoryObj<typeof meta>

export const InputLanguage: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputLanguage },
    setup: () => ({ args }),
    template: `
      <D1InputLanguage v-bind="args" />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-inputLanguage')
    const comboboxInput = canvasElement.querySelector<HTMLInputElement>('input[role="combobox"]')
    await expect(component).toBeInTheDocument()
    await expect(comboboxInput).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const InputLanguageVModel: Story = {
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1InputLanguage },
    setup() {
      const singleLanguage = ref<string>('vi')
      const multipleLanguages = ref<string[]>(['en', 'vi'])
      const languageList = ['en', 'vi', 'ru', 'fr']

      return { singleLanguage, multipleLanguages, languageList }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="input-language-single-value">Value: <strong>{{ singleLanguage }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-set-en" @click="singleLanguage = 'en'">en</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-set-vi" @click="singleLanguage = 'vi'">vi</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-set-ru" @click="singleLanguage = 'ru'">ru</button>
          </div>

          <D1InputLanguage
            v-model="singleLanguage"
            label="Single language"
            language="en"
            :list="languageList"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="input-language-multiple-value">Value: <strong>{{ multipleLanguages }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-set-multiple" @click="multipleLanguages = ['en', 'ru']">en, ru</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" data-testid="input-language-clear-multiple" @click="multipleLanguages = []">Clear</button>
          </div>

          <D1InputLanguage
            v-model="multipleLanguages"
            label="Multiple languages"
            language="en"
            multiple
            :list="languageList"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const singleDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="input-language-single-value"]')
    const multipleDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="input-language-multiple-value"]')
    const setEnglishButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-language-set-en"]')
    const clearMultipleButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-language-clear-multiple"]')

    await expect(singleDisplay).toHaveTextContent('Value: vi')
    await step('Update single language v-model', async () => {
      await userEvent.click(setEnglishButton!)
      await expect(singleDisplay).toHaveTextContent('Value: en')
    })
    await step('Clear multiple languages v-model', async () => {
      await userEvent.click(clearMultipleButton!)
      await expect(multipleDisplay).toHaveTextContent('Value: []')
    })
  }
}
export const InputLanguageFilterAndLocalization: Story = {
  name: 'Фильтрация и локализация',
  render: () => ({
    components: { D1InputLanguage },
    setup() {
      const selectedLanguage = ref<string>('vi')
      const displayLanguage = ref<string>('en')

      return { selectedLanguage, displayLanguage }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" data-testid="input-language-display-en" @click="displayLanguage = 'en'">EN</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-display-ru" @click="displayLanguage = 'ru'">RU</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-display-vi" @click="displayLanguage = 'vi'">VI</button>
            <span data-testid="input-language-display-current">Display: {{ displayLanguage }}</span>
          </div>

          <D1InputLanguage
            v-model="selectedLanguage"
            label="Interface language"
            :list="['en', 'vi', 'ru']"
            :language="displayLanguage"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const currentDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="input-language-display-current"]')
    const vietnameseDisplayButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-language-display-vi"]')

    await expect(currentDisplay).toHaveTextContent('Display: en')
    await step('Switch display language to Vietnamese', async () => {
      await userEvent.click(vietnameseDisplayButton!)
      await expect(currentDisplay).toHaveTextContent('Display: vi')
      await waitFor(async () => {
        await expect(canvasElement.textContent ?? '').toContain('Tiếng Việt')
      })
    })
  }
}
export const InputLanguageFlagVisibility: Story = {
  name: 'Отображение иконки флага (iconShow)',
  render: () => ({
    components: { D1InputLanguage },
    setup() {
      const languageWithFlag = ref<string>('vi')
      const languageWithoutFlag = ref<string>('en')
      const showFlag = ref<boolean>(true)

      return { languageWithFlag, languageWithoutFlag, showFlag }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" data-testid="input-language-toggle-flag" @click="showFlag = !showFlag">
              Toggle iconShow ({{ showFlag }})
            </button>
          </div>

          <D1InputLanguage
            v-model="languageWithFlag"
            label="Toggleable flag icon"
            language="en"
            :list="['en', 'vi']"
            :icon-show="showFlag"
          />

          <D1InputLanguage
            v-model="languageWithoutFlag"
            label="Text only (iconShow=false)"
            language="en"
            :list="['en', 'vi']"
            :icon-show="false"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const toggleButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-language-toggle-flag"]')
    await expect(toggleButton).toHaveTextContent('Toggle iconShow (true)')
    await userEvent.click(toggleButton!)
    await expect(toggleButton).toHaveTextContent('Toggle iconShow (false)')
  }
}
export const InputLanguageSkeleton: Story = {
  name: 'Скелетон',
  render: () => ({
    components: { D1InputLanguage, D1Skeleton },
    template: `
        
        <D1Skeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <D1InputLanguage
              is-skeleton
              label="Loading language"
              helper-message="Languages are loading..."
              :list="['en', 'vi']"
            />
          </div>
        </D1Skeleton>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const textContent = canvasElement.textContent ?? ''
    await expect(textContent).toContain('Loading language')
    await expect(textContent).toContain('Languages are loading...')
  }
}
export const InputLanguageTestSearchAndEditValue: Story = {
  name: 'Тест: Поиск, filterMode, highlightLengthStart и editValue',
  render: () => ({
    components: { D1InputLanguage },
    setup() {
      const selectedSearch = ref<string>('en')
      const selectedEditable = ref<string>('vi')

      return { selectedSearch, selectedEditable }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1InputLanguage
            v-model="selectedSearch"
            label="Searchable language"
            language="en"
            :list="['en', 'vi', 'ru']"
            :highlight-length-start="2"
            show-search
            filter-mode
          />

          <D1InputLanguage
            v-model="selectedEditable"
            label="Editable combobox"
            language="en"
            :list="['en', 'vi', 'ru']"
            edit-value
            filter-mode
          />

          <D1InputLanguage
            label="Without search"
            language="en"
            :list="['en', 'vi']"
            :show-search="false"
            value="en"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const comboboxInputs = canvasElement.querySelectorAll<HTMLInputElement>('input[role="combobox"]')
    await expect(comboboxInputs.length).toBe(3)
    await expect(comboboxInputs[1]).not.toHaveAttribute('readonly')
    await expect(comboboxInputs[2]).toHaveAttribute('readonly')
  }
}
export const InputLanguageTestStatesSlotsAndExpose: Story = {
  name: 'Тест: Состояния, валидация, слоты и методы expose',
  render: () => ({
    components: { D1InputLanguage },
    setup() {
      const inputLanguageReference = ref<InputLanguageExpose | null>(null)
      const selectedLanguage = ref<string>('vi')
      const exposedSnapshot = ref<string>('')
      const applyEnglish = () => {
        inputLanguageReference.value?.setValue('en')
        exposedSnapshot.value = String(inputLanguageReference.value?.getValue() ?? '')
      }
      const clearLanguage = () => {
        inputLanguageReference.value?.clear()
        exposedSnapshot.value = String(inputLanguageReference.value?.getValue() ?? 'empty')
      }

      return {
        inputLanguageReference,
        selectedLanguage,
        exposedSnapshot,
        applyEnglish,
        clearLanguage
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="input-language-apply-en" @click="applyEnglish">Set en</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-clear-expose" @click="clearLanguage">Clear via expose</button>
            <span data-testid="input-language-expose-snapshot">{{ exposedSnapshot }}</span>
          </div>

          <D1InputLanguage
            ref="inputLanguageReference"
            v-model="selectedLanguage"
            name="languageField"
            label="Language with slots"
            language="en"
            selection-style="checkbox"
            cancel="always"
            :max="2"
            :list="['en', 'vi', 'ru']"
          >
            <template #leading><span data-testid="input-language-slot-leading">[Lead]</span></template>
            <template #prefix><span data-testid="input-language-slot-prefix">[Pre]</span></template>
            <template #suffix><span data-testid="input-language-slot-suffix">[Suf]</span></template>
            <template #trailing><span data-testid="input-language-slot-trailing">[Trail]</span></template>
          </D1InputLanguage>

          <D1InputLanguage
            label="Validated language"
            :required="true"
            validation-message="Language is required"
            force-show-message
            :list="['en', 'vi']"
          />
          <D1InputLanguage label="Disabled language" :disabled="true" value="en" :list="['en', 'vi']" />
          <D1InputLanguage label="Readonly language" :readonly="true" value="vi" :list="['en', 'vi']" />
          <D1InputLanguage label="Hidden list language" :hide-list="true" :list="['en', 'vi']" />
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const snapshotElement = canvasElement.querySelector<HTMLElement>('[data-testid="input-language-expose-snapshot"]')
    const applyEnglishButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-language-apply-en"]')
    const clearButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-language-clear-expose"]')

    await step('Verify Field slots and validation message render', async () => {
      await expect(canvasElement.querySelector('[data-testid="input-language-slot-leading"]')).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="input-language-slot-prefix"]')).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="input-language-slot-suffix"]')).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="input-language-slot-trailing"]')).toBeInTheDocument()
      await expect(canvasElement.textContent).toContain('Language is required')
    })

    await step('Verify setValue and clear via expose API', async () => {
      await userEvent.click(applyEnglishButton!)
      await expect(snapshotElement).toHaveTextContent('en')
      await userEvent.click(clearButton!)
      await expect(snapshotElement).toHaveTextContent('empty')
    })
  }
}
// :story-items [!] System label / Системная метка

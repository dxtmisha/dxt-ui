import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for InputLanguage component properties
 *
 * Описания свойств компонента InputLanguage
 */
export const wikiDescriptionsInputLanguage: StorybookComponentsDescriptionItem = {
  name: 'InputLanguage',
  description: {
    en: 'Form select input for choosing languages with automatic flag icons, localized and native names, and built-in search',
    ru: 'Поле выбора языка с автоматическими иконками флагов, локализованными и родными названиями и встроенным поиском'
  },
  possibilities: {
    en: [
      'automatic language list generation with localized labels, native names, and flags via GeoFlagRef',
      'selected flag icon display in Field leading slot (single) and chips (multiple) via iconShow',
      'filtering by ISO 639-1 or locale codes via list prop',
      'dynamic localization of language labels via language prop',
      'built-in search, filterMode, highlightLengthStart, and editValue support',
      'full Select and Field capabilities: v-model, multiple, max, Form integration, validation, slots, and expose API'
    ],
    ru: [
      'автоматическая генерация списка языков с локализованными названиями, самоназваниями и флагами через GeoFlagRef',
      'отображение флага выбранного языка в ведущей иконке поля (одиночный) и чипах (multiple) через iconShow',
      'фильтрация по кодам ISO 639-1 или локалям через свойство list',
      'динамическая локализация названий языков через свойство language',
      'встроенный поиск, filterMode, highlightLengthStart и режим editValue',
      'полная функциональность Select и Field: v-model, multiple, max, интеграция с Form, валидация, слоты и expose API'
    ]
  },
  render: `
      <DesignComponent v-bind="args" />
    `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
const comboboxInput = canvasElement.querySelector<HTMLInputElement>('input[role="combobox"]')
await expect(component).toBeInTheDocument()
await expect(comboboxInput).toBeInTheDocument()
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { InputLanguageExpose } from \'@dxtmisha/constructor/InputLanguage\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'InputLanguageVModel',
      name: {
        en: 'Two-way binding (v-model)',
        ru: 'Двусторонняя привязка (v-model)'
      },
      propsName: ['modelValue', 'multiple', 'list'],
      setup: `
      const singleLanguage = ref<string>('vi')
      const multipleLanguages = ref<string[]>(['en', 'vi'])
      const languageList = ['en', 'vi', 'ru', 'fr']

      return { singleLanguage, multipleLanguages, languageList }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="input-language-single-value">Value: <strong>{{ singleLanguage }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-set-en" @click="singleLanguage = 'en'">en</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-set-vi" @click="singleLanguage = 'vi'">vi</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-set-ru" @click="singleLanguage = 'ru'">ru</button>
          </div>

          <DesignComponent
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

          <DesignComponent
            v-model="multipleLanguages"
            label="Multiple languages"
            language="en"
            multiple
            :list="languageList"
          />
        </div>
      `,
      play: `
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
      `
    },
    {
      id: 'InputLanguageFilterAndLocalization',
      name: {
        en: 'Filtering and localization',
        ru: 'Фильтрация и локализация'
      },
      propsName: ['list', 'language'],
      setup: `
      const selectedLanguage = ref<string>('vi')
      const displayLanguage = ref<string>('en')

      return { selectedLanguage, displayLanguage }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" data-testid="input-language-display-en" @click="displayLanguage = 'en'">EN</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-display-ru" @click="displayLanguage = 'ru'">RU</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-display-vi" @click="displayLanguage = 'vi'">VI</button>
            <span data-testid="input-language-display-current">Display: {{ displayLanguage }}</span>
          </div>

          <DesignComponent
            v-model="selectedLanguage"
            label="Interface language"
            :list="['en', 'vi', 'ru']"
            :language="displayLanguage"
          />
        </div>
      `,
      play: `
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
      `
    },
    {
      id: 'InputLanguageFlagVisibility',
      name: {
        en: 'Flag icon visibility (iconShow)',
        ru: 'Отображение иконки флага (iconShow)'
      },
      propsName: ['iconShow'],
      setup: `
      const languageWithFlag = ref<string>('vi')
      const languageWithoutFlag = ref<string>('en')
      const showFlag = ref<boolean>(true)

      return { languageWithFlag, languageWithoutFlag, showFlag }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" data-testid="input-language-toggle-flag" @click="showFlag = !showFlag">
              Toggle iconShow ({{ showFlag }})
            </button>
          </div>

          <DesignComponent
            v-model="languageWithFlag"
            label="Toggleable flag icon"
            language="en"
            :list="['en', 'vi']"
            :icon-show="showFlag"
          />

          <DesignComponent
            v-model="languageWithoutFlag"
            label="Text only (iconShow=false)"
            language="en"
            :list="['en', 'vi']"
            :icon-show="false"
          />
        </div>
      `,
      play: `
const toggleButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-language-toggle-flag"]')
await expect(toggleButton).toHaveTextContent('Toggle iconShow (true)')
await userEvent.click(toggleButton!)
await expect(toggleButton).toHaveTextContent('Toggle iconShow (false)')
      `
    },
    {
      id: 'InputLanguageSkeleton',
      name: {
        en: 'Skeleton',
        ru: 'Скелетон'
      },
      components: ['Skeleton'],
      template: `
        <DesignSkeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <DesignComponent
              is-skeleton
              label="Loading language"
              helper-message="Languages are loading..."
              :list="['en', 'vi']"
            />
          </div>
        </DesignSkeleton>
      `,
      play: `
const textContent = canvasElement.textContent ?? ''
await expect(textContent).toContain('Loading language')
await expect(textContent).toContain('Languages are loading...')
      `
    },

    // =========================================================================
    // TIER 2: COMPREHENSIVE INTERACTION TEST STORIES (NOT IN MDX)
    // =========================================================================
    {
      id: 'InputLanguageTestSearchAndEditValue',
      name: {
        en: 'Test: Search, filterMode, highlightLengthStart and editValue',
        ru: 'Тест: Поиск, filterMode, highlightLengthStart и editValue'
      },
      propsName: ['showSearch', 'filterMode', 'highlightLengthStart', 'editValue', 'list', 'language'],
      setup: `
      const selectedSearch = ref<string>('en')
      const selectedEditable = ref<string>('vi')

      return { selectedSearch, selectedEditable }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            v-model="selectedSearch"
            label="Searchable language"
            language="en"
            :list="['en', 'vi', 'ru']"
            :highlight-length-start="2"
            show-search
            filter-mode
          />

          <DesignComponent
            v-model="selectedEditable"
            label="Editable combobox"
            language="en"
            :list="['en', 'vi', 'ru']"
            edit-value
            filter-mode
          />

          <DesignComponent
            label="Without search"
            language="en"
            :list="['en', 'vi']"
            :show-search="false"
            value="en"
          />
        </div>
      `,
      play: `
const comboboxInputs = canvasElement.querySelectorAll<HTMLInputElement>('input[role="combobox"]')
await expect(comboboxInputs.length).toBe(3)
await expect(comboboxInputs[1]).not.toHaveAttribute('readonly')
await expect(comboboxInputs[2]).toHaveAttribute('readonly')
      `
    },
    {
      id: 'InputLanguageTestStatesSlotsAndExpose',
      name: {
        en: 'Test: States, validation, slots and expose methods',
        ru: 'Тест: Состояния, валидация, слоты и методы expose'
      },
      propsName: ['disabled', 'readonly', 'validationMessage', 'required', 'name', 'value', 'multiple', 'max', 'selectionStyle', 'hideList', 'cancel', 'arrow', 'iconArrowDown', 'showPhoneCode'],
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="input-language-apply-en" @click="applyEnglish">Set en</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-language-clear-expose" @click="clearLanguage">Clear via expose</button>
            <span data-testid="input-language-expose-snapshot">{{ exposedSnapshot }}</span>
          </div>

          <DesignComponent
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
          </DesignComponent>

          <DesignComponent
            label="Validated language"
            :required="true"
            validation-message="Language is required"
            force-show-message
            :list="['en', 'vi']"
          />
          <DesignComponent label="Disabled language" :disabled="true" value="en" :list="['en', 'vi']" />
          <DesignComponent label="Readonly language" :readonly="true" value="vi" :list="['en', 'vi']" />
          <DesignComponent label="Hidden list language" :hide-list="true" :list="['en', 'vi']" />
        </div>
      `,
      play: `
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
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'InputLanguage'} type={'inputLanguage'}/>

<StorybookDescriptions componentName={'Value'} type={'v-model'}/>
<Canvas of={Component.InputLanguageVModel}/>

<StorybookDescriptions componentName={'InputLanguage'} type={'filterAndLocalization'}/>
<Canvas of={Component.InputLanguageFilterAndLocalization}/>

<StorybookDescriptions componentName={'InputLanguage'} type={'iconShow'}/>
<Canvas of={Component.InputLanguageFlagVisibility}/>

<StorybookDescriptions componentName={'Style'} type={'isSkeleton'}/>
<Canvas of={Component.InputLanguageSkeleton}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'input'}/>
<StorybookDescriptions componentName={'Event'} type={'focus'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'value'}/>
<StorybookDescriptions componentName={'Expose'} type={'getValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'setValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'clear'}/>
<StorybookDescriptions componentName={'Expose'} type={'isChanged'}/>
<StorybookDescriptions componentName={'Expose'} type={'checkValidity'}/>
<StorybookDescriptions componentName={'Expose'} type={'getValidationMessage'}/>

<StorybookDescriptions componentName={'Window'} type={'expose'}/>
<StorybookDescriptions componentName={'Window'} type={'getWindowElement'}/>
<StorybookDescriptions componentName={'Menu'} type={'getMenuElement'}/>
<StorybookDescriptions componentName={'Expose'} type={'selected'}/>
<StorybookDescriptions componentName={'Expose'} type={'loading'}/>
<StorybookDescriptions componentName={'Menu'} type={'expose.navigation'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'label'} />
<StorybookDescriptions componentName={'Slot'} type={'prefix'} />
<StorybookDescriptions componentName={'Slot'} type={'suffix'} />
<StorybookDescriptions componentName={'Slot'} type={'caption'} />
<StorybookDescriptions componentName={'Slot'} type={'leading'} />
<StorybookDescriptions componentName={'Slot'} type={'trailing'} />
<StorybookDescriptions componentName={'List'} type={'slot.html'}/>
<StorybookDescriptions componentName={'Menu'} type={'slots'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent label="Language" model-value="en" />
</div>
    `,
    description: `
Specialized form select input extending InputCountry and Select for language selection. Automatically builds the language option list with localized labels, native language names, and associated country flags using GeoFlagRef.getNationalLanguage and MenuLanguageList.
Displays the selected language's flag in the Field leading icon (single-select) and inside SelectValue chips (multiple-select) when iconShow is enabled (true by default).
Supports ISO 639-1 or locale code filtering via list, display localization via language, built-in dropdown search (showSearch: true by default), filterMode, editValue, v-model, Form integration, and validation.
    `
  }
}

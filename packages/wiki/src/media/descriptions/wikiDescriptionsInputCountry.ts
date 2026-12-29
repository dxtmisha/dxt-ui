import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for InputCountry component properties
 *
 * Описания свойств компонента InputCountry
 */
export const wikiDescriptionsInputCountry: StorybookComponentsDescriptionItem = {
  name: 'InputCountry',
  description: {
    en: 'Form select input for choosing countries with automatic flag icons, localized names, and built-in search',
    ru: 'Поле выбора страны с автоматическими иконками флагов, локализованными названиями и встроенным поиском'
  },
  possibilities: {
    en: [
      'automatic country list generation with flags and native endonyms via GeoFlagRef',
      'selected flag icon display in Field leading slot (single) and chips (multiple) via iconShow',
      'filtering by ISO 3166-1 alpha-2 country codes via list prop',
      'optional phone dial code captions and multi-code groups via showPhoneCode',
      'dynamic localization of country names via language prop',
      'built-in search, filterMode, highlightLengthStart, and editValue support',
      'full Select and Field capabilities: v-model, multiple, max, Form integration, validation, slots, and expose API'
    ],
    ru: [
      'автоматическая генерация списка стран с флагами и самоназваниями через GeoFlagRef',
      'отображение флага выбранной страны в ведущей иконке поля (одиночный) и чипах (multiple) через iconShow',
      'фильтрация по кодам стран ISO 3166-1 alpha-2 через свойство list',
      'опциональное отображение телефонных кодов и групп префиксов через showPhoneCode',
      'динамическая локализация названий стран через свойство language',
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
    'import type { InputCountryExpose } from \'@dxtmisha/constructor/InputCountry\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'InputCountryVModel',
      name: {
        en: 'Two-way binding (v-model)',
        ru: 'Двусторонняя привязка (v-model)'
      },
      propsName: ['modelValue', 'multiple', 'list'],
      setup: `
      const singleCountry = ref<string>('VN')
      const multipleCountries = ref<string[]>(['US', 'VN'])
      const countryList = ['US', 'VN', 'GB', 'JP']

      return { singleCountry, multipleCountries, countryList }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="input-country-single-value">Value: <strong>{{ singleCountry }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-set-us" @click="singleCountry = 'US'">US</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-set-vn" @click="singleCountry = 'VN'">VN</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-set-gb" @click="singleCountry = 'GB'">GB</button>
          </div>

          <DesignComponent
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

          <DesignComponent
            v-model="multipleCountries"
            label="Multiple countries"
            language="en"
            multiple
            :list="countryList"
          />
        </div>
      `,
      play: `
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
      `
    },
    {
      id: 'InputCountryFilterAndPhoneCode',
      name: {
        en: 'Filtering, localization and phone dial codes',
        ru: 'Фильтрация, локализация и телефонные коды'
      },
      propsName: ['list', 'language', 'showPhoneCode'],
      setup: `
      const selectedCountry = ref<string>('VN')
      const displayLanguage = ref<string>('en')

      return { selectedCountry, displayLanguage }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" data-testid="input-country-lang-en" @click="displayLanguage = 'en'">EN</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-lang-ru" @click="displayLanguage = 'ru'">RU</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-lang-vi" @click="displayLanguage = 'vi'">VI</button>
            <span data-testid="input-country-lang-current">Language: {{ displayLanguage }}</span>
          </div>

          <DesignComponent
            v-model="selectedCountry"
            label="Country with dial codes"
            :list="['VN', 'US', 'GB', 'DO']"
            :language="displayLanguage"
            show-phone-code
          />
        </div>
      `,
      play: `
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
      `
    },
    {
      id: 'InputCountryFlagVisibility',
      name: {
        en: 'Flag icon visibility (iconShow)',
        ru: 'Отображение иконки флага (iconShow)'
      },
      propsName: ['iconShow'],
      setup: `
      const countryWithFlag = ref<string>('VN')
      const countryWithoutFlag = ref<string>('US')
      const showFlag = ref<boolean>(true)

      return { countryWithFlag, countryWithoutFlag, showFlag }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" data-testid="input-country-toggle-flag" @click="showFlag = !showFlag">
              Toggle iconShow ({{ showFlag }})
            </button>
          </div>

          <DesignComponent
            v-model="countryWithFlag"
            label="Toggleable flag icon"
            language="en"
            :list="['VN', 'US']"
            :icon-show="showFlag"
          />

          <DesignComponent
            v-model="countryWithoutFlag"
            label="Text only (iconShow=false)"
            language="en"
            :list="['VN', 'US']"
            :icon-show="false"
          />
        </div>
      `,
      play: `
const toggleButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="input-country-toggle-flag"]')
await expect(toggleButton).toHaveTextContent('Toggle iconShow (true)')
await userEvent.click(toggleButton!)
await expect(toggleButton).toHaveTextContent('Toggle iconShow (false)')
      `
    },
    {
      id: 'InputCountrySkeleton',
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
              label="Loading country"
              helper-message="Countries are loading..."
              :list="['VN', 'US']"
            />
          </div>
        </DesignSkeleton>
      `,
      play: `
const textContent = canvasElement.textContent ?? ''
await expect(textContent).toContain('Loading country')
await expect(textContent).toContain('Countries are loading...')
      `
    },

    // =========================================================================
    // TIER 2: COMPREHENSIVE INTERACTION TEST STORIES (NOT IN MDX)
    // =========================================================================
    {
      id: 'InputCountryTestSearchAndDialGroups',
      name: {
        en: 'Test: Search, filterMode, highlightLengthStart, editValue and dial code groups',
        ru: 'Тест: Поиск, filterMode, highlightLengthStart, editValue и группы телефонных кодов'
      },
      propsName: ['showSearch', 'filterMode', 'highlightLengthStart', 'editValue', 'showPhoneCode', 'list', 'language'],
      setup: `
      const selectedDialGroup = ref<string>('VN')
      const selectedEditable = ref<string>('US')

      return { selectedDialGroup, selectedEditable }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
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

          <DesignComponent
            v-model="selectedEditable"
            label="Editable combobox"
            language="en"
            :list="['VN', 'US', 'GB']"
            edit-value
            filter-mode
          />

          <DesignComponent
            label="Without search"
            language="en"
            :list="['VN', 'US']"
            :show-search="false"
            value="VN"
          />
        </div>
      `,
      play: `
const dialValue = canvasElement.querySelector<HTMLElement>('[data-testid="test-dial-value"]')
const comboboxInputs = canvasElement.querySelectorAll<HTMLInputElement>('input[role="combobox"]')
await expect(comboboxInputs.length).toBe(3)
await expect(dialValue).toHaveTextContent('VN')
await expect(comboboxInputs[1]).not.toHaveAttribute('readonly')
await expect(comboboxInputs[2]).toHaveAttribute('readonly')
      `
    },
    {
      id: 'InputCountryTestStatesSlotsAndExpose',
      name: {
        en: 'Test: States, validation, slots and expose methods',
        ru: 'Тест: Состояния, валидация, слоты и методы expose'
      },
      propsName: ['disabled', 'readonly', 'validationMessage', 'required', 'name', 'value', 'multiple', 'max', 'selectionStyle', 'hideList', 'cancel', 'arrow', 'iconArrowDown'],
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="input-country-apply-us" @click="applyUnitedStates">Set US</button>
            <button type="button" class="wiki-storybook-button" data-testid="input-country-clear-expose" @click="clearCountry">Clear via expose</button>
            <span data-testid="input-country-expose-snapshot">{{ exposedSnapshot }}</span>
          </div>

          <DesignComponent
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
          </DesignComponent>

          <DesignComponent
            label="Validated country"
            :required="true"
            validation-message="Country is required"
            force-show-message
            :list="['VN', 'US']"
          />
          <DesignComponent label="Disabled country" :disabled="true" value="US" :list="['VN', 'US']" />
          <DesignComponent label="Readonly country" :readonly="true" value="VN" :list="['VN', 'US']" />
          <DesignComponent label="Hidden list country" :hide-list="true" :list="['VN', 'US']" />
          <DesignComponent label="Arrow carousel country" arrow="carousel" value="VN" :list="['VN', 'US']" />
        </div>
      `,
      play: `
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
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'InputCountry'} type={'inputCountry'}/>

<StorybookDescriptions componentName={'Value'} type={'v-model'}/>
<Canvas of={Component.InputCountryVModel}/>

<StorybookDescriptions componentName={'InputCountry'} type={'filterAndPhoneCode'}/>
<Canvas of={Component.InputCountryFilterAndPhoneCode}/>

<StorybookDescriptions componentName={'InputCountry'} type={'iconShow'}/>
<Canvas of={Component.InputCountryFlagVisibility}/>

<StorybookDescriptions componentName={'Style'} type={'isSkeleton'}/>
<Canvas of={Component.InputCountrySkeleton}/>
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
  <DesignComponent label="Country" model-value="VN" />
</div>
    `,
    description: `
Specialized form select input extending Select for country selection. Automatically builds the country option list with flags, localized names, native endonyms, and optional international dial codes (showPhoneCode) using GeoFlagRef and MenuCountryList.
Displays the selected country's flag in the Field leading icon (single-select) and inside SelectValue chips (multiple-select) when iconShow is enabled (true by default).
Supports ISO 3166-1 alpha-2 filtering via list, display localization via language, built-in dropdown search (showSearch: true by default), filterMode, editValue, v-model, Form integration, and validation.
    `
  }
}

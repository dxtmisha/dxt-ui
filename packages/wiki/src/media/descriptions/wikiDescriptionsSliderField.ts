import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for SliderField component properties
 *
 * Описания свойств компонента SliderField
 */
export const wikiDescriptionsSliderField: StorybookComponentsDescriptionItem = {
  name: 'SliderField',
  description: {
    en: 'Complete form slider input control combining field labels, validation messages, embedded Slider, optional numeric input textboxes with commit clamping, and static value badges',
    ru: 'Полнофункциональный элемент управления слайдером в формах, объединяющий метки поля, сообщения валидации, встроенный Slider, опциональные числовые поля ввода с нормализацией при подтверждении и бейджи значений'
  },
  possibilities: {
    en: [
      'single value and dual-handle range slider selection mode (multiple, minimumDistance)',
      'optional numeric input textboxes (showInput) with automatic min/max/minimumDistance clamping on change and blur',
      'optional static value badges (showValue) and inline label values (showValueInLabel, labelSeparator)',
      'customizable minimum, maximum, and step values',
      'marks and ticks display with custom labels and magnet snapping',
      'leading and trailing labels, icons, and standalone #label / #leading / #trailing / #mark / #minLabel / #maxLabel slots',
      'integrated validation, helper/warning/error messages, and exposed programmatic controls',
      'horizontal and vertical layout orientation with RTL logical spacing support',
      'WAI-ARIA group semantics (role="group", aria-labelledby, aria-describedby), disabled, readonly, and loading skeleton states'
    ],
    ru: [
      'выбор одиночного значения и выбор диапазона с двумя ползунками (multiple, minimumDistance)',
      'опциональные числовые поля ввода (showInput) с автоматическим ограничением по min/max/minimumDistance на change и blur',
      'опциональные статические бейджи значений (showValue) и вывод значения в заголовке (showValueInLabel, labelSeparator)',
      'настраиваемые минимальные, максимальные значения и шаг',
      'отображение делений и меток с подписями и притягиванием (magnet)',
      'ведущие и замыкающие метки, иконки и автономный слот #label, а также #leading / #trailing / #mark / #minLabel / #maxLabel',
      'интегрированная валидация, подсказки/предупреждения/ошибки и программное управление через expose',
      'горизонтальная и вертикальная ориентации с поддержкой логических отступов RTL',
      'семантика WAI-ARIA группы (role="group", aria-labelledby, aria-describedby), состояния disabled, readonly и скелетона'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { SliderFieldExpose } from \'@dxtmisha/constructor/SliderField\''
  ],
  render: `
    <DesignComponent v-bind="args"/>
  `,
  play: `
const field = canvasElement.querySelector('.design-component')
await expect(field).toBeInTheDocument()
await expect(field).toHaveAttribute('role', 'group')
const thumb = canvasElement.querySelector('[role="slider"]')
await expect(thumb).toBeInTheDocument()
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'SliderFieldOrientation',
      name: {
        en: 'Orientation',
        ru: 'Ориентация'
      },
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <DesignComponent label="Horizontal" :value="40"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <DesignComponent vertical label="Vertical" :value="60"/>
          </div>
        </div>
      `,
      play: `
const fields = canvasElement.querySelectorAll('.design-component')
await expect(fields.length).toBe(2)
await expect(fields[0]).toHaveAttribute('role', 'group')
await expect(fields[1]).toHaveClass('design-component--vertical')
      `
    },
    {
      id: 'SliderFieldMultiple',
      name: {
        en: 'Range selection',
        ru: 'Выбор диапазона'
      },
      template: `
        <DesignComponent
          label="Range selection"
          multiple
          showInput
          showValueInLabel
          :minimumDistance="10"
          :value="[20, 80]"
        />
      `,
      play: `
const thumbs = canvasElement.querySelectorAll('[role="slider"]')
await expect(thumbs.length).toBe(2)
const inputs = canvasElement.querySelectorAll('input[type="number"]')
await expect(inputs.length).toBe(2)
      `
    },
    {
      id: 'SliderFieldMarks',
      name: {
        en: 'Marks and ticks',
        ru: 'Метки и деления'
      },
      setup: `
      return {
        customMarks: [
          { mark: 0, value: 0, label: '0%' },
          { mark: 25, value: 25, label: '25%' },
          { mark: 50, value: 50, label: '50%' },
          { mark: 75, value: 75, label: '75%' },
          { mark: 100, value: 100, label: '100%' }
        ]
      }
      `,
      template: `
        <DesignComponent
          label="Slider with marks"
          :marks="customMarks"
          magnet
          :step="5"
          showInput
        />
      `,
      play: `
const thumb = canvasElement.querySelector('[role="slider"]')
await expect(thumb).toBeInTheDocument()
      `
    },
    {
      id: 'SliderFieldVModel',
      name: {
        en: 'Two-way binding (v-model)',
        ru: 'Двусторонняя привязка (v-model)'
      },
      setup: `
      const singleValue = ref(50)
      const rangeValue = ref([20, 80])

      return { singleValue, rangeValue }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="slider-field-single">Single value: <strong>{{ singleValue }}</strong></span>
            <button class="wiki-storybook-button" @click="singleValue = 25">25</button>
            <button class="wiki-storybook-button" @click="singleValue = 75">75</button>
          </div>
          <DesignComponent
            v-model="singleValue"
            label="Single slider"
            showInput
            :min="0"
            :max="100"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="slider-field-range">Range value: <strong>{{ rangeValue }}</strong></span>
            <button class="wiki-storybook-button" @click="rangeValue = [10, 90]">10 - 90</button>
          </div>
          <DesignComponent
            v-model="rangeValue"
            label="Range slider"
            multiple
            showInput
            :min="0"
            :max="100"
          />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('slider-field-single')).toHaveTextContent('50')
await step('Update single and range v-model values', async () => {
  await userEvent.click(canvas.getByRole('button', { name: '75' }))
  await expect(canvas.getByTestId('slider-field-single')).toHaveTextContent('75')
  await userEvent.click(canvas.getByRole('button', { name: '10 - 90' }))
  await expect(canvas.getByTestId('slider-field-range')).toHaveTextContent('10')
})
      `
    },
    {
      id: 'SliderFieldSkeleton',
      name: {
        en: 'Skeleton',
        ru: 'Скелетон'
      },
      components: ['Skeleton'],
      template: `
        <DesignSkeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <DesignComponent
              isSkeleton
              label="Loading slider"
              showInput
            />
          </div>
        </DesignSkeleton>
      `,
      play: `
const field = canvasElement.querySelector('.design-component')
await expect(field).toBeInTheDocument()
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor props only)
    // =========================================================================
    {
      id: 'SliderFieldTestStatesSlotsExpose',
      name: {
        en: 'Test: States, label options, slots and expose methods',
        ru: 'Тест: Состояния, опции метки, слоты и методы expose'
      },
      propsName: ['disabled', 'readonly', 'showValue', 'showValueInLabel', 'labelLeading', 'labelTrailing', 'labelSeparator', 'helperMessage', 'validationMessage'],
      setup: `
      const fieldReference = ref<SliderFieldExpose | null>(null)
      const controlledValue = ref<number>(0)
      const validResult = ref<string>('')
      const checkExpose = () => {
        validResult.value = String(fieldReference.value?.checkValidity())
      }
      const setExpose = () => {
        fieldReference.value?.setValue(25)
      }
      const clearExpose = () => {
        fieldReference.value?.clear()
      }
      return { fieldReference, controlledValue, validResult, checkExpose, setExpose, clearExpose }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="checkExpose">Check Validity</button>
            <button class="wiki-storybook-button" @click="setExpose">Set 25</button>
            <button class="wiki-storybook-button" @click="clearExpose">Clear</button>
            <span data-testid="slider-field-valid">{{ validResult }}</span>
          </div>
          <DesignComponent
            ref="fieldReference"
            v-model="controlledValue"
            label="Gain"
            showValueInLabel
            labelSeparator=": "
            labelLeading="Min"
            labelTrailing="Max"
            helperMessage="Adjust level"
            :min="-50"
            :max="50"
          />
          <DesignComponent :value="40" label="Disabled" showInput disabled/>
          <DesignComponent :value="60" label="Readonly" showInput readonly/>
          <DesignComponent :value="20" label="Error" validationMessage="Out of bounds"/>
          <DesignComponent :value="50" :showValue="false">
            <template #label>
              <span data-testid="standalone-label-slot">Standalone Slot Label</span>
            </template>
            <template #leading>
              <span data-testid="leading-slot">Low</span>
            </template>
            <template #trailing>
              <span data-testid="trailing-slot">High</span>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const fields = canvasElement.querySelectorAll('.design-component')
await expect(fields.length).toBe(5)
await expect(fields[0]).toHaveTextContent('Gain: 0')
await expect(fields[0]).toHaveAttribute('role', 'group')
await expect(fields[0]).toHaveAttribute('aria-labelledby')
await expect(fields[0]).toHaveAttribute('aria-describedby')
await expect(fields[1].querySelector('input[type="number"]')).toBeDisabled()
await expect(fields[2].querySelector('input[type="number"]')).toHaveAttribute('readonly')
await expect(fields[3]).toHaveTextContent('Out of bounds')
await expect(canvas.getByTestId('standalone-label-slot')).toHaveTextContent('Standalone Slot Label')
await expect(canvas.getByTestId('leading-slot')).toHaveTextContent('Low')
await expect(canvas.getByTestId('trailing-slot')).toHaveTextContent('High')

await step('Call exposed checkValidity(), setValue(), and clear()', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Check Validity' }))
  await expect(canvas.getByTestId('slider-field-valid')).toHaveTextContent('true')
  await userEvent.click(canvas.getByRole('button', { name: 'Set 25' }))
  await expect(fields[0]).toHaveTextContent('Gain: 25')
  await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
})
      `
    },
    {
      id: 'SliderFieldTestInputClampingAndA11y',
      name: {
        en: 'Test: Numeric clamping on commit and unique inputAttrs IDs',
        ru: 'Тест: Нормализация числового ввода и уникальность inputAttrs ID'
      },
      propsName: ['showInput', 'multiple', 'minimumDistance', 'inputAttrs', 'textMin', 'textMax'],
      setup: `
      const singleClampedValue = ref<number>(50)
      const rangeClampedValue = ref<[number, number]>([20, 80])

      return { singleClampedValue, rangeClampedValue }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <span data-testid="single-clamped-value">{{ singleClampedValue }}</span>
          <DesignComponent
            v-model="singleClampedValue"
            label="Single Clamped"
            showInput
            :min="0"
            :max="100"
            :inputAttrs="{ id: 'storybook-unique-input', 'data-testid': 'unique-numeric-input' }"
          />
          <span data-testid="range-clamped-value">{{ rangeClampedValue.join(',') }}</span>
          <DesignComponent
            v-model="rangeClampedValue"
            label="Range Clamped"
            multiple
            showInput
            textMin="Minimum"
            textMax="Maximum"
            :min="0"
            :max="100"
            :minimumDistance="10"
          />
          <DesignComponent
            :value="40"
            label="Hidden Input Attrs"
            :showInput="false"
            :inputAttrs="{ id: 'storybook-hidden-input' }"
          />
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await step('Verify unique inputAttrs ID when showInput is true vs false', async () => {
  const numericMatches = canvasElement.querySelectorAll('#storybook-unique-input')
  await expect(numericMatches.length).toBe(1)
  await expect(numericMatches[0]).toHaveAttribute('type', 'number')

  const hiddenMatches = canvasElement.querySelectorAll('#storybook-hidden-input')
  await expect(hiddenMatches.length).toBe(1)
  await expect(hiddenMatches[0]).toHaveAttribute('type', 'hidden')
})

await step('Clamp out-of-range single numeric input on change and blur', async () => {
  const numericInput = canvas.getByTestId('unique-numeric-input')
  await fireEvent.focus(numericInput)
  await fireEvent.input(numericInput, { target: { value: '500' } })
  await fireEvent.change(numericInput)
  await fireEvent.blur(numericInput)
  await expect(canvas.getByTestId('single-clamped-value')).toHaveTextContent('100')
})

await step('Clamp inverted range minimum input with minimumDistance on change', async () => {
  const minimumInput = canvas.getByLabelText('Range Clamped (Minimum)')
  await fireEvent.focus(minimumInput)
  await fireEvent.input(minimumInput, { target: { value: '95' } })
  await fireEvent.change(minimumInput)
  await expect(canvas.getByTestId('range-clamped-value')).toHaveTextContent('70,80')
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'SliderField'} type={'sliderField'}/>
<Canvas of={Component.SliderFieldOrientation}/>

<StorybookDescriptions componentName={'Slider'} type={'multiple'}/>
<Canvas of={Component.SliderFieldMultiple}/>

<StorybookDescriptions componentName={'Slider'} type={'marks'}/>
<Canvas of={Component.SliderFieldMarks}/>

<StorybookDescriptions componentName={'Value'} type={'v-model'}/>
<Canvas of={Component.SliderFieldVModel}/>

<StorybookDescriptions componentName={'Style'} type={'isSkeleton'}/>
<Canvas of={Component.SliderFieldSkeleton}/>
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
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
<StorybookDescriptions componentName={'Slot'} type={'leading'}/>
<StorybookDescriptions componentName={'Slot'} type={'trailing'}/>
<StorybookDescriptions componentName={'Slider'} type={'slots'}/>
    `
  },
  ai: {
    description: `
SliderField component for numeric input and range selection within forms.
Combines Field component structure (labels, helper text, validation rules, status indicators, counter) with an embedded interactive Slider, optional numeric input boxes (showInput) with automatic commit clamping, and static value displays (showValue).
Supports single value or array range values (multiple), customizable boundaries (min, max, step, minimumDistance), tick marks with labels, magnet snapping, standalone #label slot, and WAI-ARIA group semantics (role="group", aria-labelledby, aria-describedby).
Offers horizontal and vertical orientations, disabled, readonly, and skeleton states. Emits input, change, focus, blur, and v-model events.
    `
  }
}

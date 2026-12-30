import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Swatch component properties
 *
 * Описания свойств компонента Swatch
 */
export const wikiDescriptionsSwatch: StorybookComponentsDescriptionItem = {
  name: 'Swatch',
  description: {
    en: 'Product variant selector for solid colors, two-tone splits, texture images, sizes, and weights with stock awareness and arrow-key navigation',
    ru: 'Переключатель вариантов товара: однотонные и двухцветные образцы, фото-текстуры, размеры и фасовка с индикацией наличия и навигацией стрелками'
  },
  possibilities: {
    en: [
      'supports color, two-tone colorSecondary, image texture, and text/pill options',
      'provides circle, rounded, square, and pill shapes with wrap control',
      'handles single, multiple, allowEmpty, outOfStock strike-through, and allowOutOfStockClick',
      'RTL-aware roving arrow navigation and exposed getValue, select, and clear methods'
    ],
    ru: [
      'поддерживает цвета, двухцветные colorSecondary, изображения image и текстовые пилюли',
      'формы circle, rounded, square и pill с переносом строк wrap',
      'режимы single, multiple, allowEmpty, перечёркивание outOfStock и allowOutOfStockClick',
      'навигация стрелками с учётом RTL и методы getValue, select, clear'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { SwatchEventData, SwatchExpose as SwatchExposeType, SwatchValue } from \'@dxtmisha/constructor/Swatch\''
  ],
  render: `
    <DesignComponent
      v-bind="args"
      label="Color"
      value="forest"
      :items="[
        { value: 'forest', label: 'Forest Green', color: '#2e6f40' },
        { value: 'cream', label: 'Cream', color: '#f5f0e6' },
        { value: 'navy', label: 'Navy', color: '#1b365d', outOfStock: true }
      ]"
    />
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toBeInTheDocument()
await expect(root?.querySelector('[role="radiogroup"]')).toBeInTheDocument()
await expect(root?.querySelectorAll('button').length).toBe(3)
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'SwatchColorsAndSplit',
      name: {
        en: 'Colors, two-tone splits, and shapes',
        ru: 'Цвета, двухцветные комбинации и формы'
      },
      propsName: ['shape', 'selectedLabelShow'],
      setup: `
      const selectedColor = ref<SwatchValue>('olive')
      const colorItems = [
        { value: 'olive', label: 'Olive', color: '#556b2f' },
        { value: 'duotone', label: 'Ocean / Sand', color: '#1d4ed8', colorSecondary: '#f5deb3' },
        { value: 'white', label: 'Chalk White', color: '#ffffff' }
      ]
      return { selectedColor, colorItems }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            v-model="selectedColor"
            label="Finish"
            shape="circle"
            :items="colorItems"
            data-testid="swatch-circle"
          />
          <DesignComponent
            v-model="selectedColor"
            shape="square"
            :selected-label-show="false"
            :items="colorItems"
            data-testid="swatch-square"
          />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const circleRoot = canvas.getByTestId('swatch-circle')
await expect(circleRoot).toHaveClass('design-component--shape--circle')
await expect(circleRoot.querySelector('.design-component__selectedLabel')).toHaveTextContent('Olive')
await expect(circleRoot.querySelector('.design-component__swatchSecondary')).toBeInTheDocument()
await expect(canvas.getByTestId('swatch-square')).toHaveClass('design-component--shape--square')
      `
    },
    {
      id: 'SwatchTextAndMultiple',
      name: {
        en: 'Text pills, multiple selection, and out-of-stock',
        ru: 'Текстовые пилюли, множественный выбор и наличие'
      },
      propsName: ['multiple', 'allowEmpty', 'allowOutOfStockClick'],
      setup: `
      const selectedSizes = ref<SwatchValue>(['500g'])
      const lastEvent = ref('none')
      const sizeItems = [
        { value: '250g', label: '250 g' },
        { value: '500g', label: '500 g', caption: 'Popular' },
        { value: '1kg', label: '1 kg', outOfStock: true }
      ]
      const onChange = (value: SwatchValue, data: SwatchEventData) => {
        lastEvent.value = data.item.label + ' -> ' + String(value)
      }
      return { selectedSizes, lastEvent, sizeItems, onChange }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            v-model="selectedSizes"
            label="Pack weight"
            shape="pill"
            multiple
            :items="sizeItems"
            data-testid="swatch-multiple"
            @change="onChange"
          />
          <div class="wiki-storybook-card" data-testid="swatch-output">{{ lastEvent }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const root = canvas.getByTestId('swatch-multiple')
await expect(root).toHaveClass('design-component--multiple')
const buttons = root.querySelectorAll('button')
await expect(buttons[2]).toBeDisabled()
await userEvent.click(buttons[0])
await waitFor(async () => {
  await expect(canvas.getByTestId('swatch-output')).toHaveTextContent('250 g')
})
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT included in documentation)
    // =========================================================================
    {
      id: 'SwatchTestStates',
      name: {
        en: 'Test: Exposed methods, wrap, disabled, and readonly',
        ru: 'Тест: методы expose, wrap, disabled и readonly'
      },
      setup: `
      const swatchReference = ref<SwatchExposeType>()
      const exposeValue = ref<SwatchValue>('s')
      const items = [{ value: 's', label: 'S' }, { value: 'm', label: 'M' }]
      const clearValue = () => {
        swatchReference.value?.clear()
        exposeValue.value = swatchReference.value?.getValue()
      }
      return { swatchReference, exposeValue, items, clearValue }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent ref="swatchReference" v-model="exposeValue" :wrap="false" :items="items" data-testid="swatch-nowrap" />
          <button class="wiki-storybook-button" data-testid="swatch-clear" @click="clearValue">Clear</button>
          <div class="wiki-storybook-card" data-testid="swatch-expose-output">{{ String(exposeValue) }}</div>
          <DesignComponent disabled :items="items" data-testid="swatch-disabled" />
          <DesignComponent readonly :items="items" data-testid="swatch-readonly" />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('swatch-nowrap')).not.toHaveClass('design-component--wrap')
await expect(canvas.getByTestId('swatch-disabled')).toHaveClass('design-component--disabled')
await expect(canvas.getByTestId('swatch-readonly')).toHaveClass('design-component--readonly')
await userEvent.click(canvas.getByTestId('swatch-clear'))
await waitFor(async () => {
  await expect(canvas.getByTestId('swatch-expose-output')).toHaveTextContent('undefined')
})
      `
    },
    {
      id: 'SwatchTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton">
              <DesignComponent is-skeleton :items="[{ value: 'a', label: 'Red', color: '#dc2626' }]" />
            </div>
          </DesignSkeleton>
          <div data-testid="ready">
            <DesignComponent :items="[{ value: 'a', label: 'Red', color: '#dc2626' }]" />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Swatch'} type={'swatch'}/>

<StorybookDescriptions componentName={'Swatch'} type={'colorsAndSplit'}/>
<Canvas of={Component.SwatchColorsAndSplit}/>

<StorybookDescriptions componentName={'Swatch'} type={'textAndMultiple'}/>
<Canvas of={Component.SwatchTextAndMultiple}/>
    `,
    events: `
<StorybookDescriptions componentName={'Swatch'} type={'event.change'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'getValue'}/>
<StorybookDescriptions componentName={'Swatch'} type={'expose'}/>
<StorybookDescriptions componentName={'Expose'} type={'clear'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
<StorybookDescriptions componentName={'Swatch'} type={'slot'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent label="Color" value="green" :items="[{ value: 'green', label: 'Green', color: '#16a34a' }, { value: 'blue', label: 'Blue', color: '#2563eb' }]" />
</div>
    `,
    description: 'Product variant swatch selector supporting solid colors, two-tone splits, image textures, size/weight pills, multiple selection, and out-of-stock indicators.'
  }
}

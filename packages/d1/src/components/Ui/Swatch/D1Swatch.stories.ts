import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Swatch from './D1Swatch.vue'
import { SwatchWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { SwatchEventData, SwatchExpose as SwatchExposeType, SwatchValue } from '@dxtmisha/constructor/Swatch'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Swatch',
  component: D1Swatch,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: SwatchWikiStorybook.getDescription()
      }
    }
  },
  argTypes: SwatchWikiStorybook.getWiki(),
  args: SwatchWikiStorybook.getValues()
} satisfies Meta<typeof D1Swatch>

export default meta

type Story = StoryObj<typeof meta>

export const Swatch: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Swatch },
    setup: () => ({ args }),
    template: `
      <D1Swatch
      v-bind="args"
      label="Color"
      value="forest"
      :items="[
        { value: 'forest', label: 'Forest Green', color: '#2e6f40' },
        { value: 'cream', label: 'Cream', color: '#f5f0e6' },
        { value: 'navy', label: 'Navy', color: '#1b365d', outOfStock: true }
      ]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-swatch')
    await expect(root).toBeInTheDocument()
    await expect(root?.querySelector('[role="radiogroup"]')).toBeInTheDocument()
    await expect(root?.querySelectorAll('button').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const SwatchColorsAndSplit: Story = {
  name: 'Цвета, двухцветные комбинации и формы',
  render: () => ({
    components: { D1Swatch },
    setup() {
      const selectedColor = ref<SwatchValue>('olive')
      const colorItems = [
        { value: 'olive', label: 'Olive', color: '#556b2f' },
        { value: 'duotone', label: 'Ocean / Sand', color: '#1d4ed8', colorSecondary: '#f5deb3' },
        { value: 'white', label: 'Chalk White', color: '#ffffff' }
      ]
      return { selectedColor, colorItems }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Swatch
            v-model="selectedColor"
            label="Finish"
            shape="circle"
            :items="colorItems"
            data-testid="swatch-circle"
          />
          <D1Swatch
            v-model="selectedColor"
            shape="square"
            :selected-label-show="false"
            :items="colorItems"
            data-testid="swatch-square"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const circleRoot = canvas.getByTestId('swatch-circle')
    await expect(circleRoot).toHaveClass('d1-swatch--shape--circle')
    await expect(circleRoot.querySelector('.d1-swatch__selectedLabel')).toHaveTextContent('Olive')
    await expect(circleRoot.querySelector('.d1-swatch__swatchSecondary')).toBeInTheDocument()
    await expect(canvas.getByTestId('swatch-square')).toHaveClass('d1-swatch--shape--square')
  }
}
export const SwatchTextAndMultiple: Story = {
  name: 'Текстовые пилюли, множественный выбор и наличие',
  render: () => ({
    components: { D1Swatch },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Swatch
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
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('swatch-multiple')
    await expect(root).toHaveClass('d1-swatch--multiple')
    const buttons = root.querySelectorAll('button')
    await expect(buttons[2]).toBeDisabled()
    await userEvent.click(buttons[0])
    await waitFor(async () => {
      await expect(canvas.getByTestId('swatch-output')).toHaveTextContent('250 g')
    })
  }
}
export const SwatchTestStates: Story = {
  name: 'Тест: методы expose, wrap, disabled и readonly',
  render: () => ({
    components: { D1Swatch },
    setup() {
      const swatchReference = ref<SwatchExposeType>()
      const exposeValue = ref<SwatchValue>('s')
      const items = [{ value: 's', label: 'S' }, { value: 'm', label: 'M' }]
      const clearValue = () => {
        swatchReference.value?.clear()
        exposeValue.value = swatchReference.value?.getValue()
      }
      return { swatchReference, exposeValue, items, clearValue }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Swatch ref="swatchReference" v-model="exposeValue" :wrap="false" :items="items" data-testid="swatch-nowrap" />
          <button class="wiki-storybook-button" data-testid="swatch-clear" @click="clearValue">Clear</button>
          <div class="wiki-storybook-card" data-testid="swatch-expose-output">{{ String(exposeValue) }}</div>
          <D1Swatch disabled :items="items" data-testid="swatch-disabled" />
          <D1Swatch readonly :items="items" data-testid="swatch-readonly" />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('swatch-nowrap')).not.toHaveClass('d1-swatch--wrap')
    await expect(canvas.getByTestId('swatch-disabled')).toHaveClass('d1-swatch--disabled')
    await expect(canvas.getByTestId('swatch-readonly')).toHaveClass('d1-swatch--readonly')
    await userEvent.click(canvas.getByTestId('swatch-clear'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('swatch-expose-output')).toHaveTextContent('undefined')
    })
  }
}
export const SwatchTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Swatch, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Swatch is-skeleton :items="[{ value: 'a', label: 'Red', color: '#dc2626' }]" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Swatch :items="[{ value: 'a', label: 'Red', color: '#dc2626' }]" />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка

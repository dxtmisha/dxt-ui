import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Steps from './D1Steps.vue'
import { StepsWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { StepsEventData, StepsExpose as StepsExposeType } from '@dxtmisha/constructor/Steps'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Steps',
  component: D1Steps,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: StepsWikiStorybook.getDescription()
      }
    }
  },
  argTypes: StepsWikiStorybook.getWiki(),
  args: StepsWikiStorybook.getValues()
} satisfies Meta<typeof D1Steps>

export default meta

type Story = StoryObj<typeof meta>

export const Steps: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Steps },
    setup: () => ({ args }),
    template: `
      <D1Steps
      v-bind="args"
      :value="1"
      :items="[
        { label: 'Cart', description: '3 items' },
        { label: 'Delivery', description: 'Choose address' },
        { label: 'Payment' },
        { label: 'Done' }
      ]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-steps')
    await expect(root).toBeInTheDocument()
    await expect(root?.tagName).toBe('NAV')
    await expect(root?.querySelectorAll('li').length).toBe(4)
    await expect(root?.querySelector('[aria-current="step"]')).toHaveTextContent('Delivery')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const StepsClickable: Story = {
  name: 'Кликабельная и линейная навигация',
  render: () => ({
    components: { D1Steps },
    setup() {
      const activeStep = ref(2)
      const lastChange = ref('none')
      const items = [
        { label: 'Cart' },
        { label: 'Delivery' },
        { label: 'Payment' },
        { label: 'Done' }
      ]
      const onChange = (index: number, data: StepsEventData) => {
        lastChange.value = String(index) + ' (' + data.item.label + ')'
      }
      return { activeStep, lastChange, items, onChange }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Steps
            v-model="activeStep"
            clickable
            linear
            :items="items"
            data-testid="steps-linear"
            @change="onChange"
          />
          <div class="wiki-storybook-card" data-testid="steps-output">Step {{ activeStep }} | {{ lastChange }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const buttons = canvas.getByTestId('steps-linear').querySelectorAll('button')
    await expect(buttons[3]).toBeDisabled()
    await userEvent.click(buttons[0])
    await waitFor(async () => {
      await expect(canvas.getByTestId('steps-output')).toHaveTextContent('Step 0')
    })
  }
}
export const StepsVertical: Story = {
  name: 'Вертикальная ориентация, режим точек и ошибка',
  render: () => ({
    components: { D1Steps },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="steps-vertical">
            <D1Steps
              direction="vertical"
              :value="1"
              status="error"
              :items="[
                { label: 'Order created' },
                { label: 'Payment declined', description: 'Check card details' },
                { label: 'Confirmation' }
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="steps-dot">
            <D1Steps
              dot
              label-placement="vertical"
              :value="1"
              :items="[
                { label: 'Cart' },
                { label: 'Address' },
                { label: 'Pay' }
              ]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const verticalRoot = canvas.getByTestId('steps-vertical').querySelector('.d1-steps')
    const dotRoot = canvas.getByTestId('steps-dot').querySelector('.d1-steps')
    await expect(verticalRoot).toHaveClass('d1-steps--direction--vertical')
    await expect(dotRoot).toHaveClass('d1-steps--dot')
    await expect(dotRoot).toHaveClass('d1-steps--labelPlacement--vertical')
  }
}
export const StepsTestStates: Story = {
  name: 'Тест: методы expose, disabled и readonly',
  render: () => ({
    components: { D1Steps },
    setup() {
      const stepsReference = ref<StepsExposeType>()
      const stepValue = ref(0)
      const items = [{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]
      const goNext = () => {
        stepValue.value = stepsReference.value?.next() ?? 0
      }
      return { stepsReference, stepValue, items, goNext }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Steps ref="stepsReference" clickable :items="items" data-testid="steps-exposed" />
          <button class="wiki-storybook-button" data-testid="steps-next" @click="goNext">Next</button>
          <div class="wiki-storybook-card" data-testid="steps-expose-output">{{ stepValue }}</div>
          <D1Steps disabled clickable :items="items" data-testid="steps-disabled" />
          <D1Steps readonly clickable :items="items" data-testid="steps-readonly" />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('steps-next'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('steps-expose-output')).toHaveTextContent('1')
    })
    await expect(canvas.getByTestId('steps-disabled')).toHaveClass('d1-steps--disabled')
    await expect(canvas.getByTestId('steps-readonly')).toHaveClass('d1-steps--readonly')
  }
}
export const StepsTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Steps, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Steps is-skeleton :items="[{ label: 'One' }, { label: 'Two' }]" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Steps :items="[{ label: 'One' }, { label: 'Two' }]" />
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

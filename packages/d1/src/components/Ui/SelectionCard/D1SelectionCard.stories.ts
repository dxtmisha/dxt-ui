import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1SelectionCard from './D1SelectionCard.vue'
import { SelectionCardWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { SelectionCardEventData, SelectionCardExpose as SelectionCardExposeType } from '@dxtmisha/constructor/SelectionCard'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/SelectionCard',
  component: D1SelectionCard,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: SelectionCardWikiStorybook.getDescription()
      }
    }
  },
  argTypes: SelectionCardWikiStorybook.getWiki(),
  args: SelectionCardWikiStorybook.getValues()
} satisfies Meta<typeof D1SelectionCard>

export default meta

type Story = StoryObj<typeof meta>

export const SelectionCard: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SelectionCard },
    setup: () => ({ args }),
    template: `
      <D1SelectionCard
      v-bind="args"
      label="Courier delivery"
      meta="$4.90"
      description="Delivered tomorrow between 10:00 and 14:00"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-selectionCard')
    const input = canvasElement.querySelector('input')
    await expect(root).toBeInTheDocument()
    await expect(input).toBeInTheDocument()
    await expect(root?.tagName).toBe('LABEL')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const SelectionCardRadioGroup: Story = {
  name: 'Выбор в радио-группе',
  render: () => ({
    components: { D1SelectionCard },
    setup() {
      const deliveryMethod = ref('courier')
      const lastEvent = ref('none')
      const onChange = (selected: boolean, data: SelectionCardEventData) => {
        lastEvent.value = String(data.valueVariant) + ' (' + String(selected) + ')'
      }
      return { deliveryMethod, lastEvent, onChange }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard
            v-model:selected="deliveryMethod"
            name="delivery-demo"
            value-variant="courier"
            label="Courier delivery"
            meta="$4.90"
            badge="Fast"
            description="Delivered tomorrow between 10:00 and 14:00"
            data-testid="card-courier"
            @change="onChange"
          />
          <D1SelectionCard
            v-model:selected="deliveryMethod"
            name="delivery-demo"
            value-variant="pickup"
            label="Store pickup"
            meta="Free"
            description="Ready in 2 hours at Central Market"
            data-testid="card-pickup"
            @change="onChange"
          />
          <div class="wiki-storybook-card" data-testid="radio-output">{{ deliveryMethod }} | {{ lastEvent }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('card-courier')).toHaveClass('d1-selectionCard--selected')
    await userEvent.click(canvas.getByTestId('card-pickup'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('card-pickup')).toHaveClass('d1-selectionCard--selected')
      await expect(canvas.getByTestId('radio-output')).toHaveTextContent('pickup')
    })
  }
}
export const SelectionCardCheckboxGroup: Story = {
  name: 'Множественный выбор и автономный режим',
  render: () => ({
    components: { D1SelectionCard },
    setup() {
      const addons = ref(['gift'])
      const expressFlag = ref(false)
      return { addons, expressFlag }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard
            v-model:selected="addons"
            multiple
            name="addons-demo"
            value-variant="gift"
            label="Gift wrapping"
            meta="+$3.00"
            data-testid="addon-gift"
          />
          <D1SelectionCard
            v-model:selected="addons"
            multiple
            name="addons-demo"
            value-variant="card"
            label="Greeting card"
            meta="+$1.50"
            data-testid="addon-card"
          />
          <D1SelectionCard
            v-model="expressFlag"
            label="Standalone priority flag"
            meta="Free"
            data-testid="standalone-card"
          />
          <div class="wiki-storybook-card" data-testid="checkbox-output">{{ addons.join(',') }} | {{ expressFlag }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('addon-gift')).toHaveClass('d1-selectionCard--multiple')
    await userEvent.click(canvas.getByTestId('addon-card'))
    await userEvent.click(canvas.getByTestId('standalone-card'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('checkbox-output')).toHaveTextContent('gift,card | true')
    })
  }
}
export const SelectionCardLayouts: Story = {
  name: 'Раскладка, позиция индикатора и валидация',
  render: () => ({
    components: { D1SelectionCard },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard
            indicator-position="end"
            horizontal
            compact
            block
            label="Indicator at end"
            meta="$0"
            data-testid="layout-end"
          />
          <D1SelectionCard
            indicator-hide
            invalid
            label="Selection required"
            caption="Please choose a shipping method"
            data-testid="layout-invalid"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const endCard = canvas.getByTestId('layout-end')
    const invalidCard = canvas.getByTestId('layout-invalid')
    await expect(endCard).toHaveClass('d1-selectionCard--indicatorPosition--end')
    await expect(endCard).toHaveClass('d1-selectionCard--horizontal')
    await expect(endCard).toHaveClass('d1-selectionCard--compact')
    await expect(endCard).toHaveClass('d1-selectionCard--block')
    await expect(invalidCard).toHaveClass('d1-selectionCard--invalid')
    await expect(invalidCard.querySelector('.d1-selectionCard__indicator')).toBeNull()
    await expect(invalidCard.querySelector('input')).toHaveAttribute('aria-invalid', 'true')
  }
}
export const SelectionCardTestStates: Story = {
  name: 'Тест: отключённое, только для чтения и методы expose',
  render: () => ({
    components: { D1SelectionCard },
    setup() {
      const cardReference = ref<SelectionCardExposeType>()
      const exposeStatus = ref('false')
      const toggleViaExpose = () => {
        const result = cardReference.value?.toggle()
        exposeStatus.value = String(result)
      }
      return { cardReference, exposeStatus, toggleViaExpose }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard disabled label="Disabled option" data-testid="state-disabled" />
          <D1SelectionCard readonly label="Readonly option" data-testid="state-readonly" />
          <D1SelectionCard ref="cardReference" label="Exposed option" data-testid="state-exposed" />
          <button class="wiki-storybook-button" data-testid="expose-toggle" @click="toggleViaExpose">Toggle via expose</button>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ exposeStatus }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('state-disabled')).toHaveClass('d1-selectionCard--disabled')
    await expect(canvas.getByTestId('state-disabled').querySelector('input')).toBeDisabled()
    await expect(canvas.getByTestId('state-readonly')).toHaveClass('d1-selectionCard--readonly')
    await userEvent.click(canvas.getByTestId('expose-toggle'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('expose-output')).toHaveTextContent('true')
    })
  }
}
export const SelectionCardTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1SelectionCard, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1SelectionCard is-skeleton label="Loading option" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1SelectionCard label="Ready option" />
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

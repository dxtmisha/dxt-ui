import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Quantity from './D1Quantity.vue'
import { QuantityWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { QuantityEventData, QuantityExpose } from '@dxtmisha/constructor/Quantity'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Quantity',
  component: D1Quantity,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: QuantityWikiStorybook.getDescription()
      }
    }
  },
  argTypes: QuantityWikiStorybook.getWiki(),
  args: QuantityWikiStorybook.getValues()
} satisfies Meta<typeof D1Quantity>

export default meta

type Story = StoryObj<typeof meta>

export const Quantity: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Quantity },
    setup: () => ({ args }),
    template: `
      <D1Quantity v-bind="args" language="en-US"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-quantity')
    await expect(root).toBeInTheDocument()
    const addButton = canvasElement.querySelector('.d1-quantity__add') as HTMLButtonElement | null
    await expect(addButton).not.toBeNull()
    await userEvent.click(addButton!)
    await waitFor(async () => {
      await expect(canvasElement.querySelector('.d1-quantity__value')).toHaveTextContent('1')
      await expect(canvasElement.querySelector('.d1-quantity--remove')).not.toBeNull()
    })
    const incrementButton = canvasElement.querySelector('.d1-quantity__increment') as HTMLButtonElement | null
    await userEvent.click(incrementButton!)
    await waitFor(async () => {
      await expect(canvasElement.querySelector('.d1-quantity__value')).toHaveTextContent('2')
    })
    const decrementButton = canvasElement.querySelector('.d1-quantity__decrement') as HTMLButtonElement | null
    await userEvent.click(decrementButton!)
    await waitFor(async () => {
      await expect(canvasElement.querySelector('.d1-quantity__value')).toHaveTextContent('1')
    })
    await userEvent.click(canvasElement.querySelector('.d1-quantity__decrement') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(canvasElement.querySelector('.d1-quantity__add')).not.toBeNull()
    })
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const QuantityDecimal: Story = {
  name: 'Весовые и дробные шаги',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const weight = ref(0)
      return { weight }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity
            v-model="weight"
            :min="0.5"
            :step="0.1"
            :max="1"
            prefix="~"
            suffix="kg"
            language="en-US"
            data-testid="decimal"
          />
          <div class="wiki-storybook-card" data-testid="decimal-output">{{ weight }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('decimal')
    const output = canvas.getByTestId('decimal-output')

    await step('Add initial minimum weight 0.5 kg', async () => {
      const addButton = container.querySelector('.d1-quantity__add') as HTMLButtonElement
      await userEvent.click(addButton)
      await waitFor(async () => {
        await expect(output).toHaveTextContent('0.5')
        await expect(container.querySelector('.d1-quantity__prefix')).toHaveTextContent('~')
        await expect(container.querySelector('.d1-quantity__suffix')).toHaveTextContent('kg')
      })
    })

    await step('Increment with decimal precision without floating-point drift', async () => {
      const incrementButton = container.querySelector('.d1-quantity__increment') as HTMLButtonElement
      await userEvent.click(incrementButton)
      await waitFor(async () => {
        await expect(output).toHaveTextContent('0.6')
      })
    })

    await step('Decrement back to 0.5 and then remove to 0', async () => {
      const decrementButton = container.querySelector('.d1-quantity__decrement') as HTMLButtonElement
      await userEvent.click(decrementButton)
      await waitFor(async () => {
        await expect(output).toHaveTextContent('0.5')
      })
      await userEvent.click(decrementButton)
      await waitFor(async () => {
        await expect(output).toHaveTextContent('0')
        await expect(container.querySelector('.d1-quantity__add')).not.toBeNull()
      })
    })
  }
}
export const QuantityAlwaysOpen: Story = {
  name: 'Постоянно открытый и неудаляемый режимы',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const cartQuantity = ref(0)
      const lockedMinimum = ref(1)
      return { cartQuantity, lockedMinimum }
    },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">always-open</div>
            <D1Quantity v-model="cartQuantity" always-open language="en-US" data-testid="always-open"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">removable=false, min=1</div>
            <D1Quantity v-model="lockedMinimum" always-open :min="1" :removable="false" language="en-US" data-testid="non-removable"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const alwaysOpen = canvas.getByTestId('always-open')
    const nonRemovable = canvas.getByTestId('non-removable')

    await expect(alwaysOpen.querySelector('.d1-quantity__add')).toBeNull()
    await expect(alwaysOpen.querySelector('.d1-quantity__decrement')).toBeDisabled()

    await userEvent.click(alwaysOpen.querySelector('.d1-quantity__increment') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(alwaysOpen.querySelector('.d1-quantity__value')).toHaveTextContent('1')
    })

    await expect(nonRemovable.querySelector('.d1-quantity__decrement')).toBeDisabled()
    await expect(nonRemovable).not.toHaveClass('d1-quantity--remove')
  }
}
export const QuantityEditable: Story = {
  name: 'Ручной ввод с клавиатуры',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const amount = ref(1)
      const count = ref(2)
      return { amount, count }
    },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">Decimal mask (step=0.5, inputmode="decimal")</div>
            <div class="wiki-storybook-flex-column">
              <D1Quantity
                v-model="amount"
                editable
                :step="0.5"
                :max="10"
                suffix="kg"
                language="en-US"
                data-testid="editable"
              />
              <div class="wiki-storybook-card" data-testid="editable-output">{{ amount }}</div>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">Integer mask (step=1, inputmode="numeric")</div>
            <div class="wiki-storybook-flex-column">
              <D1Quantity
                v-model="count"
                editable
                :step="1"
                :max="99"
                suffix="pcs"
                language="en-US"
                data-testid="editable-integer"
              />
              <div class="wiki-storybook-card" data-testid="editable-integer-output">{{ count }}</div>
            </div>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('editable')
    const output = canvas.getByTestId('editable-output')
    const input = container.querySelector('input[role="spinbutton"]') as HTMLInputElement

    await expect(input).toHaveAttribute('role', 'spinbutton')
    await expect(input).toHaveAttribute('inputmode', 'decimal')
    await expect(input).not.toHaveAttribute('pattern')
    await expect(input).toHaveAttribute('enterkeyhint', 'done')

    await step('Mask filters invalid characters and commits decimal value on Enter', async () => {
      await userEvent.click(input)
      await userEvent.keyboard('{Backspace}abc2.5{Enter}')
      await waitFor(async () => {
        await expect(output).toHaveTextContent('2.5')
      })
    })

    await step('Step up with ArrowUp key', async () => {
      await userEvent.keyboard('{ArrowUp}')
      await waitFor(async () => {
        await expect(output).toHaveTextContent('3')
      })
    })

    const integerContainer = canvas.getByTestId('editable-integer')
    const integerOutput = canvas.getByTestId('editable-integer-output')
    const integerInput = integerContainer.querySelector('input[role="spinbutton"]') as HTMLInputElement

    await expect(integerInput).toHaveAttribute('inputmode', 'numeric')
    await expect(integerInput).toHaveAttribute('pattern', '[0-9]*')
    await expect(integerInput).toHaveAttribute('enterkeyhint', 'done')

    await step('Integer mask ignores letters and decimal separator', async () => {
      await userEvent.click(integerInput)
      await userEvent.keyboard('{Backspace}1.5xyz{Enter}')
      await waitFor(async () => {
        await expect(integerOutput).toHaveTextContent('15')
      })
    })
  }
}
export const QuantitySlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const value = ref(2)
      return { value }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity v-model="value" language="en-US" data-testid="slots">
            <template #prefix>Qty:</template>
            <template #value="{ value: current }">{{ current }}</template>
            <template #suffix>pcs</template>
          </D1Quantity>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('slots')
    await expect(container.querySelector('.d1-quantity__prefix')).toHaveTextContent('Qty:')
    await expect(container.querySelector('.d1-quantity__value')).toHaveTextContent('2')
    await expect(container.querySelector('.d1-quantity__suffix')).toHaveTextContent('pcs')
  }
}
export const QuantityEvents: Story = {
  name: 'События',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const count = ref(0)
      const lastEvent = ref('none')
      const onAdd = (value: number, data: QuantityEventData) => {
        lastEvent.value = 'add:' + value + ':' + data.source
      }
      const onIncrement = (value: number, data: QuantityEventData) => {
        lastEvent.value = 'increment:' + value + ':' + data.source
      }
      const onDecrement = (value: number, data: QuantityEventData) => {
        lastEvent.value = 'decrement:' + value + ':' + data.source
      }
      const onRemove = (value: number, data: QuantityEventData) => {
        lastEvent.value = 'remove:' + value + ':' + data.source
      }
      return { count, lastEvent, onAdd, onIncrement, onDecrement, onRemove }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity
            v-model="count"
            language="en-US"
            data-testid="events"
            @add="onAdd"
            @increment="onIncrement"
            @decrement="onDecrement"
            @remove="onRemove"
          />
          <div class="wiki-storybook-card" data-testid="events-output">{{ lastEvent }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('events')
    const output = canvas.getByTestId('events-output')

    await userEvent.click(container.querySelector('.d1-quantity__add') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(output).toHaveTextContent('add:1:add')
    })

    await userEvent.click(container.querySelector('.d1-quantity__increment') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(output).toHaveTextContent('increment:2:increment')
    })

    await userEvent.click(container.querySelector('.d1-quantity__decrement') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(output).toHaveTextContent('decrement:1:decrement')
    })

    await userEvent.click(container.querySelector('.d1-quantity__decrement') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(output).toHaveTextContent('remove:0:remove')
    })
  }
}
export const QuantityMethods: Story = {
  name: 'Методы expose',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const quantityRef = ref<QuantityExpose>()
      const currentValue = ref(0)
      const sync = () => {
        currentValue.value = quantityRef.value?.getValue() ?? 0
      }
      const runAdd = () => {
        quantityRef.value?.add()
        sync()
      }
      const runSetFive = () => {
        quantityRef.value?.setValue(5)
        sync()
      }
      const runRemove = () => {
        quantityRef.value?.remove()
        sync()
      }
      return { quantityRef, currentValue, runAdd, runSetFive, runRemove }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="expose-add" @click="runAdd">add()</button>
            <button type="button" class="wiki-storybook-button" data-testid="expose-set" @click="runSetFive">setValue(5)</button>
            <button type="button" class="wiki-storybook-button" data-testid="expose-remove" @click="runRemove">remove()</button>
          </div>
          <D1Quantity ref="quantityRef" :value="0" :max="10" language="en-US" data-testid="expose-target"/>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ currentValue }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const output = canvas.getByTestId('expose-output')

    await userEvent.click(canvas.getByTestId('expose-add'))
    await waitFor(async () => {
      await expect(output).toHaveTextContent('1')
    })

    await userEvent.click(canvas.getByTestId('expose-set'))
    await waitFor(async () => {
      await expect(output).toHaveTextContent('5')
    })

    await userEvent.click(canvas.getByTestId('expose-remove'))
    await waitFor(async () => {
      await expect(output).toHaveTextContent('0')
    })
  }
}
export const QuantityTestStates: Story = {
  name: 'Тест: отключённое, readonly, block и пользовательские тексты/атрибуты',
  render: () => ({
    components: { D1Quantity },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity :value="2" disabled language="en-US" data-testid="state-disabled"/>
          <D1Quantity :value="2" readonly language="en-US" data-testid="state-readonly"/>
          <D1Quantity :value="0" block text-add-to-cart="Buy" aria-label="Milk count" language="en-US" data-testid="state-block"/>
          <D1Quantity :value="0" label-hide icon-add="add" text-add-to-cart="Add item" language="en-US" data-testid="state-label-hide"/>
          <D1Quantity :value="0" :max="0" language="en-US" data-testid="state-zero-max"/>
          <D1Quantity :value="1.5" unit="kilogram" language="en-US" data-testid="state-unit"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const disabledNode = canvas.getByTestId('state-disabled')
    const readonlyNode = canvas.getByTestId('state-readonly')
    const blockNode = canvas.getByTestId('state-block')
    const labelHideNode = canvas.getByTestId('state-label-hide')
    const zeroMaxNode = canvas.getByTestId('state-zero-max')
    const unitNode = canvas.getByTestId('state-unit')

    await expect(disabledNode).toHaveClass('d1-quantity--disabled')
    await expect(disabledNode.querySelector('.d1-quantity__decrement')).toBeDisabled()
    await expect(disabledNode.querySelector('.d1-quantity__increment')).toBeDisabled()

    await expect(readonlyNode).toHaveClass('d1-quantity--readonly')
    await expect(readonlyNode.querySelector('.d1-quantity__decrement')).toBeDisabled()
    await expect(readonlyNode.querySelector('.d1-quantity__increment')).toBeDisabled()

    await expect(blockNode).toHaveClass('d1-quantity--block')
    await expect(blockNode).toHaveAttribute('aria-label', 'Milk count')
    await expect(blockNode.querySelector('.d1-quantity__add')).toHaveTextContent('Buy')

    const iconOnlyAdd = labelHideNode.querySelector('.d1-quantity__add') as HTMLButtonElement
    await expect(iconOnlyAdd).not.toHaveTextContent('Add item')
    await expect(iconOnlyAdd).toHaveAttribute('aria-label', 'Add item')

    await expect(zeroMaxNode.querySelector('.d1-quantity__add')).toBeDisabled()
    await expect(unitNode.querySelector('.d1-quantity__value')).toHaveTextContent('1.5')
  }
}
export const QuantityTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Quantity, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Quantity :value="0" is-skeleton language="en-US"/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Quantity :value="1" language="en-US"/></div>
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

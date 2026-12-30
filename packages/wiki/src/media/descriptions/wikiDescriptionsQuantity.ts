import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Quantity component properties
 *
 * Описания свойств компонента Quantity
 */
export const wikiDescriptionsQuantity: StorybookComponentsDescriptionItem = {
  name: 'Quantity',
  description: {
    en: 'Collapsible add-to-cart button and minus/plus quantity stepper with decimal steps, remove threshold, and optional keyboard editing',
    ru: 'Сворачиваемая кнопка добавления в корзину и степпер «− / +» с дробным шагом, порогом удаления и опциональным ручным вводом'
  },
  possibilities: {
    en: [
      'collapses to an add-to-cart button at zero and expands into minus/plus controls once active',
      'switches decrement into a delete action at the last step before zero when removable',
      'supports decimal steps, minimum order weights, maximum bounds, unit, prefix, and suffix',
      'always-open and non-removable modes for cart rows and forms',
      'optional editable masked spinbutton input with mobile keyboard hints and keyboard navigation',
      'custom slots for every part and skeleton loading state'
    ],
    ru: [
      'сворачивается в кнопку «В корзину» при нуле и раскрывается в «− / +» после добавления',
      'превращает кнопку уменьшения в удаление на последнем шаге перед нулём при removable',
      'поддерживает дробный шаг, минимальный вес, максимум, unit, prefix и suffix',
      'режимы always-open и removable=false для корзины и форм',
      'опциональный редактируемый ввод spinbutton с маской, мобильной клавиатурой и управлением с клавиатуры',
      'слоты для всех частей и состояние скелетона'
    ]
  },
  render: `
    <DesignComponent v-bind="args" language="en-US"/>
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toBeInTheDocument()
const addButton = canvasElement.querySelector('.design-component__add') as HTMLButtonElement | null
await expect(addButton).not.toBeNull()
await userEvent.click(addButton!)
await waitFor(async () => {
  await expect(canvasElement.querySelector('.design-component__value')).toHaveTextContent('1')
  await expect(canvasElement.querySelector('.design-component--remove')).not.toBeNull()
})
const incrementButton = canvasElement.querySelector('.design-component__increment') as HTMLButtonElement | null
await userEvent.click(incrementButton!)
await waitFor(async () => {
  await expect(canvasElement.querySelector('.design-component__value')).toHaveTextContent('2')
})
const decrementButton = canvasElement.querySelector('.design-component__decrement') as HTMLButtonElement | null
await userEvent.click(decrementButton!)
await waitFor(async () => {
  await expect(canvasElement.querySelector('.design-component__value')).toHaveTextContent('1')
})
await userEvent.click(canvasElement.querySelector('.design-component__decrement') as HTMLButtonElement)
await waitFor(async () => {
  await expect(canvasElement.querySelector('.design-component__add')).not.toBeNull()
})
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { QuantityEventData, QuantityExpose } from \'@dxtmisha/constructor/Quantity\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'QuantityDecimal',
      name: {
        en: 'Weighted & decimal stepping',
        ru: 'Весовые и дробные шаги'
      },
      setup: `
      const weight = ref(0)
      return { weight }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
const container = canvas.getByTestId('decimal')
const output = canvas.getByTestId('decimal-output')

await step('Add initial minimum weight 0.5 kg', async () => {
  const addButton = container.querySelector('.design-component__add') as HTMLButtonElement
  await userEvent.click(addButton)
  await waitFor(async () => {
    await expect(output).toHaveTextContent('0.5')
    await expect(container.querySelector('.design-component__prefix')).toHaveTextContent('~')
    await expect(container.querySelector('.design-component__suffix')).toHaveTextContent('kg')
  })
})

await step('Increment with decimal precision without floating-point drift', async () => {
  const incrementButton = container.querySelector('.design-component__increment') as HTMLButtonElement
  await userEvent.click(incrementButton)
  await waitFor(async () => {
    await expect(output).toHaveTextContent('0.6')
  })
})

await step('Decrement back to 0.5 and then remove to 0', async () => {
  const decrementButton = container.querySelector('.design-component__decrement') as HTMLButtonElement
  await userEvent.click(decrementButton)
  await waitFor(async () => {
    await expect(output).toHaveTextContent('0.5')
  })
  await userEvent.click(decrementButton)
  await waitFor(async () => {
    await expect(output).toHaveTextContent('0')
    await expect(container.querySelector('.design-component__add')).not.toBeNull()
  })
})
      `
    },
    {
      id: 'QuantityAlwaysOpen',
      name: {
        en: 'Always-open & non-removable',
        ru: 'Постоянно открытый и неудаляемый режимы'
      },
      setup: `
      const cartQuantity = ref(0)
      const lockedMinimum = ref(1)
      return { cartQuantity, lockedMinimum }
      `,
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">always-open</div>
            <DesignComponent v-model="cartQuantity" always-open language="en-US" data-testid="always-open"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">removable=false, min=1</div>
            <DesignComponent v-model="lockedMinimum" always-open :min="1" :removable="false" language="en-US" data-testid="non-removable"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const alwaysOpen = canvas.getByTestId('always-open')
const nonRemovable = canvas.getByTestId('non-removable')

await expect(alwaysOpen.querySelector('.design-component__add')).toBeNull()
await expect(alwaysOpen.querySelector('.design-component__decrement')).toBeDisabled()

await userEvent.click(alwaysOpen.querySelector('.design-component__increment') as HTMLButtonElement)
await waitFor(async () => {
  await expect(alwaysOpen.querySelector('.design-component__value')).toHaveTextContent('1')
})

await expect(nonRemovable.querySelector('.design-component__decrement')).toBeDisabled()
await expect(nonRemovable).not.toHaveClass('design-component--remove')
      `
    },
    {
      id: 'QuantityEditable',
      name: {
        en: 'Manual keyboard editing',
        ru: 'Ручной ввод с клавиатуры'
      },
      setup: `
      const amount = ref(1)
      const count = ref(2)
      return { amount, count }
      `,
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">Decimal mask (step=0.5, inputmode="decimal")</div>
            <div class="wiki-storybook-flex-column">
              <DesignComponent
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
              <DesignComponent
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
      `,
      play: `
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
      `
    },
    {
      id: 'QuantitySlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      setup: `
      const value = ref(2)
      return { value }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent v-model="value" language="en-US" data-testid="slots">
            <template #prefix>Qty:</template>
            <template #value="{ value: current }">{{ current }}</template>
            <template #suffix>pcs</template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const container = canvas.getByTestId('slots')
await expect(container.querySelector('.design-component__prefix')).toHaveTextContent('Qty:')
await expect(container.querySelector('.design-component__value')).toHaveTextContent('2')
await expect(container.querySelector('.design-component__suffix')).toHaveTextContent('pcs')
      `
    },
    {
      id: 'QuantityEvents',
      name: {
        en: 'Events',
        ru: 'События'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
const container = canvas.getByTestId('events')
const output = canvas.getByTestId('events-output')

await userEvent.click(container.querySelector('.design-component__add') as HTMLButtonElement)
await waitFor(async () => {
  await expect(output).toHaveTextContent('add:1:add')
})

await userEvent.click(container.querySelector('.design-component__increment') as HTMLButtonElement)
await waitFor(async () => {
  await expect(output).toHaveTextContent('increment:2:increment')
})

await userEvent.click(container.querySelector('.design-component__decrement') as HTMLButtonElement)
await waitFor(async () => {
  await expect(output).toHaveTextContent('decrement:1:decrement')
})

await userEvent.click(container.querySelector('.design-component__decrement') as HTMLButtonElement)
await waitFor(async () => {
  await expect(output).toHaveTextContent('remove:0:remove')
})
      `
    },
    {
      id: 'QuantityMethods',
      name: {
        en: 'Exposed API',
        ru: 'Методы expose'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="expose-add" @click="runAdd">add()</button>
            <button type="button" class="wiki-storybook-button" data-testid="expose-set" @click="runSetFive">setValue(5)</button>
            <button type="button" class="wiki-storybook-button" data-testid="expose-remove" @click="runRemove">remove()</button>
          </div>
          <DesignComponent ref="quantityRef" :value="0" :max="10" language="en-US" data-testid="expose-target"/>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ currentValue }}</div>
        </div>
      `,
      play: `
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
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor props & combinations only)
    // =========================================================================
    {
      id: 'QuantityTestStates',
      name: {
        en: 'Test: Disabled, readonly, block and custom text/attrs',
        ru: 'Тест: отключённое, readonly, block и пользовательские тексты/атрибуты'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :value="2" disabled language="en-US" data-testid="state-disabled"/>
          <DesignComponent :value="2" readonly language="en-US" data-testid="state-readonly"/>
          <DesignComponent :value="0" block text-add-to-cart="Buy" aria-label="Milk count" language="en-US" data-testid="state-block"/>
          <DesignComponent :value="0" label-hide icon-add="add" text-add-to-cart="Add item" language="en-US" data-testid="state-label-hide"/>
          <DesignComponent :value="0" :max="0" language="en-US" data-testid="state-zero-max"/>
          <DesignComponent :value="1.5" unit="kilogram" language="en-US" data-testid="state-unit"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const disabledNode = canvas.getByTestId('state-disabled')
const readonlyNode = canvas.getByTestId('state-readonly')
const blockNode = canvas.getByTestId('state-block')
const labelHideNode = canvas.getByTestId('state-label-hide')
const zeroMaxNode = canvas.getByTestId('state-zero-max')
const unitNode = canvas.getByTestId('state-unit')

await expect(disabledNode).toHaveClass('design-component--disabled')
await expect(disabledNode.querySelector('.design-component__decrement')).toBeDisabled()
await expect(disabledNode.querySelector('.design-component__increment')).toBeDisabled()

await expect(readonlyNode).toHaveClass('design-component--readonly')
await expect(readonlyNode.querySelector('.design-component__decrement')).toBeDisabled()
await expect(readonlyNode.querySelector('.design-component__increment')).toBeDisabled()

await expect(blockNode).toHaveClass('design-component--block')
await expect(blockNode).toHaveAttribute('aria-label', 'Milk count')
await expect(blockNode.querySelector('.design-component__add')).toHaveTextContent('Buy')

const iconOnlyAdd = labelHideNode.querySelector('.design-component__add') as HTMLButtonElement
await expect(iconOnlyAdd).not.toHaveTextContent('Add item')
await expect(iconOnlyAdd).toHaveAttribute('aria-label', 'Add item')

await expect(zeroMaxNode.querySelector('.design-component__add')).toBeDisabled()
await expect(unitNode.querySelector('.design-component__value')).toHaveTextContent('1.5')
      `
    },
    {
      id: 'QuantityTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton"><DesignComponent :value="0" is-skeleton language="en-US"/></div>
          </DesignSkeleton>
          <div data-testid="ready"><DesignComponent :value="1" language="en-US"/></div>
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
<StorybookDescriptions componentName={'Quantity'} type={'quantity'}/>

<StorybookDescriptions componentName={'Quantity'} type={'decimal'}/>
<Canvas of={Component.QuantityDecimal}/>

<StorybookDescriptions componentName={'Quantity'} type={'alwaysOpen'}/>
<Canvas of={Component.QuantityAlwaysOpen}/>

<StorybookDescriptions componentName={'Quantity'} type={'editable'}/>
<Canvas of={Component.QuantityEditable}/>

<StorybookDescriptions componentName={'Quantity'} type={'slots'}/>
<Canvas of={Component.QuantitySlots}/>
    `,
    events: `
<StorybookDescriptions componentName={'Quantity'} type={'event.add'}/>
<StorybookDescriptions componentName={'Quantity'} type={'event.increment'}/>
<StorybookDescriptions componentName={'Quantity'} type={'event.decrement'}/>
<StorybookDescriptions componentName={'Quantity'} type={'event.remove'}/>
<StorybookDescriptions componentName={'Quantity'} type={'event.change'}/>
<Canvas of={Component.QuantityEvents}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'getValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'setValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'focus'}/>
<Canvas of={Component.QuantityMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'prefix'}/>
<StorybookDescriptions componentName={'Slot'} type={'suffix'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :value="0" />
</div>
    `,
    description: 'Collapsible add-to-cart button and minus/plus quantity stepper supporting decimal steps, remove threshold, always-open mode, and editable spinbutton input.'
  }
}

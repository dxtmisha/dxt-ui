import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for SelectionCard component properties
 *
 * Описания свойств компонента SelectionCard
 */
export const wikiDescriptionsSelectionCard: StorybookComponentsDescriptionItem = {
  name: 'SelectionCard',
  description: {
    en: 'Clickable radio and checkbox option cards wrapping native hidden inputs for delivery methods, payment options, add-ons, and pricing plans',
    ru: 'Кликабельные карточки выбора со скрытым нативным radio/checkbox для доставки, оплаты, дополнительных опций и тарифов'
  },
  possibilities: {
    en: [
      'supports standalone boolean v-model, radio group v-model:selected, and multiple checkbox arrays',
      'rich layout with leading icon/image, label, badge, trailing meta, description, caption, and footer',
      'indicatorPosition (start/end), indicatorHide, horizontal, compact, and block modifiers',
      'full native keyboard accessibility, invalid state, disabled, readonly, and exposed toggle/focus methods'
    ],
    ru: [
      'поддерживает автономный v-model, радио-группы v-model:selected и множественный выбор multiple',
      'богатая анатомия: иконка/изображение, label, badge, meta, description, caption и footer',
      'модификаторы indicatorPosition, indicatorHide, horizontal, compact и block',
      'нативная доступность, состояния invalid, disabled, readonly и методы toggle/focus'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { SelectionCardEventData, SelectionCardExpose as SelectionCardExposeType } from \'@dxtmisha/constructor/SelectionCard\''
  ],
  render: `
    <DesignComponent
      v-bind="args"
      label="Courier delivery"
      meta="$4.90"
      description="Delivered tomorrow between 10:00 and 14:00"
    />
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
const input = canvasElement.querySelector('input')
await expect(root).toBeInTheDocument()
await expect(input).toBeInTheDocument()
await expect(root?.tagName).toBe('LABEL')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'SelectionCardRadioGroup',
      name: {
        en: 'Radio group selection',
        ru: 'Выбор в радио-группе'
      },
      propsName: ['selected', 'valueVariant', 'name', 'meta', 'badge'],
      setup: `
      const deliveryMethod = ref('courier')
      const lastEvent = ref('none')
      const onChange = (selected: boolean, data: SelectionCardEventData) => {
        lastEvent.value = String(data.valueVariant) + ' (' + String(selected) + ')'
      }
      return { deliveryMethod, lastEvent, onChange }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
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
          <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('card-courier')).toHaveClass('design-component--selected')
await userEvent.click(canvas.getByTestId('card-pickup'))
await waitFor(async () => {
  await expect(canvas.getByTestId('card-pickup')).toHaveClass('design-component--selected')
  await expect(canvas.getByTestId('radio-output')).toHaveTextContent('pickup')
})
      `
    },
    {
      id: 'SelectionCardCheckboxGroup',
      name: {
        en: 'Checkbox group and standalone mode',
        ru: 'Множественный выбор и автономный режим'
      },
      propsName: ['multiple', 'value'],
      setup: `
      const addons = ref(['gift'])
      const expressFlag = ref(false)
      return { addons, expressFlag }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            v-model:selected="addons"
            multiple
            name="addons-demo"
            value-variant="gift"
            label="Gift wrapping"
            meta="+$3.00"
            data-testid="addon-gift"
          />
          <DesignComponent
            v-model:selected="addons"
            multiple
            name="addons-demo"
            value-variant="card"
            label="Greeting card"
            meta="+$1.50"
            data-testid="addon-card"
          />
          <DesignComponent
            v-model="expressFlag"
            label="Standalone priority flag"
            meta="Free"
            data-testid="standalone-card"
          />
          <div class="wiki-storybook-card" data-testid="checkbox-output">{{ addons.join(',') }} | {{ expressFlag }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('addon-gift')).toHaveClass('design-component--multiple')
await userEvent.click(canvas.getByTestId('addon-card'))
await userEvent.click(canvas.getByTestId('standalone-card'))
await waitFor(async () => {
  await expect(canvas.getByTestId('checkbox-output')).toHaveTextContent('gift,card | true')
})
      `
    },
    {
      id: 'SelectionCardLayouts',
      name: {
        en: 'Layouts, indicator position, and validation states',
        ru: 'Раскладка, позиция индикатора и валидация'
      },
      propsName: ['indicatorPosition', 'indicatorHide', 'horizontal', 'compact', 'block', 'invalid'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            indicator-position="end"
            horizontal
            compact
            block
            label="Indicator at end"
            meta="$0"
            data-testid="layout-end"
          />
          <DesignComponent
            indicator-hide
            invalid
            label="Selection required"
            caption="Please choose a shipping method"
            data-testid="layout-invalid"
          />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const endCard = canvas.getByTestId('layout-end')
const invalidCard = canvas.getByTestId('layout-invalid')
await expect(endCard).toHaveClass('design-component--indicatorPosition--end')
await expect(endCard).toHaveClass('design-component--horizontal')
await expect(endCard).toHaveClass('design-component--compact')
await expect(endCard).toHaveClass('design-component--block')
await expect(invalidCard).toHaveClass('design-component--invalid')
await expect(invalidCard.querySelector('.design-component__indicator')).toBeNull()
await expect(invalidCard.querySelector('input')).toHaveAttribute('aria-invalid', 'true')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT included in documentation)
    // =========================================================================
    {
      id: 'SelectionCardTestStates',
      name: {
        en: 'Test: Disabled, readonly, and exposed API',
        ru: 'Тест: отключённое, только для чтения и методы expose'
      },
      setup: `
      const cardReference = ref<SelectionCardExposeType>()
      const exposeStatus = ref('false')
      const toggleViaExpose = () => {
        const result = cardReference.value?.toggle()
        exposeStatus.value = String(result)
      }
      return { cardReference, exposeStatus, toggleViaExpose }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent disabled label="Disabled option" data-testid="state-disabled" />
          <DesignComponent readonly label="Readonly option" data-testid="state-readonly" />
          <DesignComponent ref="cardReference" label="Exposed option" data-testid="state-exposed" />
          <button class="wiki-storybook-button" data-testid="expose-toggle" @click="toggleViaExpose">Toggle via expose</button>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ exposeStatus }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('state-disabled')).toHaveClass('design-component--disabled')
await expect(canvas.getByTestId('state-disabled').querySelector('input')).toBeDisabled()
await expect(canvas.getByTestId('state-readonly')).toHaveClass('design-component--readonly')
await userEvent.click(canvas.getByTestId('expose-toggle'))
await waitFor(async () => {
  await expect(canvas.getByTestId('expose-output')).toHaveTextContent('true')
})
      `
    },
    {
      id: 'SelectionCardTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton">
              <DesignComponent is-skeleton label="Loading option" />
            </div>
          </DesignSkeleton>
          <div data-testid="ready">
            <DesignComponent label="Ready option" />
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
<StorybookDescriptions componentName={'SelectionCard'} type={'selectionCard'}/>

<StorybookDescriptions componentName={'SelectionCard'} type={'radioGroup'}/>
<Canvas of={Component.SelectionCardRadioGroup}/>

<StorybookDescriptions componentName={'SelectionCard'} type={'checkboxGroup'}/>
<Canvas of={Component.SelectionCardCheckboxGroup}/>

<StorybookDescriptions componentName={'SelectionCard'} type={'layouts'}/>
<Canvas of={Component.SelectionCardLayouts}/>
    `,
    events: `
<StorybookDescriptions componentName={'SelectionCard'} type={'event.change'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'isSelected'}/>
<StorybookDescriptions componentName={'SelectionCard'} type={'expose'}/>
<StorybookDescriptions componentName={'Expose'} type={'focus'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'leading'}/>
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
<StorybookDescriptions componentName={'Slot'} type={'description'}/>
<StorybookDescriptions componentName={'Slot'} type={'caption'}/>
<StorybookDescriptions componentName={'SelectionCard'} type={'slot'}/>
<StorybookDescriptions componentName={'Slot'} type={'footer'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent label="Courier delivery" meta="$4.90" description="Tomorrow 10:00–14:00" />
</div>
    `,
    description: 'Interactive radio/checkbox option card with hidden native input, leading icon/image, badge, meta price/ETA, description, caption, and footer slots.'
  }
}

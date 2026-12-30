import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Steps component properties
 *
 * Описания свойств компонента Steps
 */
export const wikiDescriptionsSteps: StorybookComponentsDescriptionItem = {
  name: 'Steps',
  description: {
    en: 'Multi-step progress indicator for checkout flows, onboarding wizards, and status tracking with horizontal/vertical layouts and keyboard navigation',
    ru: 'Пошаговый индикатор прогресса для оформления заказа и мастеров с горизонтальной/вертикальной раскладкой и навигацией с клавиатуры'
  },
  possibilities: {
    en: [
      'horizontal and vertical orientations with configurable labelPlacement',
      'clickable and linear navigation modes with RTL-aware arrow keys',
      'dot indicator mode and automatic finish/process/wait/error statuses',
      'exposed getCurrent, setCurrent, next, and previous methods',
      'slots for item, indicator, label, and description customization'
    ],
    ru: [
      'горизонтальная и вертикальная ориентация с выбором labelPlacement',
      'режимы clickable и linear с навигацией стрелками с учётом RTL',
      'режим точек dot и статусы finish, process, wait и error',
      'методы expose: getCurrent, setCurrent, next и previous',
      'слоты item, indicator, label и description для кастомизации'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { StepsEventData, StepsExpose as StepsExposeType } from \'@dxtmisha/constructor/Steps\''
  ],
  render: `
    <DesignComponent
      v-bind="args"
      :value="1"
      :items="[
        { label: 'Cart', description: '3 items' },
        { label: 'Delivery', description: 'Choose address' },
        { label: 'Payment' },
        { label: 'Done' }
      ]"
    />
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toBeInTheDocument()
await expect(root?.tagName).toBe('NAV')
await expect(root?.querySelectorAll('li').length).toBe(4)
await expect(root?.querySelector('[aria-current="step"]')).toHaveTextContent('Delivery')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'StepsClickable',
      name: {
        en: 'Clickable and linear navigation',
        ru: 'Кликабельная и линейная навигация'
      },
      propsName: ['clickable', 'linear'],
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            v-model="activeStep"
            clickable
            linear
            :items="items"
            data-testid="steps-linear"
            @change="onChange"
          />
          <div class="wiki-storybook-card" data-testid="steps-output">Step {{ activeStep }} | {{ lastChange }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const buttons = canvas.getByTestId('steps-linear').querySelectorAll('button')
await expect(buttons[3]).toBeDisabled()
await userEvent.click(buttons[0])
await waitFor(async () => {
  await expect(canvas.getByTestId('steps-output')).toHaveTextContent('Step 0')
})
      `
    },
    {
      id: 'StepsVertical',
      name: {
        en: 'Vertical direction, dot mode, and error status',
        ru: 'Вертикальная ориентация, режим точек и ошибка'
      },
      propsName: ['direction', 'dot', 'status'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="steps-vertical">
            <DesignComponent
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
            <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
const verticalRoot = canvas.getByTestId('steps-vertical').querySelector('.design-component')
const dotRoot = canvas.getByTestId('steps-dot').querySelector('.design-component')
await expect(verticalRoot).toHaveClass('design-component--direction--vertical')
await expect(dotRoot).toHaveClass('design-component--dot')
await expect(dotRoot).toHaveClass('design-component--labelPlacement--vertical')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT included in documentation)
    // =========================================================================
    {
      id: 'StepsTestStates',
      name: {
        en: 'Test: Exposed methods, disabled, and readonly',
        ru: 'Тест: методы expose, disabled и readonly'
      },
      setup: `
      const stepsReference = ref<StepsExposeType>()
      const stepValue = ref(0)
      const items = [{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]
      const goNext = () => {
        stepValue.value = stepsReference.value?.next() ?? 0
      }
      return { stepsReference, stepValue, items, goNext }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent ref="stepsReference" clickable :items="items" data-testid="steps-exposed" />
          <button class="wiki-storybook-button" data-testid="steps-next" @click="goNext">Next</button>
          <div class="wiki-storybook-card" data-testid="steps-expose-output">{{ stepValue }}</div>
          <DesignComponent disabled clickable :items="items" data-testid="steps-disabled" />
          <DesignComponent readonly clickable :items="items" data-testid="steps-readonly" />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByTestId('steps-next'))
await waitFor(async () => {
  await expect(canvas.getByTestId('steps-expose-output')).toHaveTextContent('1')
})
await expect(canvas.getByTestId('steps-disabled')).toHaveClass('design-component--disabled')
await expect(canvas.getByTestId('steps-readonly')).toHaveClass('design-component--readonly')
      `
    },
    {
      id: 'StepsTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton">
              <DesignComponent is-skeleton :items="[{ label: 'One' }, { label: 'Two' }]" />
            </div>
          </DesignSkeleton>
          <div data-testid="ready">
            <DesignComponent :items="[{ label: 'One' }, { label: 'Two' }]" />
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
<StorybookDescriptions componentName={'Steps'} type={'steps'}/>

<StorybookDescriptions componentName={'Steps'} type={'clickable'}/>
<Canvas of={Component.StepsClickable}/>

<StorybookDescriptions componentName={'Steps'} type={'vertical'}/>
<Canvas of={Component.StepsVertical}/>
    `,
    events: `
<StorybookDescriptions componentName={'Steps'} type={'event.change'}/>
<StorybookDescriptions componentName={'Event'} type={'click'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Steps'} type={'expose'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
<StorybookDescriptions componentName={'Slot'} type={'description'}/>
<StorybookDescriptions componentName={'Steps'} type={'slot'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :value="1" :items="[{ label: 'Cart' }, { label: 'Delivery' }, { label: 'Payment' }]" />
</div>
    `,
    description: 'Multi-step progress indicator supporting horizontal/vertical orientations, clickable/linear navigation, dot mode, error statuses, and keyboard arrow controls.'
  }
}

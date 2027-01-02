import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for PricingCard component properties
 *
 * Описания свойств компонента PricingCard
 */
export const wikiDescriptionsPricingCard: StorybookComponentsDescriptionItem = {
  name: 'PricingCard',
  description: {
    en: 'Card of one plan: name, price, list of features and buttons',
    ru: 'Карточка одного тарифа: название, цена, список возможностей и кнопки'
  },
  possibilities: {
    en: [
      'plan name, badge and description',
      'price with old price and billing period',
      'included and missing features',
      'highlighted plan',
      'slots',
      'skeleton state'
    ],
    ru: [
      'название тарифа, метка и описание',
      'цена со старой ценой и периодом оплаты',
      'входящие и отсутствующие возможности',
      'выделенный тариф',
      'слоты',
      'состояние скелетона'
    ]
  },
  render: `
    <DesignComponent v-bind="args" label="Pro" badge="Popular" :price="12" currency="USD" period="/ month" :features="['10 projects', { label: 'Support', included: false }]" :actions-list="[{ label: 'Choose', value: 'pro' }]"/>
  `,
  play: `
await expect(canvasElement.querySelector('.design-component__label')).toHaveTextContent('Pro')
await expect(canvasElement.querySelectorAll('.design-component__item').length).toBe(2)
await expect(canvasElement.querySelector('.design-component__actions')).toHaveTextContent('Choose')
  `,
  import: [],
  stories: [
    {
      id: 'PricingCardFeatures',
      name: {
        en: 'Features',
        ru: 'Возможности'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent label="Start" :features="['1 project', { label: 'Support', included: false }]"/>
</div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component__item')
await expect(items[0]).not.toHaveClass('design-component__item--excluded')
await expect(items[1]).toHaveClass('design-component__item--excluded')
await expect(items[1].querySelector('.design-component__status')).toHaveTextContent('Not included:')
      `
    },
    {
      id: 'PricingCardSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent label="Business" :features="['Everything']">
  <template #price>On request</template>
  <template #feature="{ label }">{{ label }} and more</template>
  <template #default>Billed yearly</template>
</DesignComponent>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__price')).toHaveTextContent('On request')
await expect(canvasElement.querySelector('.design-component__text')).toHaveTextContent('Everything and more')
await expect(canvasElement.querySelector('.design-component__extra')).toHaveTextContent('Billed yearly')
      `
    },
    {
      id: 'PricingCardTestStates',
      name: {
        en: 'Test: Featured, alignment and own texts',
        ru: 'Тест: выделение, выравнивание и свои тексты'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent featured align="center" tag-header="h2" label="Pro" text-not-included="No" icon-included="home" icon-excluded="close" :features="[{ label: 'Support', included: false }]"/>
</div>
      `,
      play: `
const card = canvasElement.querySelector('.design-component')
await expect(card).toHaveClass('design-component--featured')
await expect(card).toHaveClass('design-component--align--center')
await expect(canvasElement.querySelector('h2')).toHaveTextContent('Pro')
await expect(canvasElement.querySelector('.design-component__status')).toHaveTextContent('No:')
await expect(canvasElement.querySelector('.design-component__price')).toBeNull()
      `
    },
    {
      id: 'PricingCardTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
<div class="wiki-storybook-flex-column">
  <DesignSkeleton :active="true">
    <div data-testid="skeleton"><DesignComponent label="Pro" :price="12" currency="USD" :features="['One']" is-skeleton/></div>
  </DesignSkeleton>
  <div data-testid="ready"><DesignComponent label="Pro" :price="12" currency="USD" :features="['One']"/></div>
</div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'PricingCard'} type={'pricingCard'}/>

<StorybookDescriptions componentName={'PricingCard'} type={'features'}/>
<Canvas of={Component.PricingCardFeatures}/>

<StorybookDescriptions componentName={'PricingCard'} type={'slots'}/>
<Canvas of={Component.PricingCardSlots}/>
    `
  },
  ai: {
    description: 'Card of one pricing plan with name, badge, price and period, features list and actions'
  }
}

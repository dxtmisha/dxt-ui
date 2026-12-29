import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Price component properties
 *
 * Описания свойств компонента Price
 */
export const wikiDescriptionsPrice: StorybookComponentsDescriptionItem = {
  name: 'Price',
  description: {
    en: 'Price with the old price and the discount calculated from them',
    ru: 'Цена со старой ценой и вычисленной по ним скидкой'
  },
  possibilities: {
    en: [
      'current and old price in one currency',
      'discount in percent calculated automatically',
      'prefix and suffix texts',
      'vertical layout',
      'slot for every part',
      'skeleton state'
    ],
    ru: [
      'текущая и старая цена в одной валюте',
      'автоматический расчёт скидки в процентах',
      'тексты до и после цены',
      'вертикальное расположение',
      'слот для каждой части',
      'состояние скелетона'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :value="750" :value-old="1000" currency="USD" language="en-US"/>
  `,
  play: `
await expect(canvasElement.querySelector('.design-component__value')).toHaveTextContent('$750.00')
await expect(canvasElement.querySelector('.design-component__discount')).toHaveTextContent('-25%')
  `,
  import: [
  ],
  stories: [
    {
      id: 'PriceSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignComponent :value="750" :value-old="1000" currency="USD" language="en-US">
    <template #discount="{ discount }">save {{ discount }}%</template>
  </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__discount')).toHaveTextContent('save 25%')
      `
    },
    {
      id: 'PriceTestCases',
      name: {
        en: 'Test: Boundaries of the price',
        ru: 'Тест: граничных значений цены'
      },
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignComponent :value="750" language="en-US" data-testid="plain"/>
  <DesignComponent :value="750" :value-old="500" language="en-US" data-testid="raised"/>
  <DesignComponent :value="750" :value-old="750" language="en-US" data-testid="equal"/>
  <DesignComponent :value="0" :value-old="100" currency="USD" language="en-US" data-testid="free"/>
  <DesignComponent :value="750" :value-old="1000" discount-hide language="en-US" data-testid="hidden"/>
  <DesignComponent :value="10" prefix="from" suffix="/ month" vertical language="en-US" data-testid="texts"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const part = (id: string, name: string) => canvas.getByTestId(id).querySelector('.design-component__' + name)
await expect(part('plain', 'old')).toBeNull()
await expect(part('raised', 'old')).toBeNull()
await expect(part('raised', 'discount')).toBeNull()
await expect(part('equal', 'old')).toBeNull()
await expect(part('free', 'discount')).toHaveTextContent('-100%')
await expect(part('hidden', 'discount')).toBeNull()
await expect(part('texts', 'prefix')).toHaveTextContent('from')
await expect(part('texts', 'suffix')).toHaveTextContent('/ month')
      `
    },
    {
      id: 'PriceTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignSkeleton :active="true">
    <div data-testid="skeleton"><DesignComponent :value="750" :value-old="1000" currency="USD" language="en-US" is-skeleton/></div>
  </DesignSkeleton>
  <div data-testid="ready"><DesignComponent :value="750" :value-old="1000" currency="USD" language="en-US"/></div>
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
<StorybookDescriptions componentName={'Price'} type={'price'}/>

<StorybookDescriptions componentName={'Price'} type={'slots'}/>
<Canvas of={Component.PriceSlots}/>
    `
  },
  ai: {
    description: 'Price with the old price and the discount calculated from them'
  }
}

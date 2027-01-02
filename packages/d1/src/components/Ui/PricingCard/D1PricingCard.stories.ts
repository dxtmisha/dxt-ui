import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1PricingCard from './D1PricingCard.vue'
import { PricingCardWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/PricingCard',
  component: D1PricingCard,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: PricingCardWikiStorybook.getDescription()
      }
    }
  },
  argTypes: PricingCardWikiStorybook.getWiki(),
  args: PricingCardWikiStorybook.getValues()
} satisfies Meta<typeof D1PricingCard>

export default meta

type Story = StoryObj<typeof meta>

export const PricingCard: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1PricingCard },
    setup: () => ({ args }),
    template: `
      <D1PricingCard v-bind="args" label="Pro" badge="Popular" :price="12" currency="USD" period="/ month" :features="['10 projects', { label: 'Support', included: false }]" :actions-list="[{ label: 'Choose', value: 'pro' }]"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-pricingCard__label')).toHaveTextContent('Pro')
    await expect(canvasElement.querySelectorAll('.d1-pricingCard__item').length).toBe(2)
    await expect(canvasElement.querySelector('.d1-pricingCard__actions')).toHaveTextContent('Choose')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const PricingCardFeatures: Story = {
  name: 'Возможности',
  render: () => ({
    components: { D1PricingCard },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1PricingCard label="Start" :features="['1 project', { label: 'Support', included: false }]"/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-pricingCard__item')
    await expect(items[0]).not.toHaveClass('d1-pricingCard__item--excluded')
    await expect(items[1]).toHaveClass('d1-pricingCard__item--excluded')
    await expect(items[1].querySelector('.d1-pricingCard__status')).toHaveTextContent('Not included:')
  }
}
export const PricingCardSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1PricingCard },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1PricingCard label="Business" :features="['Everything']">
  <template #price>On request</template>
  <template #feature="{ label }">{{ label }} and more</template>
  <template #default>Billed yearly</template>
</D1PricingCard>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-pricingCard__price')).toHaveTextContent('On request')
    await expect(canvasElement.querySelector('.d1-pricingCard__text')).toHaveTextContent('Everything and more')
    await expect(canvasElement.querySelector('.d1-pricingCard__extra')).toHaveTextContent('Billed yearly')
  }
}
export const PricingCardTestStates: Story = {
  name: 'Тест: выделение, выравнивание и свои тексты',
  render: () => ({
    components: { D1PricingCard },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1PricingCard featured align="center" tag-header="h2" label="Pro" text-not-included="No" icon-included="home" icon-excluded="close" :features="[{ label: 'Support', included: false }]"/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.d1-pricingCard')
    await expect(card).toHaveClass('d1-pricingCard--featured')
    await expect(card).toHaveClass('d1-pricingCard--align--center')
    await expect(canvasElement.querySelector('h2')).toHaveTextContent('Pro')
    await expect(canvasElement.querySelector('.d1-pricingCard__status')).toHaveTextContent('No:')
    await expect(canvasElement.querySelector('.d1-pricingCard__price')).toBeNull()
  }
}
export const PricingCardTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1PricingCard, D1Skeleton },
    template: `
        
<div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1PricingCard label="Pro" :price="12" currency="USD" :features="['One']" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1PricingCard label="Pro" :price="12" currency="USD" :features="['One']"/></div>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка

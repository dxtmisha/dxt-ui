import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1FeatureCard from './D1FeatureCard.vue'
import { FeatureCardWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/FeatureCard',
  component: D1FeatureCard,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FeatureCardWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FeatureCardWikiStorybook.getWiki(),
  args: FeatureCardWikiStorybook.getValues()
} satisfies Meta<typeof D1FeatureCard>

export default meta

type Story = StoryObj<typeof meta>

export const FeatureCard: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FeatureCard },
    setup: () => ({ args }),
    template: `
      <D1FeatureCard v-bind="args" icon="home" label="Fast delivery" description="We deliver within one day."/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-featureCard__label')).toHaveTextContent('Fast delivery')
    await expect(canvasElement.querySelector('article')).toHaveAttribute('aria-labelledby')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FeatureCardLink: Story = {
  name: 'Ссылка',
  render: () => ({
    components: { D1FeatureCard },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1FeatureCard icon="home" label="Delivery" href="#delivery" :actions-list="[{ label: 'Details', value: 'details' }]"/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-featureCard__link')).toHaveAttribute('href', '#delivery')
    await expect(canvasElement.querySelector('.d1-featureCard')).toHaveClass('d1-featureCard--link')
  }
}
export const FeatureCardSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1FeatureCard },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1FeatureCard>
  <template #media>★</template>
  <template #label>Own title</template>
  <template #description>Own description</template>
  <template #default>Extra text</template>
</D1FeatureCard>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-featureCard__media')).toHaveTextContent('★')
    await expect(canvasElement.querySelector('.d1-featureCard__label')).toHaveTextContent('Own title')
    await expect(canvasElement.querySelector('.d1-featureCard__extra')).toHaveTextContent('Extra text')
  }
}
export const FeatureCardTestLayout: Story = {
  name: 'Тест: раскладка, теги и пустые части',
  render: () => ({
    components: { D1FeatureCard },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1FeatureCard horizontal align="center" tag="div" tag-header="h2" label="Title"/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.d1-featureCard')
    await expect(card).toHaveClass('d1-featureCard--horizontal')
    await expect(card).toHaveClass('d1-featureCard--align--center')
    await expect(card).not.toHaveAttribute('aria-labelledby')
    await expect(canvasElement.querySelector('h2')).toHaveTextContent('Title')
    await expect(canvasElement.querySelector('.d1-featureCard__media')).toBeNull()
  }
}
export const FeatureCardTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1FeatureCard, D1Skeleton },
    template: `
        
<div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1FeatureCard label="Title" icon="home" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1FeatureCard label="Title" icon="home"/></div>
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

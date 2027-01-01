import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ProductCard from './D1ProductCard.vue'
import { ProductCardWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import { image1, image2 } from '@dxtmisha/wiki/media'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ProductCard',
  component: D1ProductCard,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ProductCardWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ProductCardWikiStorybook.getWiki(),
  args: ProductCardWikiStorybook.getValues()
} satisfies Meta<typeof D1ProductCard>

export default meta

type Story = StoryObj<typeof meta>

export const ProductCard: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ProductCard },
    setup: () => ({ args }),
    template: `
      <div style="max-width: 320px;">
      <D1ProductCard v-bind="args" :actions-secondary="undefined" image="https://picsum.photos/800/600?random=1" :badges="['New']" brand="Acme" label="Wireless headphones" description="Noise cancelling" :rating="4.5" :rating-count="128" :price="75" :price-old="100" currency="USD" stock="In stock" :actions-list="[{ label: 'Buy', value: 'buy' }]"/>
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-productCard__title')).toHaveTextContent('Wireless headphones')
    await expect(canvasElement.querySelector('.d1-productCard__actions')).toHaveTextContent('Buy')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ProductCardSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1ProductCard },
    setup() {
      return { image1, image2 }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1ProductCard label="Lamp" :price="30" currency="USD">
    <template #header>Editor choice</template>
    <template #pricePrefix>from</template>
    <template #footer>Free delivery</template>
  </D1ProductCard>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-productCard__header')).toHaveTextContent('Editor choice')
    await expect(canvasElement.querySelector('.d1-productCard__footer')).toHaveTextContent('Free delivery')
  }
}
export const ProductCardTestCases: Story = {
  name: 'Тест: состояний, ссылки и событий',
  render: () => ({
    components: { D1ProductCard },
    setup() {
      const log = ref('')
      const onActions = () => {
        log.value = 'actions'
      }
      const onMediaActions = () => {
        log.value = 'media'
      }
      return { log, onActions, onMediaActions, image1 }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <div class="wiki-storybook-flex-column">
    <D1ProductCard label="Plain" data-testid="plain"/>
    <D1ProductCard label="Linked" href="#product" stretched horizontal :image="image1" data-testid="link"/>
    <D1ProductCard label="Gone" unavailable data-testid="gone"/>
    <D1ProductCard label="Buying" :actions-list="[{ label: 'Buy', value: 'buy' }]" :media-actions-list="[{ label: 'Like', value: 'like' }]" @actions="onActions" @mediaActions="onMediaActions" data-testid="events"/>
    <div class="wiki-storybook-card" data-testid="log">{{ log }}</div>
  </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('plain').querySelector('.d1-productCard__media')).toBeNull()
    await expect(canvas.getByRole('link', { name: 'Linked' })).toHaveAttribute('href', '#product')
    await expect(canvas.getByTestId('link')).toHaveClass('d1-productCard--stretched', 'd1-productCard--horizontal')
    await expect(canvas.getByTestId('gone')).toHaveClass('d1-productCard--unavailable')
    await userEvent.click(canvas.getByRole('button', { name: 'Buy' }))
    await expect(canvas.getByTestId('log')).toHaveTextContent('actions')
    await userEvent.click(canvas.getByRole('button', { name: 'Like' }))
    await expect(canvas.getByTestId('log')).toHaveTextContent('media')
  }
}
export const ProductCardTestSchema: Story = {
  name: 'Тест: микроразметка schema.org и изображение',
  render: () => ({
    components: { D1ProductCard },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1ProductCard label="Chair" image="/chair.png" :price="75" currency="USD" :rating="4" :rating-count="7" schema data-testid="schema"/>
  <D1ProductCard label="Chair" :price="75" currency="USD" data-testid="plain"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvas.getByTestId('schema')
    await expect(card).toHaveAttribute('itemtype', 'https://schema.org/Product')
    await expect(card.querySelector('[itemprop="price"]')).toHaveAttribute('content', '75')
    await expect(card.querySelector('img')).toHaveAttribute('alt', 'Chair')
    await expect(canvas.getByTestId('plain').querySelector('[itemprop]')).toBeNull()
  }
}
export const ProductCardTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1ProductCard, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1ProductCard label="Chair" :price="75" currency="USD" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1ProductCard label="Chair" :price="75" currency="USD"/></div>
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

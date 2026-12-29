import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ProductCard component properties
 *
 * Описания свойств компонента ProductCard
 */
export const wikiDescriptionsProductCard: StorybookComponentsDescriptionItem = {
  name: 'ProductCard',
  description: {
    en: 'Product card assembled from media, rating, price and buttons, with a slot for every part',
    ru: 'Карточка товара из медиа, рейтинга, цены и кнопок со слотом для каждой части'
  },
  possibilities: {
    en: [
      'image or carousel with badges and buttons',
      'brand, title, description and availability',
      'rating and price with discount',
      'footer buttons and own footer',
      'vertical and horizontal layout',
      'title link, stretched to the whole card if needed',
      'unavailable and skeleton states'
    ],
    ru: [
      'изображение или карусель с бейджами и кнопками',
      'бренд, название, описание и наличие',
      'рейтинг и цена со скидкой',
      'кнопки в подвале и свой подвал',
      'вертикальная и горизонтальная раскладка',
      'ссылка в названии, при необходимости на всю карточку',
      'состояния «недоступен» и скелетон'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :image="image1" :badges="['New']" brand="Acme" label="Wireless headphones" description="Noise cancelling" :rating="4.5" :rating-count="128" :price="75" :price-old="100" currency="USD" stock="In stock" :actions-list="[{ label: 'Buy', value: 'buy' }]"/>
  `,
  play: `
await expect(canvasElement.querySelector('.design-component__title')).toHaveTextContent('Wireless headphones')
await expect(canvasElement.querySelector('.design-component__actions')).toHaveTextContent('Buy')
  `,
  import: [
    'import { ref } from \'vue\'',
    'import { image1, image2 } from \'@dxtmisha/wiki/media\''
  ],
  stories: [
    {
      id: 'ProductCardSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      setup: `
      return { image1, image2 }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignComponent label="Lamp" :price="30" currency="USD">
    <template #header>Editor choice</template>
    <template #pricePrefix>from</template>
    <template #footer>Free delivery</template>
  </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__header')).toHaveTextContent('Editor choice')
await expect(canvasElement.querySelector('.design-component__footer')).toHaveTextContent('Free delivery')
      `
    },
    {
      id: 'ProductCardTestCases',
      name: {
        en: 'Test: States, link and events',
        ru: 'Тест: состояний, ссылки и событий'
      },
      setup: `
      const log = ref('')
      const onActions = () => {
        log.value = 'actions'
      }
      const onMediaActions = () => {
        log.value = 'media'
      }
      return { log, onActions, onMediaActions, image1 }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
  <div class="wiki-storybook-flex-column">
    <DesignComponent label="Plain" data-testid="plain"/>
    <DesignComponent label="Linked" href="#product" stretched horizontal :image="image1" data-testid="link"/>
    <DesignComponent label="Gone" unavailable data-testid="gone"/>
    <DesignComponent label="Buying" :actions-list="[{ label: 'Buy', value: 'buy' }]" :media-actions-list="[{ label: 'Like', value: 'like' }]" @actions="onActions" @mediaActions="onMediaActions" data-testid="events"/>
    <div class="wiki-storybook-card" data-testid="log">{{ log }}</div>
  </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('plain').querySelector('.design-component__media')).toBeNull()
await expect(canvas.getByRole('link', { name: 'Linked' })).toHaveAttribute('href', '#product')
await expect(canvas.getByTestId('link')).toHaveClass('design-component--stretched', 'design-component--horizontal')
await expect(canvas.getByTestId('gone')).toHaveClass('design-component--unavailable')
await userEvent.click(canvas.getByRole('button', { name: 'Buy' }))
await expect(canvas.getByTestId('log')).toHaveTextContent('actions')
await userEvent.click(canvas.getByRole('button', { name: 'Like' }))
await expect(canvas.getByTestId('log')).toHaveTextContent('media')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ProductCard'} type={'productCard'}/>

<StorybookDescriptions componentName={'ProductCard'} type={'slots'}/>
<Canvas of={Component.ProductCardSlots}/>
    `
  },
  ai: {
    description: 'Product card assembled from media, rating, price and buttons, with a slot for every part'
  }
}

import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CardMedia component properties
 *
 * Описания свойств компонента CardMedia
 */
export const wikiDescriptionsCardMedia: StorybookComponentsDescriptionItem = {
  name: 'CardMedia',
  description: {
    en: 'Media area of a card: image or carousel with badges, buttons and an overlay',
    ru: 'Медиаобласть карточки: изображение или карусель с бейджами, кнопками и наложением'
  },
  possibilities: {
    en: [
      'single image or carousel',
      'badges in one corner',
      'buttons in the other corner',
      'overlay over the bottom',
      'aspect ratio set by the design',
      'skeleton state'
    ],
    ru: [
      'одно изображение или карусель',
      'бейджи в одном углу',
      'кнопки в другом углу',
      'наложение у нижнего края',
      'соотношение сторон задаётся дизайном',
      'состояние скелетона'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :image="image1" :badges="['New']" :actions-list="[{ icon: 'favorite', value: 'favorite' }]"/>
  `,
  play: `
await expect(canvasElement.querySelector('.design-component__badges')).toHaveTextContent('New')
await expect(canvasElement.querySelector('.design-component__actions')).toBeInTheDocument()
  `,
  import: [
    'import { image1, image2 } from \'@dxtmisha/wiki/media\''
  ],
  stories: [
    {
      id: 'CardMediaSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      setup: `
      return { image1, image2 }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignComponent>
    <div>Own media</div>
    <template #overlay>Video 0:42</template>
  </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__body')).toHaveTextContent('Own media')
await expect(canvasElement.querySelector('.design-component__overlay')).toHaveTextContent('Video 0:42')
      `
    },
    {
      id: 'CardMediaTestCases',
      name: {
        en: 'Test: Carousel and empty media',
        ru: 'Тест: карусели и пустой области'
      },
      setup: `
      return { image1, image2 }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignComponent :carousel-attrs="{ list: [{ value: 'one', image: image1 }, { value: 'two', image: image2 }], selected: 'one' }" data-testid="carousel"/>
  <DesignComponent data-testid="empty"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('carousel').querySelector('.design-component__body')).toBeInTheDocument()
await expect(canvas.getByTestId('empty').children).toHaveLength(0)
      `
    },
    {
      id: 'CardMediaTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignSkeleton :active="true">
    <div data-testid="skeleton"><DesignComponent :image="{ value: 'star' }" :badges="['New']" is-skeleton/></div>
  </DesignSkeleton>
  <div data-testid="ready"><DesignComponent :image="{ value: 'star' }" :badges="['New']"/></div>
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
<StorybookDescriptions componentName={'CardMedia'} type={'cardMedia'}/>

<StorybookDescriptions componentName={'CardMedia'} type={'slots'}/>
<Canvas of={Component.CardMediaSlots}/>
    `
  },
  ai: {
    description: 'Media area of a card: image or carousel with badges, buttons and an overlay'
  }
}

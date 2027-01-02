import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for FeatureCard component properties
 *
 * Описания свойств компонента FeatureCard
 */
export const wikiDescriptionsFeatureCard: StorybookComponentsDescriptionItem = {
  name: 'FeatureCard',
  description: {
    en: 'Card of one advantage: icon or illustration, title, description and buttons',
    ru: 'Карточка одного преимущества: иконка или иллюстрация, заголовок, описание и кнопки'
  },
  possibilities: {
    en: [
      'icon or illustration',
      'title as a link stretched to the card',
      'description and buttons',
      'horizontal layout and alignment',
      'slots',
      'skeleton state'
    ],
    ru: [
      'иконка или иллюстрация',
      'заголовок-ссылка на всю карточку',
      'описание и кнопки',
      'горизонтальная раскладка и выравнивание',
      'слоты',
      'состояние скелетона'
    ]
  },
  render: `
    <DesignComponent v-bind="args" icon="home" label="Fast delivery" description="We deliver within one day."/>
  `,
  play: `
await expect(canvasElement.querySelector('.design-component__label')).toHaveTextContent('Fast delivery')
await expect(canvasElement.querySelector('article')).toHaveAttribute('aria-labelledby')
  `,
  import: [],
  stories: [
    {
      id: 'FeatureCardLink',
      name: {
        en: 'Link',
        ru: 'Ссылка'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent icon="home" label="Delivery" href="#delivery" :actions-list="[{ label: 'Details', value: 'details' }]"/>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__link')).toHaveAttribute('href', '#delivery')
await expect(canvasElement.querySelector('.design-component')).toHaveClass('design-component--link')
      `
    },
    {
      id: 'FeatureCardSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent>
  <template #media>★</template>
  <template #label>Own title</template>
  <template #description>Own description</template>
  <template #default>Extra text</template>
</DesignComponent>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__media')).toHaveTextContent('★')
await expect(canvasElement.querySelector('.design-component__label')).toHaveTextContent('Own title')
await expect(canvasElement.querySelector('.design-component__extra')).toHaveTextContent('Extra text')
      `
    },
    {
      id: 'FeatureCardTestLayout',
      name: {
        en: 'Test: Layout, tags and empty parts',
        ru: 'Тест: раскладка, теги и пустые части'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent horizontal align="center" tag="div" tag-header="h2" label="Title"/>
</div>
      `,
      play: `
const card = canvasElement.querySelector('.design-component')
await expect(card).toHaveClass('design-component--horizontal')
await expect(card).toHaveClass('design-component--align--center')
await expect(card).not.toHaveAttribute('aria-labelledby')
await expect(canvasElement.querySelector('h2')).toHaveTextContent('Title')
await expect(canvasElement.querySelector('.design-component__media')).toBeNull()
      `
    },
    {
      id: 'FeatureCardTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
<div class="wiki-storybook-flex-column">
  <DesignSkeleton :active="true">
    <div data-testid="skeleton"><DesignComponent label="Title" icon="home" is-skeleton/></div>
  </DesignSkeleton>
  <div data-testid="ready"><DesignComponent label="Title" icon="home"/></div>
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
<StorybookDescriptions componentName={'FeatureCard'} type={'featureCard'}/>

<StorybookDescriptions componentName={'FeatureCard'} type={'link'}/>
<Canvas of={Component.FeatureCardLink}/>

<StorybookDescriptions componentName={'FeatureCard'} type={'slots'}/>
<Canvas of={Component.FeatureCardSlots}/>
    `
  },
  ai: {
    description: 'Card of one advantage with an icon or image, a title (link with href/to), a description and actions'
  }
}

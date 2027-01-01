import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ArticleCard component properties
 *
 * Описания свойств компонента ArticleCard
 */
export const wikiDescriptionsArticleCard: StorybookComponentsDescriptionItem = {
  name: 'ArticleCard',
  description: {
    en: 'News card with media, category, linked title, announcement and metadata',
    ru: 'Карточка новости с медиа, рубрикой, заголовком-ссылкой, анонсом и метаданными'
  },
  possibilities: {
    en: [
      'image or carousel with badges',
      'category above the title',
      'whole card as a link',
      'author, date, reading time and views',
      'actions and footer',
      'Schema.org microdata',
      'skeleton state'
    ],
    ru: [
      'изображение или карусель со значками',
      'рубрика над заголовком',
      'вся карточка как ссылка',
      'автор, дата, время чтения и просмотры',
      'действия и подвал',
      'микроразметка Schema.org',
      'состояние скелетона'
    ]
  },
  render: `
<DesignComponent v-bind="args" rubric="World" label="City opens a new bridge" href="#bridge" description="The crossing shortens the way to the centre by twenty minutes." author="Anna Lee" date="2026-12-31" :reading-time="5" :views="1200"/>
      `,
  play: `
await expect(canvasElement.querySelector('.design-component__title a')).toHaveAttribute('href', '#bridge')
await expect(canvasElement.querySelector('.design-component__rubric')).toHaveTextContent('World')
      `,
  import: [

  ],
  stories: [
    {
      id: 'ArticleCardSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent label="Title">
  <template #rubric>Own category</template>
  <template #footer>Updated an hour ago</template>
</DesignComponent>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__rubric')).toHaveTextContent('Own category')
await expect(canvasElement.querySelector('.design-component__footer')).toHaveTextContent('Updated an hour ago')
      `
    },
    {
      id: 'ArticleCardLayout',
      name: {
        en: 'Layouts',
        ru: 'Раскладки'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent horizontal stretched label="Horizontal card" href="#one"/>
<DesignComponent featured label="Featured card"/>
</div>
      `,
      play: `
const cards = canvasElement.querySelectorAll('.design-component')
await expect(cards[0]).toHaveClass('design-component--horizontal')
await expect(cards[0]).toHaveClass('design-component--stretched')
await expect(cards[1]).toHaveClass('design-component--featured')
      `
    },
    {
      id: 'ArticleCardTestEmpty',
      name: {
        en: 'Test: Empty parts and microdata',
        ru: 'Тест: пустые части и микроразметка'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent data-testid="empty" label="Only a title"/>
<DesignComponent data-testid="schema" label="Marked up" date="2026-12-31" schema/>
</div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('empty').querySelector('.design-component__rubric')).toBeNull()
await expect(canvas.getByTestId('empty').querySelector('[itemprop]')).toBeNull()
await expect(canvas.getByTestId('schema')).toHaveAttribute('itemtype', 'https://schema.org/Article')
      `
    },
    {
      id: 'ArticleCardTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton"><DesignComponent label="Title" rubric="World" date="2026-12-31" is-skeleton/></div>
          </DesignSkeleton>
          <div data-testid="ready"><DesignComponent label="Title" rubric="World" date="2026-12-31"/></div>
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
<StorybookDescriptions componentName={'ArticleCard'} type={'articleCard'}/>

<StorybookDescriptions componentName={'ArticleCard'} type={'slots'}/>
<Canvas of={Component.ArticleCardSlots}/>

<StorybookDescriptions componentName={'ArticleCard'} type={'layout'}/>
<Canvas of={Component.ArticleCardLayout}/>
    `
  },
  ai: {
    description: 'News card with media, category, linked title, announcement and metadata'
  }
}

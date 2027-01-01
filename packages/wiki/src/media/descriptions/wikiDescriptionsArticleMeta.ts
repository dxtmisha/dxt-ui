import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ArticleMeta component properties
 *
 * Описания свойств компонента ArticleMeta
 */
export const wikiDescriptionsArticleMeta: StorybookComponentsDescriptionItem = {
  name: 'ArticleMeta',
  description: {
    en: 'Author, publication date, reading time and views of an article',
    ru: 'Автор, дата публикации, время чтения и просмотры статьи'
  },
  possibilities: {
    en: [
      'author with photo and link',
      'publication date',
      'reading time',
      'localized number of views',
      'skeleton state'
    ],
    ru: [
      'автор с фото и ссылкой',
      'дата публикации',
      'время чтения',
      'локализованное число просмотров',
      'состояние скелетона'
    ]
  },
  render: `
<DesignComponent v-bind="args" author="Anna Lee" author-href="#anna" date="2026-12-31" :reading-time="5" :views="1200" language="en-US"/>
      `,
  play: `
await expect(canvasElement.querySelector('.design-component__author')).toHaveAttribute('href', '#anna')
await expect(canvasElement.querySelector('.design-component__readingTime')).toHaveTextContent('5 min read')
await expect(canvasElement.querySelector('.design-component__views')).toHaveTextContent('Views: 1,200')
      `,
  import: [

  ],
  stories: [
    {
      id: 'ArticleMetaSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent author="Anna Lee">
  <template #author>Editorial team</template>
  <template #default><span data-testid="extra">Updated</span></template>
</DesignComponent>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component')).toHaveTextContent('Editorial team')
await expect(within(canvasElement).getByTestId('extra')).toBeInTheDocument()
      `
    },
    {
      id: 'ArticleMetaTestValues',
      name: {
        en: 'Test: Empty and zero values',
        ru: 'Тест: пустые и нулевые значения'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent data-testid="empty"/>
<DesignComponent data-testid="zero" :views="0" author="Anna" author-href="javascript:void(0)"/>
</div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('empty')).toBeEmptyDOMElement()
await expect(canvas.getByTestId('zero')).toHaveTextContent('Views: 0')
await expect(canvas.getByTestId('zero').querySelector('a')).toBeNull()
      `
    },
    {
      id: 'ArticleMetaTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton"><DesignComponent author="Anna" :reading-time="5" is-skeleton/></div>
          </DesignSkeleton>
          <div data-testid="ready"><DesignComponent author="Anna" :reading-time="5"/></div>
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
<StorybookDescriptions componentName={'ArticleMeta'} type={'articleMeta'}/>

<StorybookDescriptions componentName={'ArticleMeta'} type={'slots'}/>
<Canvas of={Component.ArticleMetaSlots}/>
    `
  },
  ai: {
    description: 'Author, publication date, reading time and views of an article'
  }
}

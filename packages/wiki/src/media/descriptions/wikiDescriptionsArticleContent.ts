import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ArticleContent component properties
 *
 * Описания свойств компонента ArticleContent
 */
export const wikiDescriptionsArticleContent: StorybookComponentsDescriptionItem = {
  name: 'ArticleContent',
  description: {
    en: 'Typography of the article body for HTML from a CMS or slot content',
    ru: 'Типографика тела статьи для HTML из CMS или содержимого слота'
  },
  possibilities: {
    en: [
      'readable typography of headings, lists, quotes, tables and code',
      'HTML from a CMS',
      'removal of scripts and handlers',
      'own sanitizer',
      'slot content',
      'skeleton state'
    ],
    ru: [
      'читаемая типографика заголовков, списков, цитат, таблиц и кода',
      'HTML из CMS',
      'удаление скриптов и обработчиков',
      'свой санитайзер',
      'содержимое слота',
      'состояние скелетона'
    ]
  },
  render: `
<DesignComponent v-bind="args" html="<h2>Why it matters</h2><p>It shortens the way to the centre.</p>"/>
      `,
  play: `
await expect(canvasElement.querySelector('.design-component h2')).toHaveTextContent('Why it matters')
      `,
  import: [

  ],
  stories: [
    {
      id: 'ArticleContentSlots',
      name: {
        en: 'Slot content',
        ru: 'Содержимое слота'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent tag="section"><h2>Slot title</h2><p>Text of the slot.</p></DesignComponent>
</div>
      `,
      play: `
const component = canvasElement.querySelector('.design-component')
await expect(component?.tagName).toBe('SECTION')
await expect(component).toHaveTextContent('Text of the slot.')
      `
    },
    {
      id: 'ArticleContentSanitize',
      name: {
        en: 'Cleaning of dangerous markup',
        ru: 'Очистка опасной разметки'
      },
      setup: `
const html = '<p>Safe text</p><a href="javascript:void(0)" onclick="void 0">link</a>'
return { html }
      `,
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent :html="html"/>
</div>
      `,
      play: `
const link = canvasElement.querySelector('.design-component a')
await expect(link).not.toHaveAttribute('href')
await expect(link).not.toHaveAttribute('onclick')
      `
    },
    {
      id: 'ArticleContentTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton"><DesignComponent html="<p>Text of the article.</p>" is-skeleton/></div>
          </DesignSkeleton>
          <div data-testid="ready"><DesignComponent html="<p>Text of the article.</p>"/></div>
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
<StorybookDescriptions componentName={'ArticleContent'} type={'articleContent'}/>

<StorybookDescriptions componentName={'ArticleContent'} type={'slots'}/>
<Canvas of={Component.ArticleContentSlots}/>

<StorybookDescriptions componentName={'ArticleContent'} type={'sanitizeHtml'}/>
<Canvas of={Component.ArticleContentSanitize}/>
    `
  },
  ai: {
    description: 'Typography of the article body for HTML from a CMS or slot content'
  }
}

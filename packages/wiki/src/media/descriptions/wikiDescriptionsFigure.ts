import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Figure component properties
 *
 * Описания свойств компонента Figure
 */
export const wikiDescriptionsFigure: StorybookComponentsDescriptionItem = {
  name: 'Figure',
  description: {
    en: 'Media with a caption and a source',
    ru: 'Медиа с подписью и источником'
  },
  possibilities: {
    en: [
      'image with a text alternative',
      'caption',
      'source with a link',
      'any media in the slot',
      'skeleton state'
    ],
    ru: [
      'изображение с текстовой альтернативой',
      'подпись',
      'источник со ссылкой',
      'любое медиа в слоте',
      'состояние скелетона'
    ]
  },
  render: `
<DesignComponent v-bind="args" image="https://picsum.photos/id/15/800/500" caption="The new bridge" source="Reuters" source-href="#source"/>
      `,
  play: `
await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Source: Reuters')
await expect(canvasElement.querySelector('.design-component__source a')).toHaveAttribute('href', '#source')
      `,
  import: [
  ],
  stories: [
    {
      id: 'FigureSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent>
  <template #default><div data-testid="media">Chart</div></template>
  <template #caption>Own caption</template>
</DesignComponent>
</div>
      `,
      play: `
await expect(within(canvasElement).getByTestId('media')).toBeInTheDocument()
await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Own caption')
      `
    },
    {
      id: 'FigureTestEmpty',
      name: {
        en: 'Test: Without caption and with a dangerous address',
        ru: 'Тест: без подписи и с опасным адресом'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent data-testid="empty"/>
<DesignComponent data-testid="source" source="Agency" source-href="javascript:void(0)"/>
</div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('empty').querySelector('figcaption')).toBeNull()
await expect(canvas.getByTestId('source').querySelector('a')).toBeNull()
      `
    },
    {
      id: 'FigureTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton"><DesignComponent caption="Caption" is-skeleton/></div>
          </DesignSkeleton>
          <div data-testid="ready"><DesignComponent caption="Caption"/></div>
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
<StorybookDescriptions componentName={'Figure'} type={'figure'}/>

<StorybookDescriptions componentName={'Figure'} type={'slots'}/>
<Canvas of={Component.FigureSlots}/>
    `
  },
  ai: {
    description: 'Media with a caption and a source'
  }
}

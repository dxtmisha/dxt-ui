import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Quote component properties
 *
 * Описания свойств компонента Quote
 */
export const wikiDescriptionsQuote: StorybookComponentsDescriptionItem = {
  name: 'Quote',
  description: {
    en: 'Quotation with its author, role and photo',
    ru: 'Цитата с автором, его ролью и фото'
  },
  possibilities: {
    en: [
      'semantic blockquote',
      'author, role and photo',
      'address of the quoted material',
      'slots',
      'skeleton state'
    ],
    ru: [
      'семантический blockquote',
      'автор, роль и фото',
      'адрес цитируемого материала',
      'слоты',
      'состояние скелетона'
    ]
  },
  render: `
<DesignComponent v-bind="args" text="We waited for this bridge for ten years." author="Anna Lee" role="Resident" cite="#interview"/>
      `,
  play: `
await expect(canvasElement.querySelector('blockquote')).toHaveAttribute('cite', '#interview')
await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Anna Lee')
      `,
  import: [

  ],
  stories: [
    {
      id: 'QuoteSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent>
  <template #default><p>Quote from the slot.</p></template>
  <template #author>Press service</template>
</DesignComponent>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('blockquote')).toHaveTextContent('Quote from the slot.')
await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Press service')
      `
    },
    {
      id: 'QuoteTestEmpty',
      name: {
        en: 'Test: Without an author',
        ru: 'Тест: без автора'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent text="Words" cite="javascript:void(0)"/>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('figcaption')).toBeNull()
await expect(canvasElement.querySelector('blockquote')).not.toHaveAttribute('cite')
      `
    },
    {
      id: 'QuoteTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton"><DesignComponent text="Words" author="Anna" is-skeleton/></div>
          </DesignSkeleton>
          <div data-testid="ready"><DesignComponent text="Words" author="Anna"/></div>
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
<StorybookDescriptions componentName={'Quote'} type={'quote'}/>

<StorybookDescriptions componentName={'Quote'} type={'slots'}/>
<Canvas of={Component.QuoteSlots}/>
    `
  },
  ai: {
    description: 'Quotation with its author, role and photo'
  }
}

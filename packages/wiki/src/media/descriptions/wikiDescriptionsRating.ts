import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Rating component properties
 *
 * Описания свойств компонента Rating
 */
export const wikiDescriptionsRating: StorybookComponentsDescriptionItem = {
  name: 'Rating',
  description: {
    en: 'Read-only rating with stars, numeric value and number of reviews',
    ru: 'Рейтинг только для чтения: звёзды, числовое значение и количество отзывов'
  },
  possibilities: {
    en: [
      'full, half and empty stars',
      'any number of stars',
      'own icons',
      'accessible text of the value',
      'slot for every part',
      'skeleton state'
    ],
    ru: [
      'полные, половинные и пустые звёзды',
      'любое количество звёзд',
      'свои иконки',
      'доступный текст значения',
      'слот для каждой части',
      'состояние скелетона'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :value="4.3" :count="128"/>
  `,
  play: `
await expect(canvasElement.querySelectorAll('.design-component__item')).toHaveLength(5)
await expect(canvasElement.querySelector('.design-component__list')).toHaveAttribute('aria-label', 'Rating 4.3 out of 5')
  `,
  import: [
  ],
  stories: [
    {
      id: 'RatingSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignComponent :value="3" :count="12">
    <template #item="{ state }">{{ state === 'full' ? '●' : '○' }}</template>
    <template #count="{ count }">({{ count }} reviews)</template>
  </DesignComponent>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__count')).toHaveTextContent('(12 reviews)')
await expect(canvasElement.querySelector('.design-component__list')).toHaveTextContent('●●●○○')
      `
    },
    {
      id: 'RatingTestCases',
      name: {
        en: 'Test: Boundaries of the value',
        ru: 'Тест: граничных значений'
      },
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignComponent :value="9" data-testid="over"/>
  <DesignComponent :value="-1" data-testid="under"/>
  <DesignComponent data-testid="empty"/>
  <DesignComponent :value="7" :max="10" data-testid="ten"/>
  <DesignComponent :value="4" value-hide data-testid="hidden"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const part = (id: string, name: string) => canvas.getByTestId(id).querySelector('.design-component__' + name)
await expect(part('over', 'value')).toHaveTextContent('5')
await expect(part('under', 'value')).toHaveTextContent('0')
await expect(part('empty', 'value')).toHaveTextContent('0')
await expect(canvas.getByTestId('ten').querySelectorAll('.design-component__item')).toHaveLength(10)
await expect(part('hidden', 'value')).toBeNull()
      `
    },
    {
      id: 'RatingTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
  <DesignSkeleton :active="true">
    <div data-testid="skeleton"><DesignComponent :value="4.5" :count="10" is-skeleton/></div>
  </DesignSkeleton>
  <div data-testid="ready"><DesignComponent :value="4.5" :count="10"/></div>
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
<StorybookDescriptions componentName={'Rating'} type={'rating'}/>

<StorybookDescriptions componentName={'Rating'} type={'slots'}/>
<Canvas of={Component.RatingSlots}/>
    `
  },
  ai: {
    description: 'Read-only rating with stars, numeric value and number of reviews'
  }
}

import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartStackedSimple component properties
 *
 * Описания свойств компонента ChartStackedSimple
 */
export const wikiDescriptionsChartStackedSimple: StorybookComponentsDescriptionItem = {
  name: 'ChartStackedSimple',
  description: {
    en: 'Lightweight HTML/flex 100% stacked proportional breakdown bar with synchronized interactive legend, adaptive compact mode, empty state, and skeleton loading',
    ru: 'Лёгкая HTML/flex 100% составная полоса долей с интерактивной легендой, адаптивным компактным режимом, пустым состоянием и скелетоном'
  },
  possibilities: {
    en: [
      '100% proportional segmented bar automatically normalizing positive values',
      'interactive hover, focus, and click selection synced between bar segments and legend',
      'size presets (sm, md, lg) and adaptive / container compact modes',
      'empty silhouette track with localized textNoData and zero-duplication isSkeleton support'
    ],
    ru: [
      '100% пропорциональная составная полоса с автоматической нормализацией долей',
      'синхронизированное интерактивное выделение и событие select между полосой и легендой',
      'размеры (sm, md, lg) и адаптивные компактные режимы adaptive / container',
      'пустое состояние с textNoData и встроенная поддержка скелетона isSkeleton'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      aria-label="Storage breakdown"
      :data="args.data ?? [{ label: 'Media', value: 54 }, { label: 'Docs', value: 28 }, { label: 'Other', value: 18 }]"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'figure')
await expect(component?.querySelectorAll('.design-component__segment').length).toBe(3)
  `,
  stories: [
    {
      id: 'ChartStackedSimpleSizesAndOptions',
      name: {
        en: 'Sizes and display options',
        ru: 'Размеры и настройки отображения'
      },
      propsName: ['size', 'showLegend', 'showPercent', 'showValues', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">sm + percent only</div>
            <DesignComponent
              data-testid="stacked-sm"
              aria-label="Small stacked bar"
              size="sm"
              :show-values="false"
              :data="[{ label: 'TypeScript', value: 68 }, { label: 'SCSS', value: 22 }, { label: 'JSON', value: 10 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">lg</div>
            <DesignComponent
              data-testid="stacked-lg"
              aria-label="Large stacked bar"
              size="lg"
              :data="[{ label: 'Done', value: 50 }, { label: 'In Progress', value: 30 }, { label: 'Todo', value: 20 }]"
            />
          </div>
        </div>
      `,
      play: `
const smallElement = canvasElement.querySelector('[data-testid="stacked-sm"]')
const largeElement = canvasElement.querySelector('[data-testid="stacked-lg"]')
await expect(smallElement).toHaveClass('design-component--size--sm')
await expect(largeElement).toHaveClass('design-component--size--lg')
      `
    },
    {
      id: 'ChartStackedSimpleTestInteractionAndEmpty',
      name: {
        en: 'Test: Segment selection, empty state, and skeleton classes',
        ru: 'Тест: Выбор сегмента, пустое состояние и классы скелетона'
      },
      propsName: ['interactive', 'data', 'textNoData', 'isSkeleton'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">interactive</div>
            <DesignComponent
              data-testid="stacked-interactive"
              aria-label="Interactive stacked bar"
              :data="[{ label: 'One', value: 60 }, { label: 'Two', value: 40 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <DesignComponent
              data-testid="stacked-empty"
              aria-label="Empty stacked bar"
              text-no-data="Empty breakdown"
              is-skeleton
              :data="[]"
            />
          </div>
        </div>
      `,
      play: `
const interactiveElement = canvasElement.querySelector('[data-testid="stacked-interactive"]')
const emptyElement = canvasElement.querySelector('[data-testid="stacked-empty"]')
const secondSegment = interactiveElement?.querySelectorAll<HTMLButtonElement>('.design-component__segment')?.[1]
if (secondSegment) {
  await userEvent.click(secondSegment)
  await expect(interactiveElement?.querySelectorAll('.design-component__segment')?.[0]).toHaveClass('design-component--muted')
}
await expect(emptyElement).toHaveClass('design-component--empty')
await expect(emptyElement?.querySelector('.design-component__emptyLabel')?.textContent).toBe('Empty breakdown')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartStackedSimple'} type={'chartStackedSimple'}/>

<StorybookDescriptions componentName={'ChartStackedSimple'} type={'sizesAndOptions'}/>
<Canvas of={Component.ChartStackedSimpleSizesAndOptions}/>
    `,
    events: `
<StorybookDescriptions componentName={'ChartStackedSimple'} type={'event.select'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" aria-label="Breakdown" :data="[{ label: 'Alpha', value: 60 }, { label: 'Beta', value: 40 }]"/>
</div>
    `,
    description: 'Lightweight HTML/flex 100% stacked proportional breakdown bar with synchronized interactive legend, select event, adaptive compact mode, empty state, and skeleton loading.'
  }
}

import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartTreemapSimple component properties
 *
 * Описания свойств компонента ChartTreemapSimple
 */
export const wikiDescriptionsChartTreemapSimple: StorybookComponentsDescriptionItem = {
  name: 'ChartTreemapSimple',
  description: {
    en: 'Standalone squarified treemap chart displaying proportional part-to-whole area tiles with formatted values, percentages, keyboard selection, adaptive height, empty state, and skeleton loading',
    ru: 'Автономная карта прямоугольников (Squarified Treemap) для визуализации долей с подписями, процентами, клавиатурным выбором, адаптивностью, пустым состоянием и скелетоном'
  },
  possibilities: {
    en: [
      'squarified treemap layout keeping proportional rectangles balanced and readable',
      'formatted values and percentages with automatic compact tile text hiding',
      'interactive hover dimming, keyboard navigation, and select event',
      'custom #tile and #empty slots, adaptive height, and skeleton loading'
    ],
    ru: [
      'алгоритм Squarified Treemap с читаемыми пропорциями прямоугольников',
      'форматированные значения и проценты с автоматическим скрытием на мелких плитках',
      'интерактивное выделение, навигация с клавиатуры и событие select',
      'слоты #tile и #empty, адаптивная высота и скелетон'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      :data="args.data ?? [{ label: 'Compute', value: 420 }, { label: 'Storage', value: 240 }, { label: 'Network', value: 130 }, { label: 'Observability', value: 85 }, { label: 'Security', value: 65 }]"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.querySelectorAll('.design-component__tile').length).toBe(5)
  `,
  stories: [
    {
      id: 'ChartTreemapSimpleTestEmpty',
      name: {
        en: 'Test: Empty state and selection',
        ru: 'Тест: Пустое состояние и выбор'
      },
      propsName: ['data', 'textNoData', 'activeIndex'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle">
            <div class="wiki-storybook-item__label">active tile</div>
            <DesignComponent
              data-testid="treemap-active"
              :active-index="0"
              :data="[{ label: 'Core', value: 60 }, { label: 'Edge', value: 40 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle">
            <div class="wiki-storybook-item__label">empty</div>
            <DesignComponent
              data-testid="treemap-empty"
              :data="[]"
              text-no-data="No tiles"
            />
          </div>
        </div>
      `,
      play: `
const active = canvasElement.querySelector('[data-testid="treemap-active"]')
const empty = canvasElement.querySelector('[data-testid="treemap-empty"]')
const tiles = active?.querySelectorAll('.design-component__tile')
await expect(tiles?.length).toBe(2)
await expect(tiles?.[0]).toHaveClass('design-component__tile--active')
await expect(empty?.querySelector('.design-component__emptyLabel')).toHaveTextContent('No tiles')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartTreemapSimple'} type={'chartTreemapSimple'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" :data="[{ label: 'Compute', value: 420 }, { label: 'Storage', value: 240 }, { label: 'Network', value: 130 }]"/>
</div>
    `,
    description: 'Standalone squarified treemap chart visualizing proportional rectangles with labels, percentages, interactive selection, and skeleton support.'
  }
}

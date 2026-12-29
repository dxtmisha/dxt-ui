import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartSeriesHeatmap component properties
 *
 * Описания свойств компонента ChartSeriesHeatmap
 */
export const wikiDescriptionsChartSeriesHeatmap: StorybookComponentsDescriptionItem = {
  name: 'ChartSeriesHeatmap',
  description: {
    en: 'Cartesian 2D heatmap matrix series shading grid cells proportionally to data value intensity with centered labels and focus support',
    ru: 'Декартова серия тепловой карты (матрицы интенсивности) с пропорциональной заливкой ячеек, подписями значений и поддержкой фокуса'
  },
  possibilities: {
    en: [
      'intensity-scaled SVG matrix cells driven by point.value or point.size',
      'configurable minOpacity, maxOpacity, cellGap, and cellRadius',
      'centered value labels with labelVisibility and coloredLabel',
      'per-cell palette override and Chart focus/tooltip integration'
    ],
    ru: [
      'ячейки матрицы SVG с интенсивностью по point.value или point.size',
      'настройка minOpacity, maxOpacity, cellGap и cellRadius',
      'центрированные подписи значений с labelVisibility и coloredLabel',
      'индивидуальная палитра ячейки и интеграция с фокусом и подсказкой Chart'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 180px;">
      <DesignComponent
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? -0.5"
        :max-x="args.maxX ?? 2.5"
        :min-y="args.minY ?? -0.5"
        :max-y="args.maxY ?? 1.5"
        :data="args.data ?? [{ x: 0, y: 0, value: 15 }, { x: 1, y: 0, value: 55 }, { x: 2, y: 0, value: 90 }, { x: 0, y: 1, value: 80 }, { x: 1, y: 1, value: 35 }, { x: 2, y: 1, value: 65 }]"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
await expect(component?.querySelectorAll('.design-component__cell').length).toBe(6)
  `,
  stories: [
    {
      id: 'ChartSeriesHeatmapTestFocusAndLabels',
      name: {
        en: 'Test: Focus state and labels',
        ru: 'Тест: Фокус и подписи значений'
      },
      propsName: ['focusIndex', 'coloredLabel', 'labelVisibility', 'data'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">focus + labels</div>
            <DesignComponent
              data-testid="heatmap-test"
              :width="240"
              :height="140"
              :focus-index="1"
              colored-label
              label-visibility="all"
              :min-x="-0.5"
              :max-x="1.5"
              :min-y="-0.5"
              :max-y="1.5"
              :data="[{ x: 0, y: 0, value: 20 }, { x: 1, y: 0, value: 85 }, { x: 0, y: 1, value: 45 }, { x: 1, y: 1, value: 65 }]"
            />
          </div>
        </div>
      `,
      play: `
const element = canvasElement.querySelector('[data-testid="heatmap-test"]')
const cells = element?.querySelectorAll('.design-component__cell')
await expect(cells?.length).toBe(4)
await expect(cells?.[1]).toHaveClass('design-component__cell--focus')
await expect(element?.querySelectorAll('.design-component__label').length).toBe(4)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartSeriesHeatmap'} type={'chartSeriesHeatmap'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <DesignComponent v-bind="args" :width="240" :height="140" :min-x="-0.5" :max-x="1.5" :min-y="-0.5" :max-y="1.5" :data="[{ x: 0, y: 0, value: 20 }, { x: 1, y: 0, value: 80 }, { x: 0, y: 1, value: 50 }, { x: 1, y: 1, value: 95 }]"/>
</div>
    `,
    description: 'Cartesian 2D intensity heatmap matrix series with opacity scaling, configurable cell gap/radius, and centered labels.'
  }
}

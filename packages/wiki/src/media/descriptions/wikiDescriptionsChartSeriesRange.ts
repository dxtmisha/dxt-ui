import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartSeriesRange component properties
 *
 * Описания свойств компонента ChartSeriesRange
 */
export const wikiDescriptionsChartSeriesRange: StorybookComponentsDescriptionItem = {
  name: 'ChartSeriesRange',
  description: {
    en: 'Cartesian range band and confidence interval series rendering filled [min, max] envelopes with optional boundary lines and null-gap handling',
    ru: 'Декартова серия диапазонов и доверительных коридоров [min, max] с опциональными границами и поддержкой пропусков null'
  },
  possibilities: {
    en: [
      'filled [min, max] range bands with smooth, linear, and stepped curve modes',
      'four area fill presets: tinted, soft, gradient, and filled',
      'optional upper and lower boundary lines with solid, dashed, or dotted strokes',
      'automatic null-gap splitting with connectNulls override'
    ],
    ru: [
      'залитые полосы диапазона [min, max] с плавными, линейными и ступенчатыми кривыми',
      'четыре стиля заливки: tinted, soft, gradient и filled',
      'опциональные верхняя и нижняя границы со сплошным, пунктирным или точечным стилем',
      'разрыв полосы на пропусках null с поддержкой connectNulls'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 180px;">
      <DesignComponent
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: [20, 45] }, { x: 1, y: [35, 70] }, { x: 2, y: [30, 62] }, { x: 3, y: [45, 85] }]"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
await expect(component?.querySelector('.design-component__area')).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'ChartSeriesRangeTestBoundariesAndGaps',
      name: {
        en: 'Test: Boundaries and null-gap handling',
        ru: 'Тест: Границы и обработка пропусков null'
      },
      propsName: ['showBoundaries', 'connectNulls', 'areaStyle', 'data'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">boundaries + gap</div>
            <DesignComponent
              data-testid="range-test"
              :width="240"
              :height="140"
              show-boundaries
              area-style="gradient"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: [15, 35] }, { x: 1, y: [25, 55] }, { x: 2, y: null }, { x: 3, y: [35, 65] }, { x: 4, y: [40, 80] }]"
            />
          </div>
        </div>
      `,
      play: `
const element = canvasElement.querySelector('[data-testid="range-test"]')
await expect(element?.querySelectorAll('.design-component__boundary').length).toBe(2)
await expect(element?.querySelector('linearGradient')).toBeInTheDocument()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartSeriesRange'} type={'chartSeriesRange'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <DesignComponent v-bind="args" :width="240" :height="140" :min-x="0" :max-x="2" :min-y="0" :max-y="100" :data="[{ x: 0, y: [20, 50] }, { x: 1, y: [35, 75] }, { x: 2, y: [30, 65] }]"/>
</div>
    `,
    description: 'Cartesian range band series rendering filled [min, max] intervals with optional boundaries and null-gap splitting.'
  }
}

import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartSeriesWaterfall component properties
 *
 * Описания свойств компонента ChartSeriesWaterfall
 */
export const wikiDescriptionsChartSeriesWaterfall: StorybookComponentsDescriptionItem = {
  name: 'ChartSeriesWaterfall',
  description: {
    en: 'Cascade / waterfall chart series automatically accumulating positive and negative deltas with bridge connectors and subtotal/total bars',
    ru: 'Каскадная (водопадная) серия графика с автоматическим накоплением положительных и отрицательных изменений, соединительными линиями и итогами'
  },
  possibilities: {
    en: [
      'automatic running accumulation from each bar end to the next bar start',
      'subtotal and total bars anchored at zero via point.isTotal',
      'toggleable dashed bridge connectors via showConnectors',
      'automatic positive, negative, and total semantic styling and delta labels'
    ],
    ru: [
      'автоматическое накопление от конца предыдущего столбца к началу следующего',
      'итоговые столбцы от нуля через point.isTotal',
      'отключаемые пунктирные соединители через showConnectors',
      'семантическое оформление positive/negative/total и подписи дельт'
    ]
  },
  render: `
    <div style="position: relative; width: 360px; height: 180px;">
      <DesignComponent
        v-bind="args"
        :width="args.width ?? 360"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 180"
        :data="args.data ?? [{ x: 0, y: 120 }, { x: 1, y: 45 }, { x: 2, y: -55 }, { x: 3, isTotal: true }]"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
await expect(component?.querySelectorAll('.design-component__bar').length).toBe(4)
await expect(component?.querySelectorAll('.design-component__connector').length).toBe(3)
  `,
  stories: [
    {
      id: 'ChartSeriesWaterfallTestStatusesAndLabels',
      name: {
        en: 'Test: Semantic statuses and connectors',
        ru: 'Тест: Семантические статусы и соединители'
      },
      propsName: ['showConnectors', 'barStyle', 'labelVisibility', 'data'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">waterfall</div>
            <DesignComponent
              data-testid="waterfall-test"
              :width="260"
              :height="150"
              bar-style="tinted"
              label-visibility="all"
              :min-x="0"
              :max-x="2"
              :min-y="0"
              :max-y="140"
              :data="[{ x: 0, y: 100 }, { x: 1, y: -35 }, { x: 2, isTotal: true }]"
            />
          </div>
        </div>
      `,
      play: `
const element = canvasElement.querySelector('[data-testid="waterfall-test"]')
const bars = element?.querySelectorAll('.design-component__bar')
await expect(bars?.length).toBe(3)
await expect(bars?.[0]).toHaveClass('design-component__bar--positive')
await expect(bars?.[1]).toHaveClass('design-component__bar--negative')
await expect(bars?.[2]).toHaveClass('design-component__bar--total')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartSeriesWaterfall'} type={'chartSeriesWaterfall'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 260px; height: 140px;">
  <DesignComponent v-bind="args" :width="260" :height="140" :min-x="0" :max-x="2" :min-y="0" :max-y="140" :data="[{ x: 0, y: 100 }, { x: 1, y: -30 }, { x: 2, isTotal: true }]"/>
</div>
    `,
    description: 'Cascade waterfall series with automatic cumulative deltas, subtotal/total bars, connectors, and semantic positive/negative/total styling.'
  }
}

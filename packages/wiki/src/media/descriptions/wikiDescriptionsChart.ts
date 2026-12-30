import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Chart component properties
 *
 * Описания свойств компонента Chart
 */
export const wikiDescriptionsChart: StorybookComponentsDescriptionItem = {
  name: 'Chart',
  description: {
    en: 'Master coordinate chart orchestrator unifying shared scaling, grid, axes, legend, tooltips, keyboard navigation, and multi-series rendering',
    ru: 'Главный координатный оркестратор графиков, объединяющий общую шкалу, сетку, оси, легенду, подсказки, клавиатурную навигацию и многосерийный рендеринг'
  },
  possibilities: {
    en: [
      'composes line, bar, scatter, range, heatmap, lollipop, candlestick, boxplot, waterfall, and reference series on one scale',
      'configurable axes (axisVisibility), grid (gridVisibility, gridLineStyle, showBaseline), and interactive legend (showLegend)',
      'synchronized hover/touch/keyboard focus with tooltips and focusChange, select, and legendSelect events',
      'lazy downsampling (maxPoints), label collision detection, clientOnly, empty state (#empty / textNoData), and isSkeleton support'
    ],
    ru: [
      'объединяет серии line, bar, scatter, range, heatmap, lollipop, candlestick, boxplot, waterfall и reference на единой шкале',
      'настраиваемые оси (axisVisibility), сетка (gridVisibility, gridLineStyle, showBaseline) и интерактивная легенда (showLegend)',
      'синхронизированный фокус мышью, касанием и с клавиатуры с подсказками и событиями focusChange, select, legendSelect',
      'ленивое прореживание (maxPoints), устранение пересечений подписей, clientOnly, пустое состояние (#empty / textNoData) и поддержка isSkeleton'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      aria-label="Revenue trend"
      show-legend
      :width="520"
      :height="220"
      :data="args.data ?? [{ name: 'revenue', label: 'Revenue', type: 'line', data: [{ x: 1, y: 24 }, { x: 2, y: 52 }, { x: 3, y: 41 }, { x: 4, y: 78 }, { x: 5, y: 66 }] }]"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'figure')
await expect(component?.querySelector('.design-component__canvas')).toBeInTheDocument()
await expect(component?.querySelector('.design-component__legend')).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'ChartSeriesTypes',
      name: {
        en: 'Multi-series composition and legend',
        ru: 'Композиция серий и легенда'
      },
      propsName: ['data', 'showLegend', 'direction', 'width', 'height'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bar + line + legend</div>
            <DesignComponent
              data-testid="chart-combo"
              aria-label="Combined bar and line chart"
              show-legend
              :width="440"
              :height="200"
              :data="[
                { name: 'sales', label: 'Sales', type: 'bar', data: [{ x: 1, y: 35 }, { x: 2, y: 60 }, { x: 3, y: 48 }, { x: 4, y: 82 }] },
                { name: 'plan', label: 'Plan', type: 'line', data: [{ x: 1, y: 40 }, { x: 2, y: 55 }, { x: 3, y: 58 }, { x: 4, y: 75 }] }
              ]"
            />
          </div>
        </div>
      `,
      play: `
const comboElement = canvasElement.querySelector('[data-testid="chart-combo"]')
await expect(comboElement).toBeInTheDocument()
await expect(comboElement?.querySelector('.design-component__legend')).toBeInTheDocument()
await expect(comboElement?.querySelectorAll('svg').length).toBeGreaterThanOrEqual(2)
      `
    },
    {
      id: 'ChartGridAndAxes',
      name: {
        en: 'Grid, axes, and compact layout',
        ru: 'Сетка, оси и компактный режим'
      },
      propsName: ['axisVisibility', 'gridVisibility', 'gridLineStyle', 'showBaseline', 'compact', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">dashed y-grid + axisVisibility: y</div>
            <DesignComponent
              data-testid="chart-dashed"
              aria-label="Dashed horizontal grid chart"
              axis-visibility="y"
              grid-visibility="y"
              grid-line-style="dashed"
              :width="380"
              :height="180"
              :data="[{ x: 1, y: 20 }, { x: 2, y: 65 }, { x: 3, y: 45 }, { x: 4, y: 90 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compact + no axes</div>
            <DesignComponent
              data-testid="chart-compact"
              aria-label="Compact chart"
              compact
              axis-visibility="none"
              grid-visibility="none"
              :show-baseline="false"
              :width="380"
              :height="140"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 50 }, { x: 3, y: 40 }, { x: 4, y: 75 }]"
            />
          </div>
        </div>
      `,
      play: `
const dashedElement = canvasElement.querySelector('[data-testid="chart-dashed"]')
const compactElement = canvasElement.querySelector('[data-testid="chart-compact"]')
await expect(dashedElement).toHaveClass('design-component--axisVisibility--y')
await expect(dashedElement?.querySelector('.design-component__axisX')).toBeNull()
await expect(dashedElement?.querySelector('.design-component__axisY')).toBeInTheDocument()
await expect(compactElement).toHaveClass('design-component--compact')
await expect(compactElement?.querySelector('.design-component__axisX')).toBeNull()
await expect(compactElement?.querySelector('.design-component__axisY')).toBeNull()
      `
    },
    {
      id: 'ChartEmptyAndSkeleton',
      name: {
        en: 'Empty state and Skeleton loading',
        ru: 'Пустое состояние и скелетон'
      },
      components: ['Skeleton'],
      propsName: ['data', 'textNoData', 'isSkeleton'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <DesignComponent
              data-testid="chart-empty"
              aria-label="Empty chart"
              text-no-data="No metrics available"
              :width="360"
              :height="160"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <DesignSkeleton :active="true">
              <DesignComponent
                data-testid="chart-skeleton"
                aria-label="Loading chart"
                is-skeleton
                :width="360"
                :height="160"
                :data="[]"
              />
            </DesignSkeleton>
          </div>
        </div>
      `,
      play: `
const emptyElement = canvasElement.querySelector('[data-testid="chart-empty"]')
const skeletonElement = canvasElement.querySelector('[data-testid="chart-skeleton"]')
await expect(emptyElement).toHaveClass('design-component--empty')
await expect(emptyElement?.querySelector('.design-component__emptyLabel')?.textContent).toBe('No metrics available')
await expect(skeletonElement).toHaveClass('design-component--empty')
      `
    },
    {
      id: 'ChartTestInteractiveAndOptions',
      name: {
        en: 'Test: Keyboard navigation, disabled state, custom empty slot, downsampling, and clientOnly',
        ru: 'Тест: Клавиатурная навигация, отключённое состояние, слот empty, прореживание и clientOnly'
      },
      propsName: [
        'type',
        'disabled',
        'stackedY',
        'pointVisibility',
        'labelVisibility',
        'showTooltip',
        'groupTooltip',
        'denseThreshold',
        'labelCollisionGap',
        'maxPoints',
        'tickCountX',
        'tickCountY',
        'tickRounding',
        'resolution',
        'auto',
        'clientOnly',
        'textChart',
        'data'
      ],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bar + scale + maxPoints</div>
            <DesignComponent
              data-testid="chart-options"
              text-chart="Metrics chart"
              type="bar"
              point-visibility="all"
              label-visibility="edge"
              :show-tooltip="true"
              :group-tooltip="true"
              :dense-threshold="10"
              :label-collision-gap="4"
              :max-points="4"
              :tick-count-x="4"
              :tick-count-y="4"
              :tick-rounding="0.5"
              :resolution="2"
              :width="380"
              :height="180"
              :data="[{ x: 1, y: 12 }, { x: 2, y: 28 }, { x: 3, y: 19 }, { x: 4, y: 42 }, { x: 5, y: 31 }, { x: 6, y: 55 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">auto (parent fill)</div>
            <div style="position: relative; width: 100%; height: 180px;">
              <DesignComponent
                data-testid="chart-auto"
                aria-label="Auto-sized chart"
                auto
                :width="360"
                :height="160"
                :data="[{ x: 1, y: 15 }, { x: 2, y: 45 }, { x: 3, y: 35 }, { x: 4, y: 70 }]"
              />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled + custom #empty + clientOnly</div>
            <DesignComponent
              data-testid="chart-disabled"
              aria-label="Disabled empty chart"
              disabled
              client-only
              :width="360"
              :height="150"
              :data="[]"
            >
              <template #empty>
                <span data-testid="chart-custom-empty">No chart data</span>
              </template>
            </DesignComponent>
          </div>
        </div>
      `,
      play: `
await waitFor(async () => {
  const optionsElement = canvasElement.querySelector('[data-testid="chart-options"]')
  const autoElement = canvasElement.querySelector('[data-testid="chart-auto"]')
  const disabledElement = canvasElement.querySelector('[data-testid="chart-disabled"]')
  await expect(optionsElement).toHaveAttribute('aria-label', 'Metrics chart')
  const canvasNode = optionsElement?.querySelector<HTMLElement>('.design-component__canvas')
  await expect(canvasNode).toHaveAttribute('tabindex', '0')
  await expect(autoElement).toHaveClass('design-component--auto')
  await expect(disabledElement).toHaveClass('design-component--disabled')
  await expect(disabledElement).toHaveAttribute('aria-disabled', 'true')
  await expect(disabledElement?.querySelector('[data-testid="chart-custom-empty"]')?.textContent).toBe('No chart data')
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Chart'} type={'chart'}/>

<StorybookDescriptions componentName={'Chart'} type={'seriesTypes'}/>
<Canvas of={Component.ChartSeriesTypes}/>

<StorybookDescriptions componentName={'Chart'} type={'gridAndAxes'}/>
<Canvas of={Component.ChartGridAndAxes}/>

<StorybookDescriptions componentName={'Chart'} type={'emptyAndSkeleton'}/>
<Canvas of={Component.ChartEmptyAndSkeleton}/>
    `,
    events: `
<StorybookDescriptions componentName={'Chart'} type={'event.focusChange'}/>
<StorybookDescriptions componentName={'Chart'} type={'event.legendSelect'}/>
<StorybookDescriptions componentName={'Chart'} type={'event.select'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" aria-label="Revenue" :width="480" :height="200" :data="[{ x: 1, y: 20 }, { x: 2, y: 55 }, { x: 3, y: 40 }, { x: 4, y: 80 }]"/>
</div>
    `,
    description: 'Master coordinate chart orchestrator unifying shared scaling, axes, grid, legend, tooltips, keyboard focus, and multi-series rendering (line, bar, scatter, range, heatmap, lollipop, candlestick, boxplot, waterfall, reference).'
  }
}

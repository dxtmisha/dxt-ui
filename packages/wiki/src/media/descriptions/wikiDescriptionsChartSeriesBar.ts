import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartSeriesBar component properties
 *
 * Описания свойств компонента ChartSeriesBar
 */
export const wikiDescriptionsChartSeriesBar: StorybookComponentsDescriptionItem = {
  name: 'ChartSeriesBar',
  description: {
    en: 'SVG bar and column chart series with orthogonal fill styles, negative/range support, connector ribbons, floating bars, and value labels',
    ru: 'Серия столбчатой SVG-диаграммы с ортогональными стилями заливки, поддержкой отрицательных/диапазонных значений, соединителей, floating и подписей'
  },
  possibilities: {
    en: [
      'vertical (x) and horizontal (y) bar orientation',
      'positive, negative, and [min, max] range bars',
      'orthogonal barStyle (filled, tinted, gradient) plus floating and overlaid modes',
      'connecting trapezoid ribbons via showConnectors',
      'configurable labelVisibility modes and coloredLabel'
    ],
    ru: [
      'вертикальная (x) и горизонтальная (y) ориентация',
      'положительные, отрицательные и диапазонные [min, max] столбцы',
      'ортогональный стиль заливки barStyle (filled, tinted, gradient), режимы floating и overlaid',
      'соединительные ленты через showConnectors',
      'режимы labelVisibility и цветные подписи coloredLabel'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 180px;">
      <DesignComponent
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 4"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 1, y: 30 }, { x: 2, y: 80 }, { x: 3, y: 55 }]"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
const bars = component?.querySelectorAll('.design-component__item')
await expect(bars?.length).toBeGreaterThan(0)
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (User-Facing)
    // =========================================================================
    {
      id: 'ChartSeriesBarDirection',
      name: {
        en: 'Bar direction',
        ru: 'Направление столбцов'
      },
      propsName: ['direction', 'width', 'height', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: x</div>
            <DesignComponent
              data-testid="bar-dir-x"
              direction="x"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 80 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: y</div>
            <DesignComponent
              data-testid="bar-dir-y"
              direction="y"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="4"
              :data="[{ x: 30, y: 1 }, { x: 80, y: 2 }, { x: 50, y: 3 }]"
            />
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="bar-dir-x"]')).toHaveClass('design-component--direction--x')
await expect(canvasElement.querySelector('[data-testid="bar-dir-y"]')).toHaveClass('design-component--direction--y')
      `
    },
    {
      id: 'ChartSeriesBarVariants',
      name: {
        en: 'Bar fill styles',
        ru: 'Стили заливки столбцов'
      },
      propsName: ['barStyle', 'width', 'height', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled</div>
            <DesignComponent
              data-testid="bar-style-filled"
              bar-style="filled"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted</div>
            <DesignComponent
              data-testid="bar-style-tinted"
              bar-style="tinted"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">gradient</div>
            <DesignComponent
              data-testid="bar-style-gradient"
              bar-style="gradient"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="bar-style-filled"]')).toHaveClass('design-component--barStyle--filled')
await expect(canvasElement.querySelector('[data-testid="bar-style-tinted"]')).toHaveClass('design-component--barStyle--tinted')
const gradient = canvasElement.querySelector('[data-testid="bar-style-gradient"]')
await expect(gradient).toHaveClass('design-component--barStyle--gradient')
await expect(gradient?.querySelector('linearGradient')).toBeInTheDocument()
      `
    },
    {
      id: 'ChartSeriesBarConnectorsAndFloating',
      name: {
        en: 'Connectors and floating bars',
        ru: 'Соединители и плавающие столбцы'
      },
      propsName: ['showConnectors', 'floating', 'width', 'height', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showConnectors</div>
            <DesignComponent
              data-testid="bar-connectors"
              show-connectors
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 25 }, { x: 2, y: 85 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">floating</div>
            <DesignComponent
              data-testid="bar-floating"
              floating
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 25 }, { x: 2, y: 85 }, { x: 3, y: 50 }]"
            />
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelectorAll('[data-testid="bar-connectors"] .design-component__connector').length).toBe(2)
await expect(canvasElement.querySelector('[data-testid="bar-floating"]')).toHaveClass('design-component--floating')
      `
    },
    {
      id: 'ChartSeriesBarLabels',
      name: {
        en: 'Value labels',
        ru: 'Подписи значений'
      },
      propsName: ['labelVisibility', 'coloredLabel', 'width', 'height', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">edge + coloredLabel: true</div>
            <DesignComponent
              data-testid="bar-labels-edge"
              label-visibility="edge"
              :colored-label="true"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 70 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none + coloredLabel: false</div>
            <DesignComponent
              data-testid="bar-labels-none"
              label-visibility="none"
              :colored-label="false"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 70 }, { x: 3, y: 50 }]"
            />
          </div>
        </div>
      `,
      play: `
const edge = canvasElement.querySelector('[data-testid="bar-labels-edge"]')
const none = canvasElement.querySelector('[data-testid="bar-labels-none"]')
await expect(edge).toHaveClass('design-component--coloredLabel')
await expect(edge?.querySelectorAll('[data-chart-label="true"]').length).toBe(2)
await expect(none).not.toHaveClass('design-component--coloredLabel')
await expect(none?.querySelectorAll('[data-chart-label="true"]').length).toBe(0)
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'ChartSeriesBarTestRangesAndNegative',
      name: {
        en: 'Test: Negative values, range tuples, overlaid, and maxSize',
        ru: 'Тест: Отрицательные значения, диапазоны, overlaid и maxSize'
      },
      propsName: [
        'name',
        'label',
        'data',
        'palette',
        'maxSize',
        'overlaid',
        'focusIndex',
        'width',
        'height',
        'resolution',
        'minX',
        'maxX',
        'minY',
        'maxY',
        'paddingX',
        'paddingY',
        'paddingTop',
        'tickCountX',
        'tickCountY',
        'stackedX',
        'stackedY',
        'gridLines'
      ],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">negative + range + focus</div>
            <DesignComponent
              data-testid="bar-test-range"
              name="delta"
              label="Delta"
              palette="teal"
              :max-size="24"
              overlaid
              :focus-index="1"
              :width="280"
              :height="180"
              :resolution="2"
              :min-x="0"
              :max-x="4"
              :min-y="-50"
              :max-y="50"
              :data="[{ x: 1, y: 25 }, { x: 2, y: -25 }, { x: 3, y: [-10, 40] }]"
            />
          </div>
        </div>
      `,
      play: `
const component = canvasElement.querySelector('[data-testid="bar-test-range"]')
await expect(component?.querySelectorAll('.design-component__item--negative').length).toBe(1)
await expect(component?.querySelectorAll('.design-component__item--minMax').length).toBe(1)
await expect(component?.querySelectorAll('.design-component__item--focus').length).toBe(1)
      `
    },
    {
      id: 'ChartSeriesBarTestBoundariesAndFocus',
      name: {
        en: 'Test: Standalone without width/height renders 1:1 SVG bars and connectors without viewBox',
        ru: 'Тест: Автономный режим без width/height рендерит 1:1 столбцы и соединители без viewBox'
      },
      propsName: ['showConnectors', 'data', 'minX', 'maxX', 'minY', 'maxY'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">standalone no viewBox</div>
            <DesignComponent
              data-testid="bar-test-standalone"
              show-connectors
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 50, y: 60 }, { x: 100, y: 40 }]"
            />
          </div>
        </div>
      `,
      play: `
const component = canvasElement.querySelector('[data-testid="bar-test-standalone"]')
await expect(component?.querySelector('svg')).not.toHaveAttribute('viewBox')
await expect(component?.querySelectorAll('rect.design-component__connector').length).toBe(2)
await expect(component?.querySelectorAll('rect.design-component__item').length).toBe(3)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartSeriesBar'} type={'chartSeriesBar'}/>

<StorybookDescriptions componentName={'ChartSeriesBar'} type={'direction'}/>
<Canvas of={Component.ChartSeriesBarDirection}/>

<StorybookDescriptions componentName={'ChartSeriesBar'} type={'variants'}/>
<Canvas of={Component.ChartSeriesBarVariants}/>

<StorybookDescriptions componentName={'ChartSeriesBar'} type={'connectorsAndFloating'}/>
<Canvas of={Component.ChartSeriesBarConnectorsAndFloating}/>

<StorybookDescriptions componentName={'ChartSeriesBar'} type={'labels'}/>
<Canvas of={Component.ChartSeriesBarLabels}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <DesignComponent v-bind="args" :width="240" :height="140" :min-x="0" :max-x="4" :min-y="0" :max-y="100" :data="[{ x: 1, y: 30 }, { x: 2, y: 80 }, { x: 3, y: 55 }]"/>
</div>
    `,
    description: 'Decorative SVG bar series (aria-hidden="true") supporting vertical/horizontal direction, negative/range values, barStyle (filled|tinted|gradient), floating, overlaid, showConnectors, and labelVisibility.'
  }
}

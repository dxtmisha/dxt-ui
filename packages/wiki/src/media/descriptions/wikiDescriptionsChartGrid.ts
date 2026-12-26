import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartGrid component properties
 *
 * Описания свойств компонента ChartGrid
 */
export const wikiDescriptionsChartGrid: StorybookComponentsDescriptionItem = {
  name: 'ChartGrid',
  description: {
    en: 'Background SVG grid layer for charts with configurable axis visibility, line style, baseline border, and scale',
    ru: 'Фоновый слой SVG-сетки для графиков с настраиваемой видимостью осей, стилем линий, базовой линией и шкалой'
  },
  possibilities: {
    en: [
      'toggle vertical, horizontal, both, or no grid lines via gridVisibility',
      'solid, dashed, and dotted stroke styles via lineStyle',
      'optional bottom baseline border via showBaseline',
      'automatic tick generation and custom gridLines including numeric zero',
      'explicit width, height, and resolution scaling with automatic viewBox omission at zero size'
    ],
    ru: [
      'переключение вертикальных, горизонтальных, всех линий или скрытие сетки через gridVisibility',
      'сплошной, штриховой и пунктирный стили линий через lineStyle',
      'опциональная нижняя базовая линия через showBaseline',
      'автоматические деления и пользовательские gridLines, включая числовой ноль',
      'масштабирование через width, height и resolution с автоматическим пропуском viewBox при нулевом размере'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 180px;">
      <DesignComponent
        v-bind="args"
        :tick-count-x="args.tickCountX ?? 4"
        :tick-count-y="args.tickCountY ?? 4"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
const svg = component?.querySelector('.design-component__svg')
await expect(svg).toBeInTheDocument()
const lines = component?.querySelectorAll('.design-component__line')
await expect(lines?.length).toBeGreaterThan(0)
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (User-Facing)
    // =========================================================================
    {
      id: 'ChartGridVisibility',
      name: {
        en: 'Grid visibility',
        ru: 'Видимость сетки'
      },
      propsName: ['gridVisibility', 'tickCountX', 'tickCountY'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">all</div>
            <DesignComponent
              data-testid="grid-visibility-all"
              grid-visibility="all"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">x</div>
            <DesignComponent
              data-testid="grid-visibility-x"
              grid-visibility="x"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">y</div>
            <DesignComponent
              data-testid="grid-visibility-y"
              grid-visibility="y"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none</div>
            <DesignComponent
              data-testid="grid-visibility-none"
              grid-visibility="none"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
        </div>
      `,
      play: `
const allGrid = canvasElement.querySelector('[data-testid="grid-visibility-all"]')
const xGrid = canvasElement.querySelector('[data-testid="grid-visibility-x"]')
const yGrid = canvasElement.querySelector('[data-testid="grid-visibility-y"]')
const noneGrid = canvasElement.querySelector('[data-testid="grid-visibility-none"]')

await expect(allGrid?.querySelectorAll('line').length).toBe(6)
await expect(allGrid?.querySelector('line[y1="100%"]')).toBeNull()
await expect(xGrid?.querySelectorAll('line').length).toBe(4)
await expect(yGrid?.querySelectorAll('line').length).toBe(2)
await expect(yGrid?.querySelector('line[y1="100%"]')).toBeNull()
await expect(noneGrid?.querySelectorAll('line').length).toBe(0)
      `
    },
    {
      id: 'ChartGridLineStyle',
      name: {
        en: 'Line style',
        ru: 'Стиль линий'
      },
      propsName: ['lineStyle', 'tickCountX', 'tickCountY'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">solid</div>
            <DesignComponent
              data-testid="grid-style-solid"
              line-style="solid"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed</div>
            <DesignComponent
              data-testid="grid-style-dashed"
              line-style="dashed"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted</div>
            <DesignComponent
              data-testid="grid-style-dotted"
              line-style="dotted"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
        </div>
      `,
      play: `
const solidGrid = canvasElement.querySelector('[data-testid="grid-style-solid"]')
const dashedGrid = canvasElement.querySelector('[data-testid="grid-style-dashed"]')
const dottedGrid = canvasElement.querySelector('[data-testid="grid-style-dotted"]')

await expect(solidGrid).toHaveClass('design-component--lineStyle--solid')
await expect(dashedGrid).toHaveClass('design-component--lineStyle--dashed')
await expect(dottedGrid).toHaveClass('design-component--lineStyle--dotted')
      `
    },
    {
      id: 'ChartGridShowBaseline',
      name: {
        en: 'Baseline border',
        ru: 'Базовая линия'
      },
      propsName: ['showBaseline', 'tickCountX', 'tickCountY'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showBaseline: true</div>
            <DesignComponent
              data-testid="grid-baseline-on"
              grid-visibility="x"
              :show-baseline="true"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showBaseline: false</div>
            <DesignComponent
              data-testid="grid-baseline-off"
              grid-visibility="x"
              :show-baseline="false"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
        </div>
      `,
      play: `
const baselineOn = canvasElement.querySelector('[data-testid="grid-baseline-on"]')
const baselineOff = canvasElement.querySelector('[data-testid="grid-baseline-off"]')

await expect(baselineOn).toHaveClass('design-component--showBaseline')
await expect(baselineOff).not.toHaveClass('design-component--showBaseline')
      `
    },
    {
      id: 'ChartGridCustomLines',
      name: {
        en: 'Custom grid lines and scale',
        ru: 'Пользовательские линии сетки и шкала'
      },
      propsName: ['gridLines', 'minX', 'maxX', 'minY', 'maxY', 'tickCountX', 'tickCountY'],
      setup: `
      const customGridLines = [
        { name: 'origin', x: 0, y: 0 },
        { name: 'quarter', x: 25, y: 25 },
        { name: 'hidden', x: 50, y: 50, line: false },
        { name: 'target', x: 75, y: 80 }
      ]
      return { customGridLines }
      `,
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">custom gridLines (with 0 and line: false)</div>
            <DesignComponent
              data-testid="grid-custom-lines"
              :grid-lines="customGridLines"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :tick-count-x="0"
              :tick-count-y="0"
            />
          </div>
        </div>
      `,
      play: `
const customGrid = canvasElement.querySelector('[data-testid="grid-custom-lines"]')
const lines = customGrid?.querySelectorAll('line')
await expect(lines?.length).toBe(5)
await expect(lines?.[0]).toHaveAttribute('x1', '0%')
await expect(customGrid?.querySelector('line[y1="100%"]')).toBeNull()
await expect(lines?.[3]).toHaveAttribute('y1', '75%')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'ChartGridTestScaleAndPadding',
      name: {
        en: 'Test: Dimensions, resolution, padding and stacking props',
        ru: 'Тест: Размеры, разрешение, отступы и свойства stacked'
      },
      propsName: [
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
        'stackedY'
      ],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">width=400 height=200 res=2 padX=10 padTop=5</div>
            <DesignComponent
              data-testid="grid-test-scale"
              :width="400"
              :height="200"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="10"
              :padding-y="0"
              :padding-top="5"
              :tick-count-x="3"
              :tick-count-y="3"
              stacked-x
              stacked-y
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">padY=8 padTop=6 vertical plot bounds</div>
            <DesignComponent
              data-testid="grid-test-padding-y"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-y="8"
              :padding-top="6"
              :tick-count-x="3"
              :tick-count-y="3"
            />
          </div>
        </div>
      `,
      play: `
const grid = canvasElement.querySelector('[data-testid="grid-test-scale"]')
const svg = grid?.querySelector('svg')
const lines = grid?.querySelectorAll('line')

await expect(svg).toHaveAttribute('viewBox', '0 0 200 100')
await expect(lines?.length).toBe(5)
await expect(lines?.[0]).toHaveAttribute('stroke-width', '0.5')
await expect(lines?.[0]).toHaveAttribute('x1', '10%')
await expect(lines?.[0]).toHaveAttribute('y1', '10%')
await expect(lines?.[2]).toHaveAttribute('x1', '90%')

const paddingYGrid = canvasElement.querySelector('[data-testid="grid-test-padding-y"]')
const paddingYLines = paddingYGrid?.querySelectorAll('line')
await expect(paddingYLines?.length).toBe(6)
await expect(paddingYLines?.[0]).toHaveAttribute('y1', '20%')
await expect(paddingYLines?.[0]).toHaveAttribute('y2', '92%')
      `
    },
    {
      id: 'ChartGridTestCombinationsAndBoundaries',
      name: {
        en: 'Test: Prop combinations, equal bounds, invalid resolution and attrs',
        ru: 'Тест: Комбинации свойств, равные границы, невалидное разрешение и атрибуты'
      },
      propsName: [
        'gridVisibility',
        'lineStyle',
        'showBaseline',
        'gridLines',
        'minX',
        'maxX',
        'minY',
        'maxY',
        'resolution',
        'paddingX',
        'tickCountX',
        'tickCountY'
      ],
      setup: `
      const centerLine = [{ name: 'center', x: 50, y: 50 }]
      return { centerLine }
      `,
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">x + dashed + showBaseline=false</div>
            <DesignComponent
              data-testid="grid-test-combo-x"
              grid-visibility="x"
              line-style="dashed"
              :show-baseline="false"
              :tick-count-x="3"
              :tick-count-y="3"
              class="custom-grid-class"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">y + dotted + showBaseline=true</div>
            <DesignComponent
              data-testid="grid-test-combo-y"
              grid-visibility="y"
              line-style="dotted"
              :show-baseline="true"
              :tick-count-x="3"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">equal bounds + res=0 + padX=50</div>
            <DesignComponent
              data-testid="grid-test-boundary"
              :grid-lines="centerLine"
              :min-x="50"
              :max-x="50"
              :min-y="50"
              :max-y="50"
              :resolution="0"
              :padding-x="50"
              :tick-count-x="3"
              :tick-count-y="0"
            />
          </div>
        </div>
      `,
      play: `
const comboX = canvasElement.querySelector('[data-testid="grid-test-combo-x"]')
await expect(comboX).toHaveClass('design-component--lineStyle--dashed')
await expect(comboX).toHaveClass('custom-grid-class')
await expect(comboX).not.toHaveClass('design-component--showBaseline')
await expect(comboX?.querySelector('svg')).not.toHaveAttribute('viewBox')
await expect(comboX?.querySelectorAll('line').length).toBe(3)
await expect(comboX?.querySelector('line')).not.toHaveAttribute('stroke-linecap')

const comboY = canvasElement.querySelector('[data-testid="grid-test-combo-y"]')
await expect(comboY).toHaveClass('design-component--lineStyle--dotted')
await expect(comboY).toHaveClass('design-component--showBaseline')
await expect(comboY?.querySelectorAll('line').length).toBe(2)
await expect(comboY?.querySelector('line[y1="100%"]')).toBeNull()

const boundary = canvasElement.querySelector('[data-testid="grid-test-boundary"]')
const boundaryLines = boundary?.querySelectorAll('line')
await expect(boundaryLines?.length).toBe(5)
await expect(boundaryLines?.[0]).toHaveAttribute('stroke-width', '1')
await expect(boundaryLines?.[0]).toHaveAttribute('x1', '50%')
await expect(boundaryLines?.[4]).toHaveAttribute('y1', '50%')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartGrid'} type={'chartGrid'}/>

<StorybookDescriptions componentName={'ChartGrid'} type={'gridVisibility'}/>
<Canvas of={Component.ChartGridVisibility}/>

<StorybookDescriptions componentName={'ChartGrid'} type={'lineStyle'}/>
<Canvas of={Component.ChartGridLineStyle}/>

<StorybookDescriptions componentName={'ChartGrid'} type={'showBaseline'}/>
<Canvas of={Component.ChartGridShowBaseline}/>

<StorybookDescriptions componentName={'ChartGrid'} type={'customLines'}/>
<Canvas of={Component.ChartGridCustomLines}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <DesignComponent v-bind="args" :tick-count-x="4" :tick-count-y="4"/>
</div>
    `,
    description: 'Decorative SVG grid layer (aria-hidden="true") for charts. Supports standalone scale props (width, height, resolution, min/max, padding, tickCountX/Y, gridLines) or injected Chart context, plus gridVisibility (all|x|y|none), lineStyle (solid|dashed|dotted), and showBaseline.'
  }
}

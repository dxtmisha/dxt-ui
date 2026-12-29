import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartSeriesScatter component properties
 *
 * Описания свойств компонента ChartSeriesScatter
 */
export const wikiDescriptionsChartSeriesScatter: StorybookComponentsDescriptionItem = {
  name: 'ChartSeriesScatter',
  description: {
    en: 'Cartesian scatter and bubble chart series supporting four geometric marker shapes, three fill styles, proportional bubble sizing, focus state, and value labels',
    ru: 'Декартова точечная и пузырьковая серия графика с четырьмя формами маркеров, тремя стилями заливки, масштабированием пузырьков, фокусом и подписями значений'
  },
  possibilities: {
    en: [
      'scatter points and proportional bubble sizing via point.size, minPointSize, and maxPointSize',
      'four geometric marker shapes: circle, square, diamond, and triangle',
      'three marker styles: filled, tinted, and outlined',
      'value labels with labelVisibility and coloredLabel support',
      'seamless integration inside Chart as type="scatter" or standalone usage'
    ],
    ru: [
      'точечный и пузырьковый режимы через point.size, minPointSize и maxPointSize',
      'четыре формы маркеров: circle, square, diamond и triangle',
      'три стиля заливки: filled, tinted и outlined',
      'подписи значений с labelVisibility и coloredLabel',
      'полная интеграция внутри Chart (type="scatter") и автономный режим'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 180px;">
      <DesignComponent
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 100"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 15, y: 30, size: 12 }, { x: 45, y: 75, size: 28 }, { x: 80, y: 50, size: 18 }]"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
await expect(component?.querySelectorAll('.design-component__point').length).toBe(3)
  `,
  stories: [
    {
      id: 'ChartSeriesScatterShapes',
      name: {
        en: 'Marker shapes',
        ru: 'Формы маркеров'
      },
      propsName: ['shape', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">circle</div>
            <DesignComponent
              data-testid="scatter-circle"
              shape="circle"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">square</div>
            <DesignComponent
              data-testid="scatter-square"
              shape="square"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">diamond</div>
            <DesignComponent
              data-testid="scatter-diamond"
              shape="diamond"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">triangle</div>
            <DesignComponent
              data-testid="scatter-triangle"
              shape="triangle"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
        </div>
      `,
      play: `
const circleElement = canvasElement.querySelector('[data-testid="scatter-circle"]')
const squareElement = canvasElement.querySelector('[data-testid="scatter-square"]')
const diamondElement = canvasElement.querySelector('[data-testid="scatter-diamond"]')
const triangleElement = canvasElement.querySelector('[data-testid="scatter-triangle"]')
await expect(circleElement?.querySelectorAll('circle').length).toBe(3)
await expect(squareElement?.querySelectorAll('rect').length).toBe(3)
await expect(diamondElement?.querySelectorAll('polygon').length).toBe(3)
await expect(triangleElement?.querySelectorAll('polygon').length).toBe(3)
      `
    },
    {
      id: 'ChartSeriesScatterBubbleAndStyles',
      name: {
        en: 'Bubble sizing and marker styles',
        ru: 'Пузырьки и стили заливки'
      },
      propsName: ['pointStyle', 'minPointSize', 'maxPointSize', 'labelVisibility', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled bubbles</div>
            <DesignComponent
              data-testid="scatter-filled"
              point-style="filled"
              label-visibility="all"
              :min-point-size="10"
              :max-point-size="28"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35, size: 10 }, { x: 50, y: 75, size: 40 }, { x: 80, y: 50, size: 25 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted bubbles</div>
            <DesignComponent
              data-testid="scatter-tinted"
              point-style="tinted"
              :min-point-size="12"
              :max-point-size="30"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35, size: 10 }, { x: 50, y: 75, size: 40 }, { x: 80, y: 50, size: 25 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">outlined</div>
            <DesignComponent
              data-testid="scatter-outlined"
              point-style="outlined"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35 }, { x: 50, y: 75 }, { x: 80, y: 50 }]"
            />
          </div>
        </div>
      `,
      play: `
const filledElement = canvasElement.querySelector('[data-testid="scatter-filled"]')
const tintedElement = canvasElement.querySelector('[data-testid="scatter-tinted"]')
const outlinedElement = canvasElement.querySelector('[data-testid="scatter-outlined"]')
await expect(filledElement).toHaveClass('design-component--pointStyle--filled')
await expect(filledElement?.querySelectorAll('.design-component__label').length).toBe(3)
await expect(tintedElement).toHaveClass('design-component--pointStyle--tinted')
await expect(outlinedElement).toHaveClass('design-component--pointStyle--outlined')
      `
    },
    {
      id: 'ChartSeriesScatterTestFocusAndColoredLabel',
      name: {
        en: 'Test: Focus state, coloredLabel, and explicit pointSize',
        ru: 'Тест: Состояние фокуса, coloredLabel и pointSize'
      },
      propsName: ['focusIndex', 'coloredLabel', 'pointSize', 'labelVisibility', 'data'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">focus + coloredLabel</div>
            <DesignComponent
              data-testid="scatter-test-focus"
              :focus-index="1"
              :point-size="14"
              colored-label
              label-visibility="edge"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 15, y: 25 }, { x: 50, y: 80 }, { x: 85, y: 40 }]"
            />
          </div>
        </div>
      `,
      play: `
const element = canvasElement.querySelector('[data-testid="scatter-test-focus"]')
await expect(element).toHaveClass('design-component--coloredLabel')
const points = element?.querySelectorAll('.design-component__point')
await expect(points?.length).toBe(3)
await expect(points?.[1]).toHaveClass('design-component--focus')
await expect(element?.querySelectorAll('.design-component__label').length).toBe(2)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartSeriesScatter'} type={'chartSeriesScatter'}/>

<StorybookDescriptions componentName={'ChartSeriesScatter'} type={'shapes'}/>
<Canvas of={Component.ChartSeriesScatterShapes}/>

<StorybookDescriptions componentName={'ChartSeriesScatter'} type={'bubbleAndStyles'}/>
<Canvas of={Component.ChartSeriesScatterBubbleAndStyles}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <DesignComponent v-bind="args" :min-x="0" :max-x="100" :min-y="0" :max-y="100" :data="[{ x: 20, y: 30, size: 12 }, { x: 50, y: 75, size: 30 }, { x: 80, y: 50, size: 20 }]"/>
</div>
    `,
    description: 'Cartesian scatter and bubble chart series with geometric marker shapes (circle|square|diamond|triangle), point styles (filled|tinted|outlined), proportional bubble sizing, focus highlighting, and value labels.'
  }
}
